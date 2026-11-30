# Review findings: nang-kit-3-3-0 (round 2)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Dòng tóm tắt của luoi-pr.mjs gọi mọi lỗi là «VIOLATION khác vòng», kể cả hai loại lỗi mới không phải VIOLATION**
  Người dùng thấy gì: Khi phép kiểm lưới PR báo lỗi vì lưới chạy chưa xong hoặc thiếu luật, dòng tóm tắt vẫn ghi là có hồ sơ khác vòng bị vi phạm. Người đọc có thể đi tìm một hồ sơ không hề có, nhưng kết quả đạt hay đỏ vẫn đúng.
  Căn cứ: Chỉ làm dòng tóm tắt gây hiểu nhầm cho người đọc, không làm kết quả đạt hay đỏ sai và không mất dữ liệu; chạy lại hoặc đọc log là thấy đúng, nên ghi lại là đủ.
  file: `_acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Không có.

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
