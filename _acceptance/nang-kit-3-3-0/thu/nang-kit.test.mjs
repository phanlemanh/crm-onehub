import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, renameSync } from "node:fs";
import { join } from "node:path";
import { describe, test } from "node:test";
import { pathToFileURL } from "node:url";
import { xetBanCai } from "../rang/ban-cai.mjs";
import { buocCai, xetCaiThat } from "../rang/cai-that.mjs";
import {
	GOC,
	LOI,
	SLUG,
	THE,
	THE_CU,
	THE_CU_SHA,
	THE_SHA,
	capVong,
	danhSachChep,
	docKho,
	docKit,
	docTai,
	git,
	giaiNenKit,
	kitGit,
	tepCuaVong,
	thuMucTam,
} from "../rang/kit.mjs";
import {
	docT1,
	kiemCho,
	kiemDiff,
	kiemLopChep,
	kiemLuongGom,
	kiemPhien,
	kiemSoTran,
	kiemT1,
	kiemTenSong,
	laSoKeLai,
	soDoiChung,
	xetLuoiPr,
} from "../rang/luat.mjs";
import { CAY_CO_DINH, NGOAI_LE, chiKhacDongGhim, chuThe, ghimChamPhanQuyet, hoSoDaKy, xetThe } from "../rang/the-ky.mjs";

const CAP = capVong();
const MB = CAP.nen;
const DS = danhSachChep();
const BA_TEP = ["lib/evidence-core.cjs", "lib/out-of-contract.cjs", "lib/workspace-record.cjs"];
const docKitLoi = (p) => docKit(`${LOI}/${p}`);
const docKhoTru = (thay, bo = []) => (d) => {
	if (bo.includes(d)) throw new Error(`ENOENT ${d}`);
	return d in thay ? thay[d] : docKho(d);
};

function cacheGia(plugin, phienBan) {
	const goc = thuMucTam(`cache-${plugin}`);
	const ra = giaiNenKit(`plugins/${plugin}`, join(goc, "x"));
	const dich = join(goc, "cache", "delivery-loop", plugin, phienBan);
	mkdirSync(join(goc, "cache", "delivery-loop", plugin), { recursive: true });
	renameSync(ra, dich);
	return { cache: join(goc, "cache"), dich };
}

function giai(doiSo) {
	return spawnSync("node", [join(GOC, "scripts", "resolve-plugin.mjs"), ...doiSo], { encoding: "utf8" });
}

describe("AC-1", () => {
	const ST = ".claude/settings.json";

	test("AC-1 «settings chỉ đổi ref chợ sang v3.3.0»: vật thật xanh, bốn bản phá đỏ", () => {
		const moi = JSON.parse(docKho(ST));
		const cu = JSON.parse(docTai(MB, ST));
		assert.deepEqual(kiemPhien(moi, cu), []);
		assert.deepEqual(kiemPhien(cu, cu), [`ref của chợ delivery-loop phải là ${THE} (thấy ${THE_CU})`]);
		const quyen = structuredClone(moi);
		quyen.permissions = { ...(quyen.permissions ?? {}), allow: [...(quyen.permissions?.allow ?? []), "Bash(ls:*)"] };
		assert.deepEqual(kiemPhien(quyen, cu), ["settings đổi ngoài ref chợ: permissions"]);
		const tat = structuredClone(moi);
		tat.enabledPlugins["knowledge@delivery-loop"] = false;
		assert.deepEqual(kiemPhien(tat, cu), ["settings đổi ngoài ref chợ: enabledPlugins"]);
		const dao = Object.fromEntries(Object.entries(moi).reverse());
		assert.deepEqual(kiemPhien(dao, cu), ["settings đổi thứ tự khoá"]);
	});

	test("AC-1 «chợ của thẻ mang tên delivery-loop và đủ sáu plugin đang bật»: vật thật xanh, bản phá đỏ", () => {
		const mk = JSON.parse(docKit(".claude-plugin/marketplace.json"));
		const bat = Object.entries(JSON.parse(docKho(ST)).enabledPlugins)
			.filter(([k, v]) => v === true && k.endsWith("@delivery-loop"))
			.map(([k]) => k.split("@")[0]);
		assert.equal(bat.length, 6);
		assert.deepEqual(kiemCho(mk, bat), []);
		const thieu = { ...mk, plugins: mk.plugins.filter((p) => p.name !== "roadmap") };
		assert.deepEqual(kiemCho(thieu, bat), ["chợ của thẻ không có plugin roadmap"]);
	});
});

describe("AC-2", () => {
	const PHIEN_BAN = { "acceptance-gate": "3.3.0", "feature-loop": "3.3.0", dispatch: "3.3.0", roadmap: "3.3.0", knowledge: "3.3.0", "diagram-design": "3.0.0" };

	test("AC-2 «thẻ v3.3.0 bóc tới c3db0a5c, không phải đối tượng thẻ; sáu plugin đúng bản»: vật thật xanh, bản cũ đỏ", () => {
		assert.equal(git(kitGit(), "rev-parse", `${THE}^{commit}`).trim(), THE_SHA);
		assert.notEqual(git(kitGit(), "rev-parse", THE).trim(), THE_SHA);
		const ban = (sha) => Object.fromEntries(Object.keys(PHIEN_BAN).map((p) => [p, JSON.parse(docKit(`plugins/${p}/.claude-plugin/plugin.json`, sha)).version]));
		assert.deepEqual(ban(THE_SHA), PHIEN_BAN);
		assert.notDeepEqual(ban(THE_CU_SHA), PHIEN_BAN);
		assert.equal(ban(THE_CU_SHA)["acceptance-gate"], "3.1.1");
	});

	test("AC-2 «hàm xét kiem-ban-cai»: dòng đạt đủ xanh; thoát khác 0, đạt thiếu, đạt 0, sai commit, dòng lạ đều đỏ", () => {
		const dat = `[kiem-ban-cai] ĐẠT so-phien-ban: …\n[kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — ${THE} (${THE_SHA.slice(0, 8)}) cài đúng tag\n`;
		assert.deepEqual(xetBanCai({ ma: 0, van: dat }).loi, []);
		assert.deepEqual(xetBanCai({ ma: 1, van: dat }).loi, ["kiem-ban-cai thoát 1"]);
		assert.deepEqual(xetBanCai({ ma: 0, van: dat.replace("8/8", "7/8") }).loi, ["kiem-ban-cai đạt 7/8"]);
		assert.deepEqual(xetBanCai({ ma: 0, van: dat.replace("8/8", "0/0") }).loi, ["kiem-ban-cai đạt 0 mục"]);
		assert.deepEqual(xetBanCai({ ma: 0, van: dat.replace(THE_SHA.slice(0, 8), "1193bc22") }).loi, [
			`dòng tổng kết không mang commit ${THE_SHA.slice(0, 8)}: [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — ${THE} (1193bc22) cài đúng tag`,
		]);
		assert.match(xetBanCai({ ma: 0, van: "TỔNG KẾT: ĐẠT 8/8 — x\n" }).loi[0], /^dòng cuối không phải \[kiem-ban-cai\] TỔNG KẾT/);
	});
});

describe("AC-3", () => {
	const YML = ".github/workflows/tin-hieu-gom.yml";

	test("AC-3 «tin-hieu-gom.yml kéo thẻ v3.3.0, phần còn lại bằng nhánh chính»: vật thật xanh, ba bản phá đỏ", () => {
		const moi = docKho(YML);
		const cu = docTai(MB, YML);
		assert.deepEqual(kiemLuongGom(moi, cu), []);
		assert.deepEqual(kiemLuongGom(cu, cu), [`KIT_REF phải đúng một dòng ${THE} (thấy ${THE_CU})`]);
		const hai = moi.replace(/^(\s*KIT_REF:.*)$/m, "$1\n$1");
		assert.deepEqual(kiemLuongGom(hai, cu), [`KIT_REF phải đúng một dòng ${THE} (thấy ${THE},${THE})`]);
		const khac = moi.replace("bun install --frozen-lockfile", "bun install");
		assert.deepEqual(kiemLuongGom(khac, cu), ["tin-hieu-gom.yml đổi ngoài dòng KIT_REF"]);
	});

	test("AC-3 «bộ giải kit của phiên gom và của kiểm chéo đêm ra bản 3.3.0; skill của phiên gom có ở thẻ»: vật thật xanh, đối chứng đỏ", async () => {
		const { GOM } = await import(pathToFileURL(join(GOC, "scripts", "tin-hieu", "gom-cau-hinh.ts")).href);
		const ag = cacheGia("acceptance-gate", "3.3.0");
		const doiSo = GOM.kit.giai.slice(1);
		const r = giai([...doiSo, "--cache-root", ag.cache]);
		assert.equal(r.status, 0, r.stderr);
		assert.equal(r.stdout.trim(), ag.dich);
		const rDo = giai([...doiSo, "--cache-root", thuMucTam("cache-rong")]);
		assert.equal(rDo.status, 1);
		assert.match(rDo.stderr, /no usable install of "acceptance-gate"/);
		const { KIEM_CHEO } = await import(pathToFileURL(join(GOC, "scripts", "kiem-cheo", "cau-hinh.mjs")).href);
		const g = KIEM_CHEO.goiDieuPhoi;
		const dp = cacheGia("dispatch", "3.3.0");
		const r2 = giai(["--plugin", g.plugin, ...g.can.flatMap((t) => ["--require", t]), "--cache-root", dp.cache]);
		assert.equal(r2.status, 0, r2.stderr);
		assert.equal(r2.stdout.trim(), dp.dich);
		const coSkill = (ten) => {
			try {
				docKitLoi(`skills/${ten}/SKILL.md`);
				return true;
			} catch {
				return false;
			}
		};
		const skill = GOM.moHinh.skill.map((s) => s.replace(/^acceptance-gate:/, ""));
		assert.deepEqual(skill, ["signal-intake", "scope-slice"]);
		assert.deepEqual(skill.filter((s) => !coSkill(s)), []);
		assert.equal(coSkill("khong-co-skill-nay"), false);
	});
});

describe("AC-3 cài thật", () => {
	const YML = ".github/workflows/tin-hieu-gom.yml";

	test("AC-3 «hàm xét cài thật»: ba bước và bộ giải đúng xanh; ref cũ, mất bước, lệnh lỗi, bộ giải ra chỗ khác đều đỏ", () => {
		const buoc = buocCai(docKho(YML));
		assert.deepEqual({ clone: buoc.clone, them: buoc.them, goi: buoc.goi }, { clone: true, them: true, goi: "acceptance-gate@delivery-loop" });
		const tot = { ma: 0, ra: "", cuoi: "ok" };
		const dich = "/c/delivery-loop/acceptance-gate/3.3.0";
		const ketQua = { them: tot, cai: tot, giai: { ma: 0, ra: dich, cuoi: dich } };
		const b = { ...buoc, ref: THE };
		assert.deepEqual(xetCaiThat({ buoc: b, ketQua, dichMuon: dich }), []);
		assert.deepEqual(xetCaiThat({ buoc: { ...b, ref: THE_CU }, ketQua, dichMuon: dich }), [`KIT_REF của tin-hieu-gom.yml là ${THE_CU}, cần ${THE}`]);
		const mat = buocCai(docKho(YML).replace(/^\s*claude plugin marketplace add .*$/m, ""));
		assert.deepEqual(xetCaiThat({ buoc: { ...mat, ref: THE }, ketQua, dichMuon: dich }), [
			"tin-hieu-gom.yml không còn ba bước clone theo KIT_REF, marketplace add, plugin install acceptance-gate@delivery-loop",
		]);
		assert.deepEqual(xetCaiThat({ buoc: b, ketQua: { ...ketQua, cai: { ma: 1, ra: "", cuoi: "Plugin not found" } }, dichMuon: dich }), ["cai thoát 1: Plugin not found"]);
		assert.deepEqual(xetCaiThat({ buoc: b, ketQua: { ...ketQua, giai: { ma: 0, ra: "/c/x/3.1.1", cuoi: "" } }, dichMuon: dich }), [`bộ giải ra /c/x/3.1.1, cần ${dich}`]);
	});
});

describe("AC-4", () => {
	test("AC-4 «lớp CI chép khớp từng byte bản v3.3.0; ba tệp khớp nhờ PR này»: vật thật xanh, hai bản phá đỏ", () => {
		assert.equal(DS.length, 39);
		assert.deepEqual(kiemLopChep(DS, docKho, docKitLoi), []);
		const lechNen = DS.filter(({ nguon, dich }) => docTai(MB, dich) !== docKitLoi(nguon)).map((x) => x.dich).sort();
		assert.deepEqual(lechNen, BA_TEP);
		const ec = "lib/evidence-core.cjs";
		assert.deepEqual(kiemLopChep(DS, docKhoTru({ [ec]: docTai(MB, ec) }), docKitLoi), [`lệch bản ${THE}: ${ec}`]);
		const wr = "lib/workspace-record.cjs";
		assert.deepEqual(kiemLopChep(DS, docKhoTru({}, [wr]), docKitLoi), [`thiếu: ${wr}`]);
	});

	test("AC-4 «resolve-plugin.mjs khớp bản feature-loop v3.3.0»", () => {
		assert.equal(docKho("scripts/resolve-plugin.mjs"), docKit("plugins/feature-loop/scripts/resolve-plugin.mjs"));
	});

	test("AC-4 «t1_skip_globs liệt đủ 39 đích»: vật thật xanh, bản phá đỏ", () => {
		const globs = docT1(docKho("_acceptance/config.yaml"));
		assert.deepEqual(kiemT1(globs, DS), []);
		const oc = "lib/out-of-contract.cjs";
		assert.deepEqual(kiemT1(globs.filter((g) => g !== oc), DS), [`t1_skip_globs thiếu: ${oc}`]);
	});
});

describe("AC-5", () => {
	const du = "rules ran=9 declared-off=0 expected=9";
	const nen = `${du}\nOK [a]\nOK [b]\n`;

	test("AC-5 «hàm so đối chứng»: cùng tập OK xanh; lệch, VIOLATION, thiếu luật, hồ sơ thôi OK, VIOLATION ngoài vòng đều đỏ đúng thông điệp", () => {
		const dau = (van) => ({ van, slug: SLUG });
		assert.deepEqual(soDoiChung({ nenCu: nen, nenMoi: nen, dau: dau(`${nen}VIOLATION [${SLUG}]: x\n`) }).loi, []);
		assert.deepEqual(soDoiChung({ nenCu: nen, nenMoi: `${du}\nOK [a]\n`, dau: dau(nen) }).loi, ["tập OK của hai lớp chép trên merge-base lệch"]);
		assert.deepEqual(soDoiChung({ nenCu: `${nen}VIOLATION [a]: x\n`, nenMoi: nen, dau: dau(nen) }).loi, ["merge-base có VIOLATION"]);
		assert.deepEqual(soDoiChung({ nenCu: "OK [a]\nOK [b]\n", nenMoi: nen, dau: dau(nen) }).loi, ["lớp chép nhánh chính: lưới không chạy đủ luật"]);
		assert.deepEqual(soDoiChung({ nenCu: nen, nenMoi: nen, dau: dau(`${du}\nOK [a]\n`) }).loi, ["hồ sơ thôi OK trên HEAD: b"]);
		assert.deepEqual(soDoiChung({ nenCu: nen, nenMoi: nen, dau: dau(`${nen}VIOLATION [PR]: x\n`) }).loi, ["VIOLATION ngoài vòng trên HEAD: 1"]);
	});

	test("AC-5 «lưới chế độ PR chỉ báo hồ sơ của vòng»: của vòng xanh, hồ sơ khác đỏ", () => {
		assert.deepEqual(xetLuoiPr(`VIOLATION [${SLUG}]: verdict=REJECT\nOK [a]\n${du}\n`).loi, []);
		assert.equal(xetLuoiPr(`VIOLATION [${SLUG}]: x\n${du}\n`).cuaVong, 1);
		assert.deepEqual(xetLuoiPr(`VIOLATION [nang-kit-3-1-1]: stale\n${du}\n`).loi, ["lưới PR báo hồ sơ khác vòng: nang-kit-3-1-1"]);
		assert.deepEqual(xetLuoiPr(`VIOLATION [PR]: code ngoài hồ sơ\n${du}\n`).loi, ["lưới PR báo hồ sơ khác vòng: PR"]);
	});

	test("AC-5 «lưới chế độ PR phải chạy xong và đủ luật»: đầu ra rỗng, thiếu dòng sổ luật, luật tắt, lưới bị ngắt đều đỏ", () => {
		assert.deepEqual(xetLuoiPr("").loi, ["lưới PR không chạy đủ luật"]);
		assert.deepEqual(xetLuoiPr(`VIOLATION [${SLUG}]: x\nOK [a]\n`).loi, ["lưới PR không chạy đủ luật"]);
		assert.deepEqual(xetLuoiPr("rules ran=8 declared-off=1 expected=9\n").loi, ["lưới PR không chạy đủ luật"]);
		assert.deepEqual(xetLuoiPr(`${du}\n`, SLUG, { xong: false, ly_do: "tín hiệu SIGKILL" }).loi, ["lưới PR không chạy xong: tín hiệu SIGKILL"]);
	});
});

describe("AC-6", () => {
	const html = (dong) => `<style>x{}</style><div>${dong.map((d) => `<p>${d}</p>`).join("")}</div>`;
	const r = (h) => ({ ma: 0, html: h });

	test("AC-6 «tập hồ sơ đã ký đếm bằng git trên cây cố định»", () => {
		const ds = hoSoDaKy();
		assert.ok(ds.length > 300);
		assert.ok(ds.includes("nang-kit-3-1-1"));
		assert.ok(!ds.includes("thuoc-cua-lat-3a-co-rang"));
		assert.equal(git(GOC, "rev-parse", `${CAY_CO_DINH}^{commit}`).trim(), CAY_CO_DINH);
		for (const s of Object.keys(NGOAI_LE)) assert.ok(ds.includes(s), `ngoại lệ ${s} phải ở trạng thái đã ký`);
	});

	test("AC-6 «hàm xét thẻ»: giống từng byte xanh; khác ngoài bảng, thiếu thẻ, dựng lỗi, ngoại lệ đổi thêm dòng đều đỏ đúng thông điệp", () => {
		const a = html(["Tiêu đề", "5/17 phép kiểm máy đạt · 12 CHƯA đạt", "Chân"]);
		const b = html(["Tiêu đề", "17/17 phép kiểm máy đều đạt", "12 eval mang kết quả từ lượt trước", "Chân"]);
		const ghim = { x: { doi: [["5/17 phép kiểm máy đạt · 12 CHƯA đạt", "17/17 phép kiểm máy đều đạt"]], them: ["12 eval mang kết quả từ lượt trước"] } };
		const giong = new Map([["x", { cu: r(a), moi: r(a) }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(giong, ["x", "y"], {}).loi, null);
		const khac = new Map([["x", { cu: r(a), moi: r(b) }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(khac, ["x", "y"], {}).loi, "thẻ của x khác giữa hai kit");
		assert.equal(xetThe(khac, ["x", "y"], ghim).loi, null);
		assert.equal(xetThe(khac, ["x", "y"], ghim).khac, 1);
		assert.equal(xetThe(giong, ["x", "y"], ghim).loi, "hồ sơ ngoại lệ x nay giống từng byte — bảng ngoại lệ lệch");
		const them = new Map([["x", { cu: r(a), moi: r(b.replace("Chân", "Chân khác")) }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(them, ["x", "y"], ghim).loi, "x khác ngoài các dòng đã ghim");
		const so = new Map([["x", { cu: r(a), moi: r(b.replace("17/17", "16/17")) }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(so, ["x", "y"], ghim).loi, "x khác ngoài các dòng đã ghim");
		assert.equal(xetThe(new Map([["x", { cu: r(a), moi: r(a) }]]), ["x", "y"], {}).loi, "dựng 1 thẻ, cần 2");
		const loi = new Map([["x", { cu: r(a), moi: { ma: 1, html: "" } }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(loi, ["x", "y"], {}).loi, `thẻ của x không dựng được bằng kit ${THE} (thoát 1)`);
		assert.equal(xetThe(giong, ["x", "y"], { z: { doi: [] } }).loi, `hồ sơ ngoại lệ z không ở trạng thái đã ký trên ${CAY_CO_DINH.slice(0, 8)}`);
		const quet = html(["Tiêu đề", "⚠ Chưa đọc được trạng thái làn V (bộ quét hết hạn sau 58,65 giây) — thẻ đang trình theo lối cũ", "Chân"]);
		const tai = new Map([["x", { cu: r(quet), moi: r(a) }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(tai, ["x", "y"], {}).loi, `thẻ của x dựng bằng kit ${THE_CU} có cờ bộ quét hết hạn — máy quá tải, dựng lại`);
		const taiMoi = new Map([["x", { cu: r(quet), moi: r(quet) }], ["y", { cu: r(a), moi: r(a) }]]);
		assert.equal(xetThe(taiMoi, ["x", "y"], {}).loi, `thẻ của x dựng bằng kit ${THE_CU} có cờ bộ quét hết hạn — máy quá tải, dựng lại`);
	});

	test("AC-6 «dòng ghim chạm phán quyết là đỏ»", () => {
		const a = html(["A", "Phán quyết: PENDING-JUDGMENT", "B"]);
		const b = html(["A", "Phán quyết: PASS", "B"]);
		const ghim = { x: { doi: [["Phán quyết: PENDING-JUDGMENT", "Phán quyết: PASS"]] } };
		assert.deepEqual(ghimChamPhanQuyet(ghim.x), ["Phán quyết: PENDING-JUDGMENT", "Phán quyết: PASS"]);
		assert.equal(xetThe(new Map([["x", { cu: r(a), moi: r(b) }]]), ["x"], ghim).loi, "x: dòng ghim chạm phán quyết: Phán quyết: PENDING-JUDGMENT");
		assert.deepEqual(ghimChamPhanQuyet({ doi: [["5/17 phép kiểm máy đạt · 12 CHƯA đạt", "17/17 phép kiểm máy đều đạt"]] }), []);
		for (const g of Object.values(NGOAI_LE)) assert.deepEqual(ghimChamPhanQuyet(g), []);
	});

	test("AC-6 «ghim nguyên văn»: dòng ghim lệch một ký tự là đỏ", () => {
		const a = html(["A", "5/17 đạt", "B"]);
		const b = html(["A", "17/17 đạt", "B"]);
		assert.equal(chiKhacDongGhim(a, b, { doi: [["5/17 đạt", "17/17 đạt"]] }), true);
		assert.equal(chiKhacDongGhim(a, b, { doi: [["5/17 đạt", "17/17 đạt "]] }), false);
		assert.equal(chiKhacDongGhim(a, b, { doi: [["5/17 dat", "17/17 đạt"]] }), false);
		assert.deepEqual(chuThe("<style>p{}</style><p>a &amp; b</p><br>c"), ["a & b", "c"]);
	});
});

describe("AC-7", () => {
	const coChu = (sha) =>
		(sha ? git(GOC, "grep", "-l", "-F", THE_CU, sha) : git(GOC, "grep", "-l", "-F", THE_CU))
			.split("\n")
			.filter(Boolean)
			.map((t) => (sha ? t.slice(sha.length + 1) : t));

	test("AC-7 «diff từ nhánh chính chỉ chạm tệp viết trước»: vật thật 0 tệp lạ, bản cấy đỏ", () => {
		const doi = tepCuaVong(CAP);
		assert.ok(doi.length > 0);
		assert.deepEqual(kiemDiff(doi), []);
		assert.deepEqual(kiemDiff([...doi, "packages/core/src/agreements.ts", "_acceptance/nang-kit-3-1-1/evals.yaml"]), [
			"tệp ngoài danh sách: packages/core/src/agreements.ts",
			"tệp ngoài danh sách: _acceptance/nang-kit-3-1-1/evals.yaml",
		]);
	});

	test("AC-7 «không tệp sống nào còn chữ v3.1.1»: vật thật xanh, bản cấy đỏ", () => {
		const ds = coChu();
		assert.deepEqual(kiemTenSong(ds), []);
		assert.ok(ds.includes("_acceptance/nang-kit-3-1-1/contract.md"));
		assert.ok(ds.includes(`_acceptance/${SLUG}/contract.md`));
		assert.ok(!laSoKeLai("_acceptance/config.yaml"));
		assert.ok(laSoKeLai("LO-TRINH.html"));
		assert.deepEqual(kiemTenSong([...ds, ".github/workflows/tin-hieu-gom.yml", "CLAUDE.md"]), [
			`tệp sống còn ${THE_CU}: .github/workflows/tin-hieu-gom.yml`,
			`tệp sống còn ${THE_CU}: CLAUDE.md`,
		]);
		assert.deepEqual(kiemTenSong(coChu(MB)).sort(), [`tệp sống còn ${THE_CU}: .claude/settings.json`, `tệp sống còn ${THE_CU}: .github/workflows/tin-hieu-gom.yml`]);
	});

	test("AC-7 «không tệp sống nào còn số 3.1.1 không chữ v ngoài danh sách miễn»: vật thật xanh, bản cấy đỏ", () => {
		const SO = "(^|[^0-9.])v?3\\.1\\.1([^0-9]|$)";
		const dong = (sha) =>
			(sha ? git(GOC, "grep", "-n", "-E", SO, sha) : git(GOC, "grep", "-n", "-E", SO))
				.split("\n")
				.filter(Boolean)
				.map((t) => (sha ? t.slice(sha.length + 1) : t));
		const ds = dong();
		assert.deepEqual(kiemSoTran(ds), []);
		assert.ok(ds.some((d) => d.startsWith("bun.lock:")), "đối chứng: bun.lock có phụ thuộc 3.1.1 được miễn");
		assert.deepEqual(kiemSoTran([...ds, "docs/setup.md:9:delivery-loop version: 3.1.1", "bun.lock:1:\"kit\": \"3.1.1-kit\""]), [
			"tệp sống còn 3.1.1: docs/setup.md:9",
			"tệp sống còn 3.1.1: bun.lock:1",
		]);
		assert.deepEqual(kiemSoTran(dong(MB)).map((l) => l.replace(/:\d+$/, "")).sort(), ["tệp sống còn 3.1.1: .claude/settings.json", "tệp sống còn 3.1.1: .github/workflows/tin-hieu-gom.yml"]);
	});
});
