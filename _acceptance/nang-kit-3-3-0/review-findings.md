## Trong hợp đồng

- **luoi-pr.mjs (E5c) báo xanh khi lưới chết giữa chừng: bỏ qua mã thoát và không kiểm dòng sổ luật**
  AC: AC-5
  file: `_acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs:20`
  severity: medium
  source: bugs
  detail: luoi-pr.mjs quyết định đạt hay đỏ chỉ bằng `xetLuoiPr(van)`. Hàm này (rang/luat.mjs:142-146) chỉ đếm các dòng mở đầu bằng `VIOLATION` mang tên hồ sơ khác vòng. `r.status` chỉ được in ra, không được xét (`process.exit(kq.loi.length ? 1 : 0)`). `r.error` cũng không được xét (spawn hỏng, ENOBUFS khi vượt maxBuffer). Không chỗ nào đòi dòng `pre-merge-check: rules ran=N declared-off=0 expected=N`. Hệ quả: nếu `scripts/pre-merge-check.sh` chết trước khi chạy luật thì E5c vẫn thoát 0 và in «VIOLATION khác vòng 0», dù lưới chế độ PR thật ra chưa chấm hồ sơ nào. Ba ví dụ: bash thoát vì lỗi nội tại, thiếu node hay lib, hoặc bị giết. Trường hợp đầu ra rỗng hẳn: `xetLuoiPr("")` trả `loi: []`, nên eval xanh. Lời hứa của AC-5 («lưới chế độ PR … không báo VIOLATION nào mang tên một hồ sơ khác vòng này») chỉ đo được khi lưới đã chạy hết. doi-chung.mjs có chặn đúng chỗ này qua `chay()` trong `soDoiChung` (regex `rules ran=(\d+) declared-off=0 expected=\1`), còn luoi-pr.mjs thì không. Cách sửa: trong `xetLuoiPr`, đòi có dòng `rules ran=… declared-off=0 expected=…` và đòi `r.error` rỗng. Thêm ca chiều đỏ vào E5b: văn bản rỗng hoặc thiếu dòng sổ luật phải ra đỏ.
  rationale: AC-5 hứa lưới chế độ PR chạy trên HEAD và không báo VIOLATION nào của hồ sơ khác vòng; phép đo xanh cả khi lưới chưa chạy nên không chứng minh được lời hứa đó.

- **Hình dạng 4 (assertion âm tính một mình): E5c xanh khi không thấy VIOLATION khác vòng, mà không có đối chứng dương rằng lưới PR đã thật sự chạy**
  AC: AC-5
  file: `_acceptance/nang-kit-3-3-0/rang/luoi-pr.mjs:18`
  severity: medium
  source: measurement
  detail: Kết quả của luoi-pr.mjs chỉ dựa vào `process.exit(kq.loi.length ? 1 : 0)` (dòng 21). `kq` đến từ `xetLuoiPr(van)` (rang/luat.mjs:143-147), và hàm này chỉ lọc các dòng bắt đầu bằng `VIOLATION` mang slug khác vòng. Hai điều không được kiểm. Thứ nhất, mã thoát `r.status` của pre-merge-check.sh chỉ được in ra, không bao giờ được xét. Thứ hai, hàm không đòi dòng `pre-merge-check: rules ran=N declared-off=0 expected=N` mà script in ở scripts/pre-merge-check.sh:1986. Hệ quả: nếu lưới chết sớm (bash lỗi, thiếu node hay lib, rỗng stdout), `van` không có dòng VIOLATION nào nên `loi` bằng [] và E5c thoát 0, tức báo đúng lời hứa «lưới PR chỉ báo hồ sơ của vòng» mà lưới chưa chạy. Ca đơn vị ở thu/nang-kit.test.mjs:226-231 cũng chỉ thử các chuỗi có dòng VIOLATION; không ca nào thử đầu ra rỗng hay thiếu dòng `rules ran` để thấy đỏ. Hàm anh em `soDoiChung` (luat.mjs:126-129) có sẵn phép dương `chay` đúng cho việc này, nhưng `xetLuoiPr` lại bỏ nó.
  rationale: Cùng gốc với t1: lời hứa lưới chế độ PR của AC-5 chỉ đúng khi lưới đã chạy hết, mà phép đo âm tính không có đối chứng dương.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
