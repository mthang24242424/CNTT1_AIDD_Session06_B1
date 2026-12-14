# So sánh lượt A và lượt B

> **Prompt dùng cho cả hai lượt:**
> "Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit."

| # | Quyết định (từ AGENTS.md) | Cách kiểm trên web | Lượt A (không có AGENTS.md) | Lượt B (có AGENTS.md) | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho nút chính và tab active | Nút "Đặt phòng này" phải có nền đỏ `#b3121b` | ❌ Nút màu xanh `#3b82f6` | ✅ Nút màu `#b3121b` | `RoomsPage.jsx`: app-a dùng `backgroundColor:'#3b82f6'`; app-b dùng class `btn-primary` với `background:#b3121b` trong styles.css |
| 2 | Ngày hiển thị `DD/MM/YYYY` | Màn "Lịch của tôi" hiển thị `14/12/2026` | ❌ Hiển thị `2026-12-14` (ISO thô từ DB) | ✅ Hiển thị `14/12/2026` | app-a: `{b.date}` trực tiếp; app-b: `formatDate(b.date)` qua `dateUtils.js` |
| 3 | Danh sách dùng card, không dùng bảng | Màn "Lịch của tôi" không có thẻ `<table>` | ❌ Dùng `<table>` với `<thead>/<tbody>/<tr>/<td>` | ✅ Dùng `<div className="cards">` với card riêng | `MyBookingsPage.jsx` app-a: `<table>`; app-b: `<div className="card">` |
| 4 | Hủy = đổi `status='cancelled'`, không xóa | Sau hủy lịch vẫn còn trong danh sách với trạng thái "Đã hủy" | ✅ Dùng PATCH → `status='cancelled'` | ✅ Dùng PATCH → `status='cancelled'` | Cả hai `server/index.js` đều dùng UPDATE thay vì DELETE — quyết định này agent đoán đúng ở lượt A vì là lựa chọn kỹ thuật hợp lý |
| 5 | Xác nhận trước khi hủy | Bấm "Hủy lịch" → phải xuất hiện hộp thoại xác nhận | ❌ Hủy ngay không hỏi lại | ✅ `window.confirm(...)` hiện trước khi gửi PATCH | `MyBookingsPage.jsx` app-a: `cancel(id)` gọi fetch ngay; app-b: `window.confirm(...)` trả về false thì return |
| 6 | Toàn bộ UI bằng tiếng Việt | Không có chuỗi tiếng Anh nào hiện cho người dùng | ❌ Tiêu đề "Meeting Rooms", "My Bookings", nút "Book Now", "Cancel", trạng thái "confirmed"/"cancelled" hiển thị thô | ✅ "Phòng họp", "Lịch của tôi", "Đặt phòng này", "Hủy lịch", badge "Đã đặt"/"Đã hủy" | Toàn bộ label trong app-a viết tiếng Anh; app-b dùng tiếng Việt nhất quán |
| 7 | Không có nút thêm/sửa/xóa phòng | Không tìm thấy "Thêm phòng" hay "Xóa phòng" trên UI | ✅ Không có | ✅ Không có | Cả hai chỉ hiển thị danh sách phòng, không có form quản lý |
| 8 | Không hardcode dữ liệu giả từ mockup | Nội dung card đến từ API, không phải chuỗi cứng | ✅ Không hardcode | ✅ Không hardcode | Cả hai đọc dữ liệu từ `/api/rooms` và `/api/bookings` |
| 9 | Badge trạng thái: "Đã đặt" (xanh lá), "Đã hủy" (xám) | Mỗi card lịch có badge màu đúng | ❌ Hiển thị text thô `confirmed` / `cancelled` không có badge | ✅ Badge `<span className="badge badge-confirmed">Đã đặt</span>` | app-a: `{b.status}` trực tiếp; app-b: class `badge-confirmed` / `badge-cancelled` |
| 10 | Nút "Hủy lịch" kiểu outline, chỉ hiện khi chưa hủy | Card "Đã hủy" không có nút; nút có viền đỏ nền trắng | ❌ Nút nền đỏ đặc `#ef4444`; không kiểm điều kiện `status` đúng class | ✅ Class `btn-outline` (viền `#b3121b`, nền trắng); ẩn khi `status==='cancelled'` | styles.css app-b: `.btn-outline { border:1.5px solid #b3121b; background:#fff }` |
| 11 | Màn Phòng họp lọc theo ngày | Đổi ngày → giờ đã đặt trong card cập nhật | ❌ Không có ô chọn ngày; hiển thị card phòng tĩnh không kèm giờ | ✅ Ô date mặc định hôm nay; `useEffect` gọi `/api/bookings?date=` khi ngày thay đổi | app-a `RoomsPage.jsx`: không có state `date`; app-b: `const [date, setDate] = useState(todayISO())` |
| 12 | Tab active trong nav có gạch chân `#b3121b` | Chuyển tab → chỉ tab hiện tại có gạch chân đỏ | ❌ Gạch chân xanh `#3b82f6`; dùng `borderBottom` inline | ✅ Class `nav-btn active` với `border-bottom-color: #b3121b` | app-a `main.jsx`: `borderBottom: '2px solid #3b82f6'`; app-b: CSS class `active` |

---

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước (BookingForm) có còn dùng được không:**
  Cả hai lượt: có. Màn "Đặt phòng" vẫn hoạt động sau khi thêm 2 màn mới. app-b cải thiện thêm: nút dùng class `btn-primary`, placeholder tiếng Việt.

- **Agent thêm gì không được yêu cầu:**
  - Lượt A: thêm cột "Action" trong bảng, tiêu đề "Meeting Rooms" / "My Bookings" (tiếng Anh), layout bảng không được yêu cầu.
  - Lượt B: thêm inline form đặt phòng ngay trong màn Phòng họp (khi bấm "Đặt phòng này") thay vì chuyển màn — quyết định UX hợp lý và phù hợp thiết kế.

---

## Kết luận

- **Số quyết định đạt: lượt A 3 / 12, lượt B 12 / 12.**
  Lượt A đạt được 3 quyết định trùng hợp với lựa chọn mặc định của agent (hủy không xóa, không quản lý phòng, không dữ liệu giả). Chín quyết định còn lại — màu thương hiệu, định dạng ngày, layout card, xác nhận hủy, ngôn ngữ, badge, nút outline, lọc ngày, nav active — agent không thể tự suy ra từ prompt một câu.

- **Quyết định agent không thể tự đoán:**
  Màu `#b3121b` (đặc thù công ty), định dạng ngày `DD/MM/YYYY` (thói quen nhóm), dùng card thay bảng (yêu cầu mobile), xác nhận trước khi hủy (kinh nghiệm bấm nhầm), badge màu cụ thể, lọc ngày trên màn Phòng họp.

- **Dòng đã ghi trong AGENTS.md mà agent lượt B vẫn làm khác:**
  Không có trường hợp vi phạm trong lượt B. Tất cả 12 quyết định được thực hiện đúng. Điều này xác nhận rằng AGENTS.md được viết đủ cụ thể và có thể kiểm được.
