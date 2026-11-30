# crm nâng kit nghiệm thu từ delivery-loop v3.1.1 lên v3.3.0 — design

Ngày 2026-11-30 · Hồ sơ `_acceptance/nang-kit-3-3-0/` · Nhánh `chore/nang-kit-3-3-0`, cắt từ `origin/onehub` `074c10a18`
(đã kiểm lúc mở phiên: HEAD = `origin/onehub`, 0 PR mở).

## Vì sao

Kit `phanlemanh/delivery-loop` phát hành `v3.3.0` ngày 29/11 (thẻ có chú thích `5f8ab92e`, bóc tới
`c3db0a5c48cdd3f610dc72f0a33269c3d0f66e39`). Ngày 30/11 chủ kho quyết mọi kho tiêu thụ cùng đứng ở một thẻ kit; sau khi bỏ
Quỹ hàng, chỉ còn crm phải nâng. Đề bài: `migration/de-bai-crm-quy-hang-3-3-0.md` ở nhánh `chuyen-nha` của kho kit.
`onehub-inventory` đã nâng xong (PR #148, commit gộp `6038c5d4`). crm đang ghim `v3.1.1`, chưa nhận `v3.2.0`, nên vòng
làm phần «Kho tiêu thụ làm gì khi nhận» của cả hai mục 3.2.0 và 3.3.0 trong `CHANGELOG.md` của kit.

## Thay đổi

Năm tệp, như lần nâng trước (`nang-kit-3-1-1`, PR #623):

1. `.claude/settings.json` dòng 25, `extraKnownMarketplaces.delivery-loop.source.ref`: `v3.1.1` → `v3.3.0`.
2. `.github/workflows/tin-hieu-gom.yml` dòng 51, `KIT_REF`: `v3.1.1` → `v3.3.0`.
3. Lớp chép CI: chép lại `lib/evidence-core.cjs`, `lib/out-of-contract.cjs`, `lib/workspace-record.cjs` từ
   `plugins/acceptance-gate/lib/` của thẻ. crm CHÉP lớp CI (khối `INIT-CI-COPY-LIST`, 39 đích; `acceptance.yml` chạy
   `scripts/pre-merge-check.sh` của chính kho), nên bước «chép lại ba tệp» của ghi chú 3.3.0 áp nguyên văn. Đo 30/11 trên
   `074c10a18`: 36/39 đích khớp từng byte bản ở thẻ, đúng ba tệp ấy lệch, và cả ba đều đổi từ `v3.1.1`.
   `scripts/resolve-plugin.mjs` khớp bản `feature-loop` của thẻ. `risk_tiers.t1_skip_globs` đã liệt đủ 39 đích —
   `_acceptance/config.yaml` không đổi.

Không tệp sống nào khác nhắc `v3.1.1` (`git grep -l v3.1.1`: chỉ hai tệp trên, `PRODUCT-MAP.md`, hồ sơ và thiết kế của
`nang-kit-3-1-1`).

### Bước CI của `tin-hieu-gom.yml` còn đúng ở 3.3.0

Bước «Cài Claude Code và gói acceptance-gate» clone `delivery-loop` theo `--branch "$KIT_REF"`, `claude plugin marketplace
add` thư mục ấy, rồi `claude plugin install acceptance-gate@delivery-loop`. Ở `v3.3.0`: `.claude-plugin/marketplace.json`
vẫn tên `delivery-loop`, plugin `acceptance-gate` vẫn ở `./plugins/acceptance-gate`. Phiên gom (`scripts/tin-hieu/gom-cau-hinh.ts`,
`GOM.kit.giai`) đòi `scripts/tin-hieu.mjs`, `skills/signal-intake/SKILL.md`, `scripts/cat-luot.mjs` và gọi hai skill
`acceptance-gate:signal-intake`, `acceptance-gate:scope-slice` — cả năm có ở thẻ, và `tin-hieu.mjs`, `cat-luot.mjs`, hai
`SKILL.md` không đổi giữa `v3.1.1` và `v3.3.0`. Kiểm chéo đêm đòi gói `dispatch` (`KIEM_CHEO.goiDieuPhoi`) — có ở thẻ, bản
`3.3.0`. AC-3 đo bộ giải với đúng đối số của hai bên trên một cache dựng từ thẻ.

### Đường nền

`_acceptance/nang-kit-3-3-0/duong-nen.md` (30/11 trên `074c10a18`): bộ test của kho, lưới trước-gộp và công cụ đều xanh.
Dòng đỏ duy nhất là «engine»: `lib/evidence-core.cjs`, `lib/workspace-record.cjs`, `lib/out-of-contract.cjs` lớp chép lệch
bản đang chạy (3.3.0 trong cache) — đúng ba tệp việc 3 chép lại.

## Kit đổi gì giữa `v3.1.1` và `v3.3.0`

`git diff --name-only v3.1.1 v3.3.0 -- plugins/`: 41 tệp — `acceptance-gate` 13 (ba tệp lớp chép, ba tệp `lib/` mới
`bang-dieu-kien.cjs`, `doc-tep.cjs`, `tep-lenh.cjs`; `gate-card.js`, `dinh-tuyen-may.cjs`, `so-man.cjs`), `dispatch` 19,
`feature-loop` 7 (gồm `workflows/acceptance-verify.js`, `pr-san-sang.mjs`, `repin-lane.mjs`, `s4-args.mjs`),
`roadmap` và `knowledge` chỉ đổi số. `diagram-design` giữ `3.0.0`. `pre-merge-check.sh` không đổi.

## Đổi hành vi mặc định không qua khoá

| # | Từ | Đổi gì | Ở crm |
| --- | --- | --- | --- |
| 1 | 3.2.0 | `dispatch`: nối lại đợt trên tài khoản quá ngưỡng báo trước trả kế hoạch rỗng và dừng (trước: vẫn trả kế hoạch mở chip) | crm cài `dispatch`. Đợt cuối `ban-do-khuon-3010` đã đóng 03/11; không đợt nào mở trên máy này. Chạm lần bàn giao tài khoản kế tiếp |
| 2 | 3.2.0 | `pr-san-sang` bỏ qua tệp T1 khi xét vật đổi sau lượt chấm; kho có `stale_scope: paths` thì bỏ cả tệp ngoài `paths` | crm khai `PRODUCT-MAP.md`, `LO-TRINH.html`, `docs/**`… là T1 và bật `stale_scope: paths`: lệnh thôi từ chối mở PR khi chỉ tệp máy sinh đổi. Có lợi |
| 3 | 3.3.0 | Lưới trước-gộp xét lại hồ sơ đã ký khi PR vừa sửa tệp trong thư mục hồ sơ ấy vừa đổi tệp mà `paths` của nó trỏ tới — trước đây xanh | Kit đo 1/19 lần gộp ở crm từ 01/11. PR này không sửa thư mục hồ sơ đã ký nào nên không bị kéo. Lối gỡ khi gặp: ghim lại hồ sơ ấy trong chính PR, hoặc tách phần sửa hồ sơ |
| 4 | 3.3.0 | Máy tự định tuyến mục ngoài hợp đồng thôi tự ghi mục mức nặng (`severity: high`); mục ấy lên «Cần anh quyết» | crm bật `feature_loop.ngoai_n_tu_dinh_tuyen`, nên chịu. Đo bằng bộ đọc 3.3.0: từ khi bật, 9 hồ sơ có dòng máy định tuyến, 20 mục, **0 mục mức nặng**. Trên toàn lịch sử crm: 53/288 hồ sơ T2 có ít nhất một mục mức nặng máy đề xuất ghi giới hạn hay chấp nhận (150/2 814 mục, 5,3 %) — cỡ một phần năm hồ sơ T2 xanh sẽ có thêm câu hỏi ở Cổng Bằng chứng |
| 5 | 3.3.0 | Thẻ Cổng Bằng chứng thêm khối «Điều kiện của PASS», «Thẻ không đọc được», «Trong hợp đồng», dòng «đã bị thay — không in», hai cờ vàng; ô PASS mang sang dạng cũ được đếm (#49) | Không khối nào đổi phán quyết. Thẻ hồ sơ đã ký: đo ở mục dưới |

## Hồ sơ đang giữa vòng lúc nâng

Trên `origin/onehub` `074c10a18`: 377 hồ sơ — 356 `signed-off`, 13 `machine-cleared`, 7 `da-cham-boi-thuc-te`, 1
`approved`. Không hồ sơ nào `implemented` hay `verified`; không nhánh remote nào mang hồ sơ đang trình ký; 0 PR mở.

| Hồ sơ | Trạng thái | Thẻ kit 3.1.1 | Thẻ kit 3.3.0 |
| --- | --- | --- | --- |
| `thuoc-cua-lat-3a-co-rang` | `approved` từ 04/09, chưa có báo cáo bằng chứng | 35 223 byte | giống từng byte |

## Thẻ hồ sơ đã ký dưới hai kit

Ghi chú phát hành 3.3.0 hứa thẻ hồ sơ đã ký giữ nguyên từng byte; vòng của Inventory thấy lời hứa ấy không đứng ở một hồ sơ
(`english-query-words`: dòng đếm phép đạt tăng, thêm dòng «eval mang kết quả từ lượt trước»). Vòng này dựng thẻ Cổng Bằng
chứng của mọi hồ sơ `signed-off`/`machine-cleared` trên cây cố định `074c10a18` bằng `gate-card.js` của hai thẻ và so từng
byte. Hồ sơ ngoại lệ, nếu có, được ghim NGUYÊN VĂN từng dòng được phép đổi ngay từ lượt đầu (AC-6); mọi khác biệt khác đỏ.

Đã đo ngày 30/11 trên `074c10a18`: **369 hồ sơ** (356 `signed-off`, 13 `machine-cleared`), mỗi hồ sơ dựng hai lần, mọi
lần thoát 0. **368 giống từng byte**; một hồ sơ khác — `hoi-dap-okr` — đúng ở cách đếm eval mang sang (#49 của 3.3.0):

| | Kit `v3.1.1` | Kit `v3.3.0` |
| --- | --- | --- |
| Dòng đổi | `7/17 phép kiểm máy đạt · 10 CHƯA đạt — xem lại trước khi ký.` | `17/17 phép kiểm máy đều đạt · bằng chứng đủ, không lỗi.` |
| Dòng thêm | — | `10 eval mang kết quả từ lượt trước — lượt này không chạy lại: E3, E4, E5, E6, E6c, E6m, E7, E10, E10m, E13` |

Không dòng nào mang phán quyết. Hai dòng được ghim nguyên văn trong `NGOAI_LE` của `rang/the-ky.mjs`; câu hỏi nhận hay không
nhận là Hỏi-8. Ghi chú phát hành 3.3.0 nói thẻ đã ký không đổi byte nào — lệch này (giống lệch PR #148 của Inventory thấy) ghi
vào báo cáo cho phiên giữ đợt. Phép đo còn dựng 8 hồ sơ ở trạng thái khác (7 `da-cham-boi-thuc-te`, 1 `approved`): đều giống.

## Bảng khoá — đo trên `074c10a18`

Mốc 3.2.0 và 3.3.0 không thêm khoá cấu hình. Khoá crm đã bật (không hỏi lại): `ngoai_n_tu_dinh_tuyen`, `do_san_tren_nen`,
`repin_parallel_suites`, `repin_retry`, `repin_ci_blank_env`, `repin_cost_cmd`, `model_carry_cmd`, `stale_scope: paths`,
`tin_hieu`, `tri_thuc`, `lo_trinh.tep`. Sáu dòng chưa bật — mỗi dòng một câu ở Cổng Phạm vi:

| Dòng | Từ | Số đo hôm nay | Máy khuyên |
| --- | --- | --- | --- |
| `feature_loop.gop_theo_loi_ky` | 3.1.0 | Không có. crm gộp bằng tay chủ kho; luật kho: gộp chỉ khi chủ kho bảo ở phiên | **Chưa bật.** Bật là cho máy gộp theo câu ký; luật kho hiện giữ việc bấm gộp ở người |
| `lo_trinh.chan` | 2.x | 6 hồ sơ mới từ 01/11; 3 ngoài mọi hàng lộ trình (`nang-kit-3-1-1`, `sua-bom-gio-test-api`, `chuyen-cho-delivery-loop-3-0`) | **Chưa bật.** Hồ sơ ngoài lộ trình là việc kit, hạ tầng — CLAUDE.md: lộ trình chỉ chứa việc dựng tính năng |
| `ban_do.ngoai_git` | 3.1.0 | 11/13 commit gộp vào `onehub` từ 01/11 chạm `PRODUCT-MAP.md` hay `LO-TRINH.html`; chưa đo số xung đột thật | **Chưa bật ở vòng này.** Thiếu số xung đột thật; đổi chỗ sống của bản đồ là một vòng riêng |
| `tro_ly_quyet_dinh.mac_ky` | 3.1.0 | crm chưa có danh sách thăng cấp (`tro_ly_quyet_dinh.thang_cap`) | **Chưa bật.** Không loại câu nào đủ tiền lệ đã ký để máy đi theo khuyến nghị |
| `governance/delegation.yaml` | 3.2.0 | Kho chưa có tệp (chỉ `governance/autonomy.yaml`) | **Không viết lúc này.** Tệp chỉ có tác dụng trong đợt; không đợt nào mở |
| Ô đợt `tu_merge`, `chuyen_gop`, `gop_khong_chay_lai_ci` (`dieu-phoi.config.json`) | 2.x–3.1.1 | Đợt cuối `ban-do-khuon-3010` (đóng 03/11) có `tu_merge: true` | **Quyết khi mở đợt kế**, giữ như đợt trước |

Không bật khoá nào trong PR này (một mối quan tâm mỗi PR). Dòng nào chủ kho nói «bật» thành một PR riêng sau vòng.

## Eval của hồ sơ đã ký mà vòng này làm đỏ

Lối 1 — làn khô như lần trước (AC-6 của `nang-kit-3-1-1`): chạy mọi eval `test`/`script` của hồ sơ đã ký có `paths` khớp
tệp PR đổi, trên tip và trên nhánh chính. Lần trước 96 ứng viên, 36 đỏ (29 đỏ cả hai bên), nhiều giờ máy; lần này đếm trên
danh sách tệp viết trước: 60 eval, 50 lệnh, 27 hồ sơ. Lối 2 — khai trước: eval viết cứng `v3.1.1` của `nang-kit-3-1-1`
(E1–E4, `thu/nang-kit.test.mjs`, `rang/kit.mjs`) sẽ đỏ, đúng giới hạn Ngoài-2 và Ngoài-9 chủ kho đã nhận ở hồ sơ ấy. Cổng
trước-gộp không kéo hồ sơ nào vào diện xét vì PR không sửa thư mục hồ sơ đã ký (đổi hành vi 3). Máy khuyên lối 2 (Hỏi-1).

## Phép đo

Dựng lại từ `_acceptance/nang-kit-3-1-1/rang/` (đã qua lượt chấm), đổi ma trận sang `v3.1.1 → v3.3.0`. Kit đọc từ bản kéo
cục bộ có hai thẻ đúng commit, hay clone trần vào `.acceptance-runs/`. Mỗi phép đo có cặp hai chiều trong
`thu/nang-kit.test.mjs` (vật thật xanh, bản phá đỏ với thông điệp ghim).

## Máy đang cài gì (không phải việc của vòng)

crm cài sáu gói ở bản `3.1.1` theo dự án; chợ `delivery-loop` của máy đã ở `v3.3.0` (chủ kho chỉnh 30/11). Phiên này nạp
skill `feature-loop` 3.1.1, nhưng bộ giải gói (`resolve-plugin.mjs`) chọn bản cao nhất trong cache, nên các lệnh
`acceptance-gate` của vòng chạy bản `3.3.0` (cache có sẵn từ lần cài của Inventory). Sau khi PR gộp, chủ kho chạy trong
`~/dev/crm`, mỗi gói một lần: `claude plugin update <gói>@delivery-loop --scope project` cho `acceptance-gate`,
`feature-loop`, `dispatch`, `roadmap`, `knowledge`, `diagram-design`; rồi mở phiên MỚI. Máy in lệnh trong mô tả PR, không
tự chạy.

## Rủi ro

- Lớp chép đổi trong cùng PR: CI `Acceptance` của chính PR này chạy luật 3.3.0. Đo ở AC-5.
- Thẻ là đối tượng gắn lại được; phép đo ghim commit, thẻ trỏ chỗ khác là đỏ.
- Đo thẻ 369 hồ sơ dưới hai kit tốn ~15 phút máy mỗi lượt (≈ 20 giây một thẻ khi máy tải nặng); phép đo chạy trên cây cố
  định nên `paths` chỉ trỏ thước — lượt sau mang kết quả sang khi thước không đổi.
