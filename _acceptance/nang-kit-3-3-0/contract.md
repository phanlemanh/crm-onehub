---
schema_version: 1
feature: crm nâng kit nghiệm thu delivery-loop từ v3.1.1 lên v3.3.0 — ref chợ của phiên, KIT_REF của luồng gom tín hiệu, ba tệp lớp CI chép lại từ thẻ 3.3.0; không đổi hành vi sản phẩm
slug: nang-kit-3-3-0
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [ci, config]
status: machine-cleared
approved_by: Phan Le Manh
approved_at: 2026-11-30
design_doc: docs/superpowers/specs/2026-11-30-nang-kit-3-3-0-design.md
---

# Acceptance Contract: nang-kit-3-3-0

## Context

Kit `v3.3.0` ra ngày 29/11 (thẻ có chú thích `5f8ab92e`, bóc tới commit `c3db0a5c`). Ngày 30/11 chủ kho quyết mọi kho
tiêu thụ cùng đứng ở một thẻ kit; crm là kho cuối còn phải nâng. crm ghim `v3.1.1` ở ref chợ trong `.claude/settings.json`
và `KIT_REF` của `.github/workflows/tin-hieu-gom.yml`; lớp CI chép từ kit lệch ba tệp so với thẻ mới. Hạng T2: không tệp nào
thuộc `t3_paths`. Mẫu: vòng `nang-kit-3-1-1` (PR #623) của kho này và PR #148 của `onehub-inventory`.

Source input: đề bài `migration/de-bai-crm-quy-hang-3-3-0.md` (nhánh `chuyen-nha` của kho kit) · ghi chú phát hành 3.3.0
và 3.2.0 trong `CHANGELOG.md` của kit ở thẻ `v3.3.0` · thiết kế `docs/superpowers/specs/2026-11-30-nang-kit-3-3-0-design.md`

## Criteria

- AC-1: Given `.claude/settings.json` ở HEAD và ở merge-base với nhánh chính, When so hai bản và đọc
  `.claude-plugin/marketplace.json` của kit ở commit thẻ `v3.3.0`, Then `extraKnownMarketplaces.delivery-loop.source.ref` là
  `v3.3.0`, đặt lại đúng khoá ấy về `v3.1.1` thì tệp bằng bản merge-base (cùng thứ tự khoá), và chợ của thẻ mang tên
  `delivery-loop` có đủ sáu plugin đang bật `@delivery-loop`.
- AC-2: Given kho kit, When bóc thẻ `v3.3.0` tới commit, đọc `plugin.json` của sáu plugin ở commit ấy, và chạy
  `kiem-ban-cai.mjs --ref v3.3.0` của chính thẻ trên một bản kéo có thẻ, Then thẻ trỏ
  `c3db0a5c48cdd3f610dc72f0a33269c3d0f66e39` (không phải đối tượng thẻ), năm plugin `acceptance-gate`, `feature-loop`,
  `dispatch`, `roadmap`, `knowledge` mang bản `3.3.0`, `diagram-design` mang `3.0.0`, và lệnh kiểm bản cài thoát 0 với dòng
  tổng kết `TỔNG KẾT: ĐẠT n/n` có n > 0.
- AC-3: Given `.github/workflows/tin-hieu-gom.yml`, When luồng gom tín hiệu cài kit, Then tệp có đúng một dòng
  `KIT_REF: v3.3.0` và mọi dòng khác bằng bản merge-base; trong một cache dựng từ commit của thẻ, bộ giải kit của kho
  (`scripts/resolve-plugin.mjs`) chạy với đúng đối số của phiên gom (`GOM.kit.giai`) ra thư mục
  `delivery-loop/acceptance-gate/3.3.0`, và với gói điều phối của kiểm chéo đêm (`KIEM_CHEO.goiDieuPhoi`) ra
  `delivery-loop/dispatch/3.3.0`; mọi skill mà phiên gom gọi (`GOM.moHinh.skill`) có `SKILL.md` ở gói `acceptance-gate`
  của thẻ; và đi đúng ba bước cài của tệp ấy (clone theo `KIT_REF`, `claude plugin marketplace add`,
  `claude plugin install acceptance-gate@delivery-loop`) trong một cấu hình Claude tạm thì các lệnh thoát 0 và bộ giải của
  phiên gom trên cache của cấu hình ấy ra `delivery-loop/acceptance-gate/3.3.0`.
- AC-4: Given PR này, When so mọi đích của khối `INIT-CI-COPY-LIST` trong `plugins/acceptance-gate/commands/acceptance-init.md`
  ở commit thẻ với tệp cùng đường trong kho, Then danh sách có đúng 39 đích, mỗi đích khớp từng byte
  `plugins/acceptance-gate/<nguồn>` của commit ấy, và ba đích khớp được nhờ PR này là đúng `lib/evidence-core.cjs`,
  `lib/out-of-contract.cjs`, `lib/workspace-record.cjs` (lệch ở merge-base); `scripts/resolve-plugin.mjs` khớp từng byte
  `plugins/feature-loop/scripts/resolve-plugin.mjs` của commit ấy; `risk_tiers.t1_skip_globs` liệt đủ 39 đích.
- AC-5: Given merge-base với nhánh chính, When lớp chép của nhánh chính và lớp chép của thẻ 3.3.0 cùng chạy
  `pre-merge-check.sh --recheck-all` trên cây merge-base, Then cả hai chạy đủ luật, 0 VIOLATION và cùng tập hồ sơ OK; trên
  HEAD, lớp chép của HEAD chạy `--recheck-all` vẫn OK mọi hồ sơ ấy, dòng VIOLATION nếu có chỉ mang tên hồ sơ của vòng; và
  lưới chế độ PR đúng như `acceptance.yml` chạy (`pre-merge-check.sh . --base <merge-base>`) trên HEAD không báo VIOLATION
  nào mang tên một hồ sơ khác vòng này.
- AC-6: Given mọi hồ sơ `signed-off` hay `machine-cleared` ở cây cố định `074c10a18` (`origin/onehub` lúc soạn), When dựng
  thẻ Cổng Bằng chứng của từng hồ sơ bằng `gate-card.js` của kit `v3.1.1` rồi của kit `v3.3.0` trên cùng cây, Then số hồ sơ
  đã dựng bằng số hồ sơ ở hai trạng thái ấy đếm bằng git, mọi lần dựng thoát 0, và hai bản thẻ giống nhau từng byte ở mọi
  hồ sơ trừ đúng các hồ sơ trong bảng ngoại lệ của `rang/the-ky.mjs`; ở mỗi hồ sơ ngoại lệ, phần chữ của thẻ chỉ khác ở
  đúng các dòng được ghim nguyên văn trong bảng (dòng cũ → dòng mới, dòng thêm) — mọi khác biệt khác đỏ; không dòng ghim
  nào mang phán quyết (`PASS`, `REJECT`, `BLOCKED`, `PENDING-JUDGMENT`, `UNCERTAIN`, `FAIL`).
- AC-7: Given PR này, When so diff với nhánh chính và tìm chữ `v3.1.1` trong tệp được theo dõi, Then mọi tệp đổi thuộc danh
  sách viết trước của thiết kế (năm tệp mục «Thay đổi», hồ sơ này, thiết kế, kế hoạch, `PRODUCT-MAP.md`, `LO-TRINH.html`);
  không tệp sống nào còn số `3.1.1`, có hay không chữ `v` — số ấy chỉ còn ở sổ kể lại (thư mục hồ sơ `_acceptance/<slug>/`,
  `docs/superpowers/**`, `docs/findings/**`, `PRODUCT-MAP.md`, `LO-TRINH.html`) và ở danh sách miễn viết trước (phụ thuộc
  npm cùng số, dòng chú thích của `_acceptance/config.yaml`); và `product-map.mjs --check` của lớp chép xanh.

## Coverage

- bỏ coverage-scan — phạm vi là diff của kit giữa hai thẻ cộng ba chỗ kho ghim phiên bản, đã đếm hết ở thiết kế mục «Thay
  đổi»; trục được phủ: phía phiên (AC-1) · thẻ và bản cài sạch (AC-2) · luồng kéo kit trong CI gom tín hiệu (AC-3) · lớp CI
  chép (AC-4) · không đổi phán quyết của lưới ở chế độ toàn kho lẫn chế độ PR (AC-5) · thẻ hồ sơ đã ký dưới hai kit (AC-6)
  · diff đúng danh sách, tên phiên bản trong tệp sống, bản đồ vẽ được (AC-7). Bộ suite của kho (`feature_loop.suite_keys`)
  do lượt chấm S4 chạy mỗi lượt, không thành AC riêng. Đổi hành vi mặc định, hồ sơ giữa vòng, bảng khoá: trình ở Cổng Phạm
  vi theo thiết kế, câu trả lời vào sổ quyết định. Dòng sổ «bỏ coverage-scan» trong `decisions.jsonl`.

## Đường đo

- bỏ đường-đo — việc vận hành kho, không có ô cơ hội và ngưỡng nghiệm thu.

## Out of scope

- Bật khoá nào của bảng khoá (`gop_theo_loi_ky`, `lo_trinh.chan`, `ban_do.ngoai_git`, `tro_ly_quyet_dinh.mac_ky`), viết
  `governance/delegation.yaml`, đổi ô đợt — mỗi dòng chủ kho nói «bật» là một PR riêng.
- Sửa thước, `evals.yaml` hay bất cứ tệp nào của `nang-kit-3-1-1` và hồ sơ đã ký khác — eval viết cứng `v3.1.1` của hồ sơ
  ấy đỏ là giới hạn chủ kho đã nhận (Ngoài-2, Ngoài-9 của hồ sơ ấy).
- Cài, cập nhật hay gỡ plugin trên máy; sửa `~/.claude/settings.json`; `claude plugin marketplace remove`.
- Ghim lại hồ sơ đã ký hàng loạt — chỉ ghim lại hồ sơ mà chính PR này bị chặn vì nó.
- Sửa kho kit; lỗi của kit ghi trong báo cáo cho phiên giữ đợt.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Không chạm bất biến nào của AGENTS.md: không mã sản phẩm, không cơ sở dữ liệu.
- Nhánh PR là `onehub`; PR mở nháp (`gh pr create --draft`), chuyển sẵn sàng đúng lúc trình thẻ Cổng Bằng chứng, không
  giữa một lượt chấm.
- Phiên làm vòng nạp skill `feature-loop` 3.1.1; bộ giải gói chọn `acceptance-gate` 3.3.0 có sẵn trong cache — lệnh kit
  của vòng chạy bản ấy. Sau khi gộp, chủ kho cập nhật sáu gói theo dự án rồi mở phiên mới.
- Ngoài-1 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Nếu bộ đọc trạng thái làn gặp một lỗi không phải hết giờ, phép so thẻ vẫn báo đạt dù phần thẻ phụ thuộc bộ đọc đó chưa được so thật. Sản phẩm của người dùng không bị ảnh hưởng, chỉ có phép kiểm nội bộ của đợt nâng kit kém chặt hơn. — `_acceptance/nang-kit-3-3-0/rang/the-ky.mjs`
- Ngoài-2 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Bài kiểm của phép so thẻ mới chỉ thử trường hợp lỗi đọc trạng thái ở kit cũ, chưa thử riêng ở kit mới. Nếu sau này ai đó sửa nhầm phần kiểm kit mới, bài kiểm vẫn xanh và không báo. — `_acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs`
- Ngoài-3 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Khi phép kiểm lưới PR báo lỗi vì lưới chạy chưa xong hoặc thiếu luật, dòng tóm tắt vẫn ghi là có hồ sơ khác vòng bị vi phạm. Người đọc có thể đi tìm một hồ sơ không hề có, nhưng kết quả đạt hay đỏ vẫn đúng. — `_acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs`
