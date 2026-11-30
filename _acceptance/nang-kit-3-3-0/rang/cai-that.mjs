import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { GOC, SLUG, THE, kitGit, thuMucTam } from "./kit.mjs";

const KIT_REF = /^\s*KIT_REF:\s*(\S+)\s*$/m;

export function buocCai(yml) {
	const ref = KIT_REF.exec(yml)?.[1] ?? null;
	const dong = yml.split("\n").map((d) => d.trim());
	const clone = dong.find((d) => d.startsWith("git clone ") && d.includes('--branch "$KIT_REF"'));
	const them = dong.find((d) => d.startsWith("claude plugin marketplace add "));
	const cai = dong.find((d) => d.startsWith("claude plugin install "));
	const goi = cai ? /claude plugin install (\S+)/.exec(cai)[1] : null;
	return { ref, clone: Boolean(clone), them: Boolean(them), goi };
}

export function xetCaiThat({ buoc, ketQua, dichMuon }) {
	const loi = [];
	if (buoc.ref !== THE) loi.push(`KIT_REF của tin-hieu-gom.yml là ${buoc.ref ?? "vắng"}, cần ${THE}`);
	if (!buoc.clone || !buoc.them || buoc.goi !== "acceptance-gate@delivery-loop") loi.push("tin-hieu-gom.yml không còn ba bước clone theo KIT_REF, marketplace add, plugin install acceptance-gate@delivery-loop");
	for (const [ten, r] of Object.entries(ketQua)) if (r.ma !== 0) loi.push(`${ten} thoát ${r.ma}: ${r.cuoi}`);
	if (ketQua.giai?.ma === 0 && ketQua.giai.ra !== dichMuon) loi.push(`bộ giải ra ${ketQua.giai.ra}, cần ${dichMuon}`);
	return loi;
}

function chay(lenh, doiSo, env) {
	const r = spawnSync(lenh, doiSo, { encoding: "utf8", env, timeout: 5 * 60_000, maxBuffer: 64 * 1024 * 1024 });
	const van = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim();
	return { ma: r.status, ra: (r.stdout ?? "").trim(), cuoi: van.split("\n").pop() ?? "" };
}

export async function caiThat(yml) {
	const buoc = buocCai(yml);
	const tam = thuMucTam("cai-that");
	const cfg = join(tam, "cau-hinh");
	const kit = join(tam, "delivery-loop");
	mkdirSync(cfg, { recursive: true });
	const env = { ...process.env, CLAUDE_CONFIG_DIR: cfg };
	const ketQua = {};
	execFileSync("git", ["clone", "-q", "--depth", "1", "--branch", buoc.ref ?? "", pathToFileURL(kitGit()).href, kit], { stdio: "ignore" });
	ketQua.them = chay("claude", ["plugin", "marketplace", "add", kit], env);
	ketQua.cai = chay("claude", ["plugin", "install", buoc.goi ?? "", "--scope", "user"], env);
	const { GOM } = await import(pathToFileURL(join(GOC, "scripts", "tin-hieu", "gom-cau-hinh.ts")).href);
	const cache = join(cfg, "plugins", "cache");
	ketQua.giai = chay(process.execPath, [join(GOC, GOM.kit.giai[0]), ...GOM.kit.giai.slice(1), "--cache-root", cache], process.env);
	return { buoc, ketQua, dichMuon: join(cache, "delivery-loop", "acceptance-gate", THE.slice(1)) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const { readFileSync } = await import("node:fs");
	const kq = await caiThat(readFileSync(join(GOC, ".github", "workflows", "tin-hieu-gom.yml"), "utf8"));
	const nhat = join(GOC, ".acceptance-runs", SLUG);
	mkdirSync(nhat, { recursive: true });
	writeFileSync(join(nhat, "cai-that.json"), `${JSON.stringify(kq, null, 1)}\n`);
	const loi = xetCaiThat(kq);
	for (const l of loi) console.log(`DO cai-that: ${l}`);
	if (loi.length) process.exit(1);
	console.log(`cai-that: clone ${THE} theo KIT_REF, marketplace add, plugin install ${kq.buoc.goi} trong cấu hình cách ly; bộ giải của phiên gom ra ${kq.dichMuon}`);
}
