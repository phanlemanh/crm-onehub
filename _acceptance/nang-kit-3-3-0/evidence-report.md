---
schema_version: 2
feature_slug: nang-kit-3-3-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: eada192d9dabb263e59890cc70cf27d4e37b7fbe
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
| E6 | AC-6 | script | PASS |
| E6b | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E7b | AC-7 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-nang-kit-3-3-0-E1-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E2
  run_id: minted-nang-kit-3-3-0-E2-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E2b
  run_id: minted-nang-kit-3-3-0-E2b-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    ban-cai: kiem-ban-cai.mjs của v3.3.0 --ref v3.3.0 thoát 0: [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.3.0 (c3db0a5c) cài đúng tag

- eval: E3
  run_id: minted-nang-kit-3-3-0-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E3b
  run_id: r3-l3-1-20261130120444
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/cai-that.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    cai-that: chạy ba bước của tin-hieu-gom.yml trong cấu hình cách ly, bộ giải của phiên gom ra bản 3.3.0
    (Use `node --trace-warnings ...` to show where the warning was created)

- eval: E4
  run_id: minted-nang-kit-3-3-0-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E5
  run_id: minted-nang-kit-3-3-0-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    doi-chung: HEAD eada192d --recheck-all lớp chép của HEAD — 369 hồ sơ OK (đủ 369 của nền), VIOLATION ngoài vòng 0, của vòng 1

- eval: E5b
  run_id: minted-nang-kit-3-3-0-E5b-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E5c
  run_id: r3-l5-1-20261130120444
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    luoi-pr: HEAD eada192d base 074c10a1 — mã 1, VIOLATION khác vòng 0, của vòng 1

- eval: E6
  run_id: minted-nang-kit-3-3-0-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/the-ky.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    the-ky: 369 hồ sơ signed-off hay machine-cleared ở 074c10a1; thẻ của kit v3.1.1 và v3.3.0 giống từng byte ở 368; 1 hồ sơ ngoại lệ chỉ khác ở các dòng đã ghim

- eval: E6b
  run_id: minted-nang-kit-3-3-0-E6b-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E7
  run_id: minted-nang-kit-3-3-0-E7-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    ℹ duration_ms 28950.129416

- eval: E7b
  run_id: minted-nang-kit-3-3-0-E7b-r3
  exit_code: 0
  baseline: n-a
  verifier: scripts/product-map.mjs
  verified_at: 2026-11-30T12:04:44Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

### Lệnh suite (hồi quy)

- cmd: bun run test -- --filter=api
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_api-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

- cmd: bun run test -- --filter=app --filter=@crm/ui
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_app_filter_crm_ui-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

- cmd: bun run test -- --filter=agent --filter=@crm/auth --filter=@crm/db
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_agent_filter_crm_aut-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

- cmd: bun run test -- --filter=agent-okr --filter=@crm/env --filter=@crm/ai-okr --filter=@crm/telemetry --filter=@crm/validation
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_agent_okr_filter_crm-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

- cmd: bunx turbo run lint --force
  run_id: minted-nang-kit-3-3-0-SUITE-bunx_turbo_run_lint_force-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

- cmd: bun run lint:slop
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_lint_slop-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

- cmd: bunx turbo run build --force
  run_id: minted-nang-kit-3-3-0-SUITE-bunx_turbo_run_build_force-r3
  exit_code: 0
  verified_at: 2026-11-30T12:04:44Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 2 — baseline khong do lai round nay

Eval không phân biệt (xanh trên cả HEAD lẫn baseline), cần xác nhận là regression-guard có chủ ý hoặc viết lại để assert hành vi mới:

- E7b (`node scripts/product-map.mjs --root . --check`)

## Variance

none — mọi eval chạy một lần, kết quả đồng nhất

## Iterations

Round 1: BLOCKED — 9 eval đạt, 6/7 suite xanh; E5, E5c và suite api quá trần chờ; hai phát hiện trong hợp đồng ở E5c. Quay lại thi công.
Round 2: REJECT — E6 đỏ vì thẻ dựng quá giờ dưới tải; suite app và validation đỏ ở ca nhạy thời gian, chạy riêng xanh. Quay lại thi công.
Round 3: PASS — 13/13 eval và 7/7 lệnh suite xanh trên eada192d9; thẻ dựng lại có cờ bộ quét hết hạn và chạy ưu tiên thấp.
