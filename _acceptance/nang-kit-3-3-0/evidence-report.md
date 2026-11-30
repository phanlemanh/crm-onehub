---
schema_version: 2
feature_slug: nang-kit-3-3-0
verdict: BLOCKED
failed_evals: []
reason: "Ba lenh vuot thoi luong, khong co dong __EXIT= de ket luan: (1) node _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs (E5) vuot thoi luong khai long_running, lenh cho tra __QUA_HAN; (2) node _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs (E5c) vuot thoi luong khai long_running, lenh cho tra __QUA_HAN; (3) bun run test -- --filter=api chay qua 30 phut (16:19 den 16:49 +07, 2026-11-30) chua xong, tien trinh nen bj83ibl2f van con chay, tep dau ra rong. Khong phai loi ma nguon: can chay lai voi thoi luong dai hon (khai long_running: 30 cho eval neu can)."
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: ef64765100d83b2542e068f915a1d4886c1f049c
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
| E5 | AC-5 | script | BLOCKED |
| E5b | AC-5 | script | PASS |
| E5c | AC-5 | script | BLOCKED |
| E6 | AC-6 | script | PASS |
| E6b | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E7b | AC-7 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-nang-kit-3-3-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E2
  run_id: minted-nang-kit-3-3-0-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E2b
  run_id: r1-l2-1-20261130091904
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    ban-cai: kiem-ban-cai.mjs của v3.3.0 --ref v3.3.0 thoát 0: [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.3.0 (c3db0a5c) cài đúng tag

- eval: E3
  run_id: minted-nang-kit-3-3-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E3b
  run_id: minted-nang-kit-3-3-0-E3b-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/cai-that.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    cai-that: clone v3.3.0 theo KIT_REF, marketplace add, plugin install acceptance-gate@delivery-loop trong cấu hình cách ly

- eval: E4
  run_id: minted-nang-kit-3-3-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E5
  run_id: minted-nang-kit-3-3-0-E5-r1
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    BLOCKED: vuot thoi luong khai (long_running), lenh cho tra __QUA_HAN, chua co dong __EXIT=
    Khong co ma thoat de ket luan; can chay lai voi thoi luong dai hon.

- eval: E5b
  run_id: minted-nang-kit-3-3-0-E5b-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E5c
  run_id: minted-nang-kit-3-3-0-E5c-r1
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    BLOCKED: vuot thoi luong khai (long_running), lenh cho tra __QUA_HAN, chua co dong __EXIT=
    Khong co ma thoat de ket luan; can chay lai voi thoi luong dai hon.

- eval: E6
  run_id: minted-nang-kit-3-3-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/rang/the-ky.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    the-ky: 369 hồ sơ signed-off hay machine-cleared ở 074c10a1; thẻ của kit v3.1.1 và v3.3.0 giống từng byte ở 368; 1 hồ sơ ngoại lệ chỉ khác ở các dòng đã ghim

- eval: E6b
  run_id: minted-nang-kit-3-3-0-E6b-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E7
  run_id: minted-nang-kit-3-3-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs
    duration_ms 48179.245

- eval: E7b
  run_id: minted-nang-kit-3-3-0-E7b-r1
  exit_code: 0
  baseline: green
  verifier: scripts/product-map.mjs
  verified_at: 2026-11-30T09:19:04Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

### Lệnh suite (hồi quy)

- cmd: bun run test -- --filter=api
  run_id: bj83ibl2f
  verified_at: 2026-11-30T09:19:04Z
  ket_qua: BLOCKED — chay qua 30 phut (16:19 den 16:49 +07), tien trinh nen van con chay, tep dau ra rong, chua co dong __EXIT=; chua chay lai.

- cmd: bun run test -- --filter=app --filter=@crm/ui
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_app_filter_crm_ui-r1
  exit_code: 0
  verified_at: 2026-11-30T09:19:04Z

- cmd: bun run test -- --filter=agent --filter=@crm/auth --filter=@crm/db
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_agent_filter_crm_aut-r1
  exit_code: 0
  verified_at: 2026-11-30T09:19:04Z

- cmd: bun run test -- --filter=agent-okr --filter=@crm/env --filter=@crm/ai-okr --filter=@crm/telemetry --filter=@crm/validation
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_test_filter_agent_okr_filter_crm-r1
  exit_code: 0
  verified_at: 2026-11-30T09:19:04Z

- cmd: bunx turbo run lint --force
  run_id: minted-nang-kit-3-3-0-SUITE-bunx_turbo_run_lint_force-r1
  exit_code: 0
  verified_at: 2026-11-30T09:19:04Z

- cmd: bun run lint:slop
  run_id: minted-nang-kit-3-3-0-SUITE-bun_run_lint_slop-r1
  exit_code: 0
  verified_at: 2026-11-30T09:19:04Z

- cmd: bunx turbo run build --force
  run_id: minted-nang-kit-3-3-0-SUITE-bunx_turbo_run_build_force-r1
  exit_code: 0
  verified_at: 2026-11-30T09:19:04Z

## Known limits

## Ngoài hợp đồng

## Analyst

Eval khong-phan-biet (xanh tren ca HEAD lan baseline): E7b (node scripts/product-map.mjs --root . --check) — regression-guard, khong chung minh hanh vi moi cua feature.

Baseline khong do:
- node --test _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/ban-cai.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/cai-that.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/cai-that.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/doi-chung.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi
- node _acceptance/nang-kit-3-3-0/rang/the-ky.mjs: bo qua baseline: tep _acceptance/nang-kit-3-3-0/rang/the-ky.mjs co o cay dang kiem nhung chua co o merge-base 074c10a18f12b90dd492834ffc4ac609767d3d6e — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E5, E5c va lenh suite bun run test -- --filter=api bi BLOCKED do vuot thoi luong (khong co dong __EXIT=); cac eval con lai xanh. Can chay lai ba lenh do voi thoi luong dai hon, khong phai loi ma nguon.
