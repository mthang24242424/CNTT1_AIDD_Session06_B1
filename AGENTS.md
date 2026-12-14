# AGENTS.md — Quy ước dự án đặt phòng họp

Tài liệu này ghi lại các quyết định đã chốt qua trao đổi nhóm.
Mỗi quyết định có thể kiểm trực tiếp trên trình duyệt.
Thiết kế tham khảo: `docs/design/rooms.png`, `docs/design/my-bookings.png`.

---

## 1. Màu chủ đạo

Màu đỏ công ty là `#b3121b`.  
Áp dụng cho: logo/tiêu đề app, nút chính (nền đỏ, chữ trắng), tab đang chọn trong nav (gạch chân đỏ).  
**Kiểm:** mở app, nút "Đặt phòng này" và "Đặt phòng" phải có nền `#b3121b`.

## 2. Định dạng ngày hiển thị

Hiển thị ngày cho người dùng theo dạng `DD/MM/YYYY` (ví dụ `14/12/2026`).  
Dữ liệu gửi/nhận API giữ dạng `YYYY-MM-DD`.  
**Kiểm:** màn "Lịch của tôi" hiển thị `14/12/2026`, không phải `2026-12-14`.

## 3. Layout danh sách bằng thẻ card

Mọi danh sách (phòng, lịch đặt) trình bày bằng thẻ card, không dùng bảng `<table>`.  
**Kiểm:** màn "Phòng họp" và "Lịch của tôi" không có thẻ `<table>`, mỗi mục là một card riêng.

## 4. Hủy lịch: đổi trạng thái, không xóa

Khi hủy, ghi `status = 'cancelled'` vào DB, không DELETE dòng đó.  
**Kiểm:** sau khi hủy, lịch vẫn hiện trong "Lịch của tôi" với badge "Đã hủy".

## 5. Xác nhận trước khi hủy

Trước khi gửi yêu cầu hủy phải hiện hộp thoại xác nhận (`window.confirm` hoặc modal).  
**Kiểm:** bấm "Hủy lịch", phải xuất hiện câu hỏi xác nhận; bấm Hủy bỏ thì lịch không đổi.

## 6. Ngôn ngữ giao diện và thông báo

Toàn bộ nhãn, tiêu đề, thông báo lỗi/thành công dùng tiếng Việt.  
**Kiểm:** không có chuỗi tiếng Anh nào hiển thị cho người dùng (nút, placeholder, toast, alert).

## 7. App không cho thêm / sửa / xóa phòng

Không có nút, form, hay route nào để quản lý phòng họp.  
Màn "Phòng họp" chỉ hiển thị danh sách và cho đặt.  
**Kiểm:** không tìm thấy nút "Thêm phòng", "Sửa", "Xóa phòng" trên giao diện.

## 8. Không dùng dữ liệu giả từ mockup

Không hardcode tên người, ảnh đại diện, hay nội dung mẫu lấy từ ảnh thiết kế.  
Dữ liệu hiển thị phải đến từ API/DB.  
**Kiểm:** các thẻ card không chứa tên hay nội dung cứng ngoài dữ liệu DB.

## 9. Badge trạng thái lịch đặt

Lịch đang hoạt động hiển thị badge "Đã đặt" (nền xanh lá nhạt).  
Lịch đã hủy hiển thị badge "Đã hủy" (nền xám nhạt).  
**Kiểm:** màn "Lịch của tôi" — mỗi card có badge màu đúng theo trạng thái.

## 10. Nút hủy kiểu outline

Nút "Hủy lịch" dùng kiểu outline: viền đỏ `#b3121b`, nền trắng, chữ đỏ.  
Nút này chỉ hiện khi lịch chưa bị hủy.  
**Kiểm:** card "Đã hủy" không có nút "Hủy lịch".

## 11. Màn Phòng họp lọc theo ngày

Màn "Phòng họp" có ô chọn ngày; mặc định là hôm nay.  
Mỗi card phòng hiển thị giờ đã đặt trong ngày đó (hoặc "Còn trống cả ngày").  
**Kiểm:** đổi ngày, danh sách giờ đã đặt trong từng card cập nhật theo.

## 12. Nav active gạch chân đỏ

Tab đang xem trong nav có gạch chân màu `#b3121b`; các tab khác không có gạch chân.  
**Kiểm:** chuyển qua lại giữa 3 tab, chỉ tab hiện tại có gạch chân đỏ.
