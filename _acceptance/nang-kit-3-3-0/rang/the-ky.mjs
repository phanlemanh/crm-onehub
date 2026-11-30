import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { cpus, setPriority } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { GOC, LOI, SLUG, THE, THE_CU, THE_CU_SHA, git, giaiNenKit, thuMucTam } from "./kit.mjs";

export const CAY_CO_DINH = "074c10a18f12b90dd492834ffc4ac609767d3d6e";
export const TRANG_THAI_KY = ["signed-off", "machine-cleared"];
export const QUET_HET_HAN = /bộ quét hết hạn sau/;
const LAN_DUNG_LAI = 2;
export const NGOAI_LE = {
	"hoi-dap-okr": {
		doi: [["7/17 phép kiểm máy đạt · 10 CHƯA đạt — xem lại trước khi ký.", "17/17 phép kiểm máy đều đạt · bằng chứng đủ, không lỗi."]],
		them: ["10 eval mang kết quả từ lượt trước — lượt này không chạy lại: E3, E4, E5, E6, E6c, E6m, E7, E10, E10m, E13"],
	},
};

export function hoSoDaKy(sha = CAY_CO_DINH, goc = GOC) {
	return git(goc, "ls-tree", "-r", "--name-only", sha, "--", "_acceptance")
		.split("\n")
		.filter((p) => /^_acceptance\/[^/]+\/contract\.md$/.test(p))
		.filter((p) => {
			const dau = git(goc, "show", `${sha}:${p}`).match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
			return TRANG_THAI_KY.includes(dau.match(/^status:\s*(\S+)/m)?.[1]);
		})
		.map((p) => p.split("/")[1])
		.sort();
}

export function chuThe(html) {
	return html
		.replace(/<style[\s\S]*?<\/style>/g, "")
		.replace(/<script[\s\S]*?<\/script>/g, "")
		.replace(/<(br|\/div|\/p|\/li|\/h\d|\/tr|\/summary)[^>]*>/g, "\n")
		.replace(/<[^>]+>/g, "")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, "&")
		.split("\n")
		.map((l) => l.trim())
		.filter(Boolean);
}

const PHAN_QUYET = /\b(PASS|REJECT|BLOCKED|PENDING-JUDGMENT|UNCERTAIN|FAIL)\b/;

export function ghimChamPhanQuyet(ghim) {
	const dong = [...(ghim.doi ?? []).flat(), ...(ghim.them ?? [])];
	return dong.filter((l) => PHAN_QUYET.test(l));
}

export function chiKhacDongGhim(cu, moi, ghim) {
	const a = chuThe(cu);
	const b = chuThe(moi);
	const doi = ghim.doi ?? [];
	const them = ghim.them ?? [];
	for (const [x] of doi) if (a.filter((l) => l === x).length !== 1) return false;
	for (const t of them) if (a.includes(t) || b.filter((l) => l === t).length !== 1) return false;
	const thay = new Map(doi);
	const muon = a.map((l) => (thay.has(l) ? thay.get(l) : l));
	const co = b.filter((l) => !them.includes(l));
	return muon.length === co.length && muon.every((l, i) => l === co[i]);
}

export function xetThe(the, muon, ngoaiLe = NGOAI_LE) {
	if (the.size !== muon.length) return { loi: `dựng ${the.size} thẻ, cần ${muon.length}` };
	for (const s of Object.keys(ngoaiLe)) if (!muon.includes(s)) return { loi: `hồ sơ ngoại lệ ${s} không ở trạng thái đã ký trên ${CAY_CO_DINH.slice(0, 8)}` };
	let khac = 0;
	for (const s of muon) {
		const t = the.get(s);
		if (!t) return { loi: `thiếu thẻ của ${s}` };
		for (const [ten, r] of [[THE_CU, t.cu], [THE, t.moi]]) if (r.ma !== 0 || !r.html) return { loi: `thẻ của ${s} không dựng được bằng kit ${ten} (thoát ${r.ma})` };
		for (const [ten, r] of [[THE_CU, t.cu], [THE, t.moi]]) if (QUET_HET_HAN.test(r.html)) return { loi: `thẻ của ${s} dựng bằng kit ${ten} có cờ bộ quét hết hạn — máy quá tải, dựng lại` };
		if (t.cu.html === t.moi.html) {
			if (ngoaiLe[s]) return { loi: `hồ sơ ngoại lệ ${s} nay giống từng byte — bảng ngoại lệ lệch` };
			continue;
		}
		khac++;
		if (!ngoaiLe[s]) return { loi: `thẻ của ${s} khác giữa hai kit` };
		const cham = ghimChamPhanQuyet(ngoaiLe[s]);
		if (cham.length) return { loi: `${s}: dòng ghim chạm phán quyết: ${cham[0]}` };
		if (!chiKhacDongGhim(t.cu.html, t.moi.html, ngoaiLe[s])) return { loi: `${s} khác ngoài các dòng đã ghim` };
	}
	return { loi: null, so: muon.length, khac };
}

function dung(goi, cay, s) {
	return new Promise((xong) => {
		const p = spawn(process.execPath, [join(goi, "scripts", "gate-card.js"), "--root", cay, "--slug", s, "--gate", "2"], { cwd: cay });
		try {
			setPriority(p.pid, 10);
		} catch {}
		const ra = [];
		p.stdout.on("data", (d) => ra.push(d));
		p.stderr.on("data", () => {});
		p.on("close", (ma) => xong({ ma, html: Buffer.concat(ra).toString("utf8") }));
	});
}

export async function dungThe(sha = CAY_CO_DINH, songSong = Math.max(2, Math.min(8, cpus().length - 2))) {
	const muon = hoSoDaKy(sha);
	const goiCu = giaiNenKit(LOI, thuMucTam("kit-cu"), THE_CU_SHA);
	const goiMoi = giaiNenKit(LOI, thuMucTam("kit-moi"));
	const cay = join(thuMucTam("cay"), "cay");
	git(GOC, "worktree", "add", "-q", "--detach", cay, sha);
	try {
		const viec = muon.flatMap((s) => [[s, "cu", goiCu], [s, "moi", goiMoi]]);
		const the = new Map(muon.map((s) => [s, {}]));
		let k = 0;
		await Promise.all(
			Array.from({ length: songSong }, async () => {
				while (k < viec.length) {
					const [s, ben, goi] = viec[k++];
					the.get(s)[ben] = await dung(goi, cay, s);
				}
			}),
		);
		for (let lan = 0; lan < LAN_DUNG_LAI; lan++) {
			const lai = viec.filter(([s, ben]) => QUET_HET_HAN.test(the.get(s)[ben]?.html ?? ""));
			for (const [s, ben, goi] of lai) the.get(s)[ben] = await dung(goi, cay, s);
		}
		return { the, muon };
	} finally {
		git(GOC, "worktree", "remove", "--force", cay);
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const { the, muon } = await dungThe();
	const nhat = join(GOC, ".acceptance-runs", SLUG, "the-ky");
	mkdirSync(nhat, { recursive: true });
	for (const [s, t] of the) {
		if (t.cu?.html === t.moi?.html) continue;
		writeFileSync(join(nhat, `${s}.${THE_CU}.html`), t.cu?.html ?? "");
		writeFileSync(join(nhat, `${s}.${THE}.html`), t.moi?.html ?? "");
	}
	const kq = xetThe(the, muon);
	if (kq.loi) {
		console.log(`DO the-ky: ${kq.loi}`);
		console.log(`nhật ký: ${nhat}`);
		process.exit(1);
	}
	console.log(
		`the-ky: ${kq.so} hồ sơ signed-off hay machine-cleared ở ${CAY_CO_DINH.slice(0, 8)}; thẻ của kit ${THE_CU} và ${THE} giống từng byte ở ${kq.so - kq.khac}; ${kq.khac} hồ sơ ngoại lệ chỉ khác ở các dòng đã ghim`,
	);
}
