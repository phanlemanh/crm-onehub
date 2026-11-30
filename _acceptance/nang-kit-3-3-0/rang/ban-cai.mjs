import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { GOC, LOI, SLUG, THE, THE_SHA, giaiNenKit, kitGit, thuMucTam } from "./kit.mjs";

export function xetBanCai({ ma, van }) {
	const dong = van.split("\n").map((d) => d.trim()).filter(Boolean);
	const cuoi = dong.at(-1) ?? "";
	const m = /^\[kiem-ban-cai\] TỔNG KẾT: ĐẠT (\d+)\/(\d+) /.exec(cuoi);
	if (ma !== 0) return { loi: [`kiem-ban-cai thoát ${ma}`], cuoi };
	if (!m) return { loi: [`dòng cuối không phải [kiem-ban-cai] TỔNG KẾT: ĐẠT n/n: ${cuoi}`], cuoi };
	if (Number(m[2]) === 0) return { loi: ["kiem-ban-cai đạt 0 mục"], cuoi };
	if (m[1] !== m[2]) return { loi: [`kiem-ban-cai đạt ${m[1]}/${m[2]}`], cuoi };
	if (!cuoi.includes(THE_SHA.slice(0, 8))) return { loi: [`dòng tổng kết không mang commit ${THE_SHA.slice(0, 8)}: ${cuoi}`], cuoi };
	return { loi: [], cuoi };
}

export function chayBanCai(nguonCai) {
	const kit = giaiNenKit(LOI, thuMucTam("kbc"));
	const doiSo = [join(kit, "scripts", "kiem-ban-cai.mjs"), "--ref", THE, "--root", kitGit()];
	if (nguonCai) doiSo.push("--nguon-cai", nguonCai);
	const r = spawnSync(process.execPath, doiSo, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 15 * 60_000 });
	return { ma: r.status, van: `${r.stdout ?? ""}${r.stderr ?? ""}` };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const r = chayBanCai();
	const nhat = join(GOC, ".acceptance-runs", SLUG);
	mkdirSync(nhat, { recursive: true });
	writeFileSync(join(nhat, "ban-cai.log"), r.van);
	const kq = xetBanCai(r);
	for (const l of kq.loi) console.log(`DO ban-cai: ${l}`);
	console.log(`ban-cai: kiem-ban-cai.mjs của ${THE} --ref ${THE} thoát ${r.ma}: ${kq.cuoi}`);
	process.exit(kq.loi.length ? 1 : 0);
}
