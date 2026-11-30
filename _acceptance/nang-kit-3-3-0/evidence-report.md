---
schema_version: 2
feature_slug: nang-kit-3-3-0
verdict: REJECT
failed_evals: [E6]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 199c3456b341d36a84b57b4f770108d32a08e271
human_signoff:
---

# Evidence Report: nang-kit-3-3-0

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | script | PASS |
| E2 | AC-2 | script | PASS |
| E2b | AC-2 | script | PASS |
| E3 | AC-3 | script | PASS |
| E3b | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E5b | AC-5 | script | PASS |
| E5c | AC-5 | script | PASS |
| E6 | AC-6 | script | FAIL |
| E6b | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E7b | AC-7 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-nang-kit-3-3-0-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E2
  run_id: minted-nang-kit-3-3-0-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E2b
  run_id: minted-nang-kit-3-3-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    ban-cai: kiem-ban-cai.mjs của v3.3.0 --ref v3.3.0 thoát 0: [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.3.0 (c3db0a5c) cài đúng tag

- eval: E3
  run_id: minted-nang-kit-3-3-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E3b
  run_id: minted-nang-kit-3-3-0-E3b-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/cai-that.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    (Use `node --trace-warnings ...` to show where the warning was created)

- eval: E4
  run_id: minted-nang-kit-3-3-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E5
  run_id: minted-nang-kit-3-3-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    doi-chung: HEAD 199c3456 --recheck-all lớp chép của HEAD — 369 hồ sơ OK (đủ 369 của nền), VIOLATION ngoài vòng 0, của vòng 1

- eval: E5b
  run_id: minted-nang-kit-3-3-0-E5b-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E5c
  run_id: minted-nang-kit-3-3-0-E5c-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    luoi-pr: HEAD 199c3456 base 074c10a1 — mã 1, VIOLATION khác vòng 0, của vòng 1

- eval: E6
  run_id: minted-nang-kit-3-3-0-E6-r2
  exit_code: 1
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/the-ky.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    DO the-ky: thẻ của man-cai-dat-noi-tieng-viet khác giữa hai kit
    nhật ký: .acceptance-runs/nang-kit-3-3-0/the-ky

- eval: E6b
  run_id: minted-nang-kit-3-3-0-E6b-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E7
  run_id: minted-nang-kit-3-3-0-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 33734.262417

- eval: E7b
  run_id: minted-nang-kit-3-3-0-E7b-r2
  exit_code: 0
  baseline: green
  verifier: scripts/product-map.mjs
  verified_at: 2026-11-30T10:32:42Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

### Lệnh suite (hồi quy)

- cmd: bun run test -- --filter=api
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_api-r2
  exit_code: 0
  verified_at: 2026-11-30T10:32:42Z

- cmd: bun run test -- --filter=app --filter=@crm/ui
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_app_filter_crm_ui-r2
  exit_code: 1
  verified_at: 2026-11-30T10:32:42Z

- cmd: bun run test -- --filter=agent --filter=@crm/auth --filter=@crm/db
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_agent_filter_crm_aut-r2
  exit_code: 0
  verified_at: 2026-11-30T10:32:42Z

- cmd: bun run test -- --filter=agent-okr --filter=@crm/env --filter=@crm/ai-okr --filter=@crm/telemetry --filter=@crm/validation
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_agent_okr_filter_crm-r2
  exit_code: 1
  verified_at: 2026-11-30T10:32:42Z

- cmd: bunx turbo run lint --force
  run_id: minted-nang-kit-3-3-0-SUITE-bunx_turbo_run_lint_force-r2
  exit_code: 0
  verified_at: 2026-11-30T10:32:42Z

- cmd: bun run lint:slop
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_lint_slop-r2
  exit_code: 0
  verified_at: 2026-11-30T10:32:42Z

- cmd: bunx turbo run build --force
  run_id: minted-nang-kit-3-3-0-SUITE-bunx_turbo_run_build_force-r2
  exit_code: 0
  verified_at: 2026-11-30T10:32:42Z

Lệnh đỏ không gắn eval (ghi để người đọc thấy):
- `bun run test -- --filter=app --filter=@crm/ui`: gói `app`, tệp `apps/app/test/hoan-tac-loat-dung-id.dom.tsx`, 1 qua, 4 trượt, 1 lỗi; lỗi nguyên văn «khong co phan tu de bam» tại `bamTro` (dòng 250). Tasks: 3 successful, 4 total; Failed: app#test.
- `bun run test -- --filter=agent-okr --filter=@crm/env --filter=@crm/ai-okr --filter=@crm/telemetry --filter=@crm/validation`: gói `@crm/validation`, 624 qua, 1 trượt: «tai-lieu-diff > diff-trang-dai: một đoạn 200 000 ký tự viết lại trả dưới 2 giây [2340.02ms]». Tasks: 3 successful, 6 total; Failed: @crm/validation#test. Nguyên nhân chưa rõ: log chỉ cho thấy 2340 ms so với trần 2 giây, chưa có đối chứng chạy lại.

## Known limits

## Ngoài hợp đồng

## Analyst

Eval không phân biệt (xanh trên cả HEAD lẫn baseline): E7b (`node scripts/product-map.mjs --root . --check`) — là chốt hồi quy của bản đồ sản phẩm, không chứng minh tính năng mới; xác nhận là regression-guard có chủ ý hoặc viết lại để khẳng định hành vi mới.

Baseline không đo:
- node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/cai-that.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/cai-that.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/the-ky.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/the-ky.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lần chạy đều đồng nhất (mọi eval chạy một lần, xác định).

## Iterations

Round 1: BLOCKED — 9 eval đạt, 6/7 suite xanh; E5, E5c và suite api quá trần chờ; hai phát hiện trong hợp đồng ở E5c. Returned to implementation (sửa phép đo lưới chế độ PR, nâng trần chờ E5, E5c ở 199c3456b).
Round 2: E6 failed — thẻ của man-cai-dat-noi-tieng-viet khác giữa hai kit (v3.1.1 và v3.3.0); hai suite hồi quy (app/@crm/ui và agent-okr/@crm/validation) cũng đỏ, không gắn eval. Returned to implementation.
