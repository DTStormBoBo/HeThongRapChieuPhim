## 4.1. GIỚI THIỆU HỆ THỐNG

Hệ thống đặt vé xem phim là website hỗ trợ người dùng tra cứu phim, xem lịch chiếu theo rạp/suất, chọn ghế theo sơ đồ phòng chiếu, mua thêm bắp nước và thanh toán trực tuyến để nhận vé điện tử. Từ mã nguồn thực tế, hệ thống được phát triển theo kiến trúc ASP.NET Core MVC (.NET 9), giao diện Razor Views, quản lý dữ liệu bằng Entity Framework Core kết nối SQL Server, xác thực/phân quyền bằng ASP.NET Identity (vai trò Admin/User), và duy trì trạng thái qua Session. Hệ thống tích hợp cổng thanh toán VNPay (môi trường sandbox), gửi email qua Gmail SMTP (MailKit), đồng thời hỗ trợ tạo/đính kèm thông tin vé QR phục vụ đối soát tại rạp. Bên cạnh luồng đặt vé cho khách hàng, hệ thống còn cung cấp khối quản trị nghiệp vụ (phim, suất chiếu, ghế, combo, khuyến mãi, người dùng) và báo cáo doanh thu có xuất Excel. Giá trị cốt lõi mang lại là số hóa quy trình mua vé, giảm thời gian chờ tại quầy, tăng khả năng quản lý vận hành rạp theo dữ liệu thời gian thực và nâng cao trải nghiệm người xem.

### Đối tượng sử dụng
- **Khách vãng lai (Anonymous):** xem trang chủ, danh sách phim đang chiếu/sắp chiếu, xem thông tin phim.
- **Khách hàng thành viên (User):** đăng nhập, chọn suất chiếu, chọn ghế, áp mã khuyến mãi, thanh toán VNPay, xem lịch sử giao dịch/vé.
- **Quản trị viên hệ thống (Admin):** quản trị danh mục và vận hành (phim, rạp, phòng, ghế, suất chiếu, snack, khuyến mãi, người dùng), theo dõi báo cáo.

### Các chức năng chính
- Quản lý phim và nội dung hiển thị trang chủ (banner, trailer, trạng thái phim).
- Quản lý rạp/phòng chiếu/sơ đồ ghế và loại ghế.
- Quản lý suất chiếu và giá theo suất.
- Đặt vé: chọn suất chiếu, chọn ghế theo trạng thái thời gian thực.
- Đặt thêm đồ ăn/thức uống theo hóa đơn.
- Áp dụng/xóa mã khuyến mãi.
- Thanh toán trực tuyến qua VNPay, ghi nhận giao dịch thanh toán.
- Tra cứu lịch sử vé/giao dịch, xuất báo cáo doanh thu (dashboard + Excel).

### Phạm vi kiểm thử trong đồ án
- **Kiểm thử chức năng người dùng:** luồng xem phim -> chọn suất -> chọn ghế -> đặt vé -> thanh toán -> nhận kết quả.
- **Kiểm thử giao diện trên trình duyệt:** tính đúng đắn UI/UX các trang Home, Booking, Payment, History.
- **Kiểm thử luồng thanh toán và đặt vé:** tính toàn vẹn hóa đơn, trạng thái ghế, trạng thái vé, giao dịch VNPay và xử lý khuyến mãi.
- **Kiểm thử chức năng quản trị trọng yếu:** quản lý phim/suất chiếu/ghế, báo cáo thống kê doanh thu.
