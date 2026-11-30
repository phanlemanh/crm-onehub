## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **QUET_HET_HAN only catches the timeout case, so other scanner failures still pass E6 as byte-identical**
  Người dùng thấy gì: Nếu bộ đọc trạng thái làn gặp một lỗi không phải hết giờ, phép so thẻ vẫn báo đạt dù phần thẻ phụ thuộc bộ đọc đó chưa được so thật. Sản phẩm của người dùng không bị ảnh hưởng, chỉ có phép kiểm nội bộ của đợt nâng kit kém chặt hơn.
  Căn cứ: Hậu quả nhẹ: chỉ làm một phép kiểm nội bộ bỏ sót hiếm gặp, không mất dữ liệu và không chạm người dùng, chạy lại là thấy.
  file: `_acceptance/nang-kit-3-3-0/rang/the-ky.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (quét lớp nhưng chỉ có điểm-case): cờ «bộ quét hết hạn» chỉ được thử ở phía kit v3.1.1, phía v3.3.0 không có ca nào**
  Người dùng thấy gì: Bài kiểm của phép so thẻ mới chỉ thử trường hợp lỗi đọc trạng thái ở kit cũ, chưa thử riêng ở kit mới. Nếu sau này ai đó sửa nhầm phần kiểm kit mới, bài kiểm vẫn xanh và không báo.
  Căn cứ: Hậu quả nhẹ và gián tiếp: chỉ ảnh hưởng độ tin cậy của công cụ kiểm nội bộ, người dùng không thấy gì, và có thể bổ sung ca thử bất cứ lúc nào với chi phí thấp.
  file: `_acceptance/nang-kit-3-3-0/thu/nang-kit.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Dòng tóm tắt của luoi-pr.mjs gọi mọi lỗi là «VIOLATION khác vòng», kể cả hai loại lỗi mới không phải VIOLATION (r2)**
  Người dùng thấy gì: Khi phép kiểm lưới PR báo lỗi vì lưới chạy chưa xong hoặc thiếu luật, dòng tóm tắt vẫn ghi là có hồ sơ khác vòng bị vi phạm. Người đọc có thể đi tìm một hồ sơ không hề có, nhưng kết quả đạt hay đỏ vẫn đúng.
  Căn cứ: Chỉ làm dòng tóm tắt gây hiểu nhầm cho người đọc, không làm kết quả đạt hay đỏ sai và không mất dữ liệu; chạy lại hoặc đọc log là thấy đúng, nên ghi lại là đủ.
  file: `_acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
