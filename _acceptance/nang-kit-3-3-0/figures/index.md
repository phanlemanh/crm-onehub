# Hình tại điểm quyết định — nang-kit-3-3-0

| Điểm | Đếm | Hình |
| --- | --- | --- |
| d-…-16 chép lại ba tệp lớp CI trong cùng PR | dưới ngưỡng: 1 bước, 0 nhánh rẽ | — |
| d-…-6 không sửa tệp nào của nang-kit-3-1-1 | dưới ngưỡng: 1 bước, 0 nhánh rẽ | — |
| d-…-7 không cài plugin trên máy, in lệnh cập nhật trong mô tả PR | dưới ngưỡng: 1 bước, 0 nhánh rẽ | — |
| d-…-8 Hỏi-1: không chạy làn khô, khai trước giới hạn | 2 nhánh rẽ | `lan-kho.html` |
| d-…-17 Hỏi-8: nhận hoi-dap-okr là ngoại lệ của AC-6 | 3 bước nối tiếp, 2 nhánh rẽ | `the-ky.html` |
| d-…-9 … d-…-14 Hỏi-2 … Hỏi-7: sáu dòng bảng khoá | dưới ngưỡng: mỗi dòng một công tắc bật/tắt, không luồng | — |
| gap-probe P0 «AC-6 tự ghim bảng ngoại lệ» | gộp vào Hỏi-8 | `the-ky.html` |

## Đề bài `the-ky`

- Loại: flowchart trái sang phải.
- Nút: «369 hồ sơ đã ký trên 074c10a18 (356 signed-off, 13 machine-cleared)» → «dựng thẻ bằng gate-card.js của v3.1.1 và
  v3.3.0» → «so từng byte» → «368 giống» / «1 khác: hoi-dap-okr».
- Nhãn trên nhánh khác: «7/17 đạt · 10 CHƯA đạt» thành «17/17 đều đạt» + dòng thêm «10 eval mang kết quả từ lượt trước».
- Nhánh rẽ Hỏi-8: «nhận ngoại lệ, ghim nguyên văn (khuyên)» / «không nhận: E6 đỏ tới khi kit sửa».
- AC liên quan: AC-6.

## Đề bài `lan-kho`

- Loại: flowchart trái sang phải.
- Nút: «PR gộp kéo kit v3.3.0» → «eval của hồ sơ đã ký» → nhánh rẽ Hỏi-1.
- Nhánh 1 (khuyên): «khai trước: eval viết cứng v3.1.1 của nang-kit-3-1-1 đỏ sau gộp; lưới trước-gộp không kéo hồ sơ nào».
- Nhánh 2: «chạy làn khô 60 eval · 50 lệnh · 27 hồ sơ trên tip rồi trên nhánh chính» → «thêm cỡ 2–3 giờ máy, một AC mới».
- AC liên quan: AC-5, AC-6.
