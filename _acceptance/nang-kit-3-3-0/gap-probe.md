---
slug: nang-kit-3-3-0
at: 2026-11-30T06:04:06Z
verdict: findings
p0: 2
p1: 2
p2: 1
---
## Findings
| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | contract | Dòng sổ d-20261130T055714Z-2 bỏ coverage-scan với nguồn muc-tieu trích hợp đồng của vòng trước — câu ấy không quyết phạm vi vòng này [nang-kit-3-1-1#F1] [sua-bom-gio-test-api#F1] | Người ký tin việc bỏ quét đã được quyết sẵn; diff kit lần này rộng hơn, một chỗ ghim kit không đếm lọt mà không AC nào đỏ | Dòng mới mang supersedes, nguồn chi-nguoi hay mot-loi có lối chết nói rõ | fixed: dòng d-20261130T060345Z-15 supersedes d-2, nguồn mot-loi — không gian một chiều là danh sách chỗ ghim kit, AC-7 đo bằng phép tìm số 3.1.1 có hay không chữ v với danh sách miễn viết trước |
| P0 | contract | AC-6 để máy tự ghim bảng ngoại lệ sau khi thấy thẻ khác — đo vòng tròn; chấp nhận thẻ đã ký đổi là lựa chọn chỉ người có; không gì cấm dòng ghim đổi phán quyết | Máy ghim đúng các dòng vừa khác, E6 xanh, kể cả khi một dòng đổi PASS thành FAIL | Một câu chi-nguoi cho mỗi hồ sơ ngoại lệ; ca E6b: dòng ghim chạm phán quyết thì đỏ | fixed: AC-6 cấm dòng ghim mang phán quyết, ca «AC-6 «dòng ghim chạm phán quyết là đỏ»» trong E6b; human-gate1: bảng ngoại lệ (nếu phép đo trên 074c10a18 thấy) lên thẻ thành một câu Hỏi có dòng cũ, dòng mới — không ngoại lệ thì không câu |
| P1 | contract | Dòng d-20261130T055714Z-5 (mot-loi) chỉ loại lối «không chép», không loại lối tách PR [nang-kit-3-1-1#F1]; cost_if_wrong ghi nhầm luật 3.2.0 | Người ký tin chỉ có một lối và đọc sai bản luật crm đang chạy | Dòng mới supersedes, lối chết loại cả tách PR, sửa 3.1.1 | fixed: dòng d-20261130T060345Z-16 supersedes d-5 — lối chết gồm tách PR (theo nang-kit-3-1-1#d-20261124T144716Z-8), luật hiện chạy là 3.1.1, giá sai là CI của PR này chặn, đo ở AC-5 |
| P1 | evals | E7 chỉ tìm chuỗi v3.1.1; chỗ ghim dạng 3.1.1 không chữ v lọt | Một tệp sống ghi phiên bản kit dạng 3.1.1, E7 xanh mà kho lệch thẻ | Tìm cả hai dạng với danh sách miễn viết trước; ca cấy dạng không chữ v | fixed: AC-7 mở rộng; ca «AC-7 «không tệp sống nào còn số 3.1.1 không chữ v ngoài danh sách miễn»» với MIEN_SO_TRAN viết trước (phụ thuộc npm, chú thích config) và hai bản cấy đỏ |
| P2 | evals | E3 đo bộ giải trên cache dựng tay, không đi đường CI thật (clone, marketplace add, plugin install) | Lệnh cài thật ở 3.3.0 đặt cache khác khuôn dựng tay; luồng gom hỏng sau gộp mà E3 xanh | Đi đúng ba bước của tin-hieu-gom.yml trong cấu hình tạm rồi chạy bộ giải | fixed: E3b (rang/cai-that.mjs) — clone theo KIT_REF của HEAD, marketplace add, plugin install trong CLAUDE_CONFIG_DIR tạm, bộ giải của phiên gom ra acceptance-gate/3.3.0; chiều đỏ ở ca «AC-3 «hàm xét cài thật»» |
