# CHƯƠNG 5: KIỂM THỬ TỰ ĐỘNG

## 5.1. Mục tiêu

Nhóm triển khai kiểm thử tự động để:

- giảm thời gian test lặp lại,
- khi chạy lại nhiều lần thì kết quả vẫn ổn định (không bị lúc pass lúc fail ngẫu nhiên),
- có báo cáo kết quả rõ ràng sau mỗi lần chạy.

---

## 5.2. Công cụ đã sử dụng

- **Cypress**: test giao diện và bộ test biên BVA mở rộng.
- **Selenium**: test luồng đăng nhập cơ bản.
- **Playwright**: test luồng thanh toán VNPay.
- **Katalon Studio**: test áp mã giảm giá theo từng trường hợp.

---

## 5.3. Kết quả thực thi

### a) Cypress

- BB-EP-04, BB-EP-05, BB-EP-06
- BB-BVA-01 đến BB-BVA-12 (UI)
- Kết quả gần nhất: **15/15 Pass**

**Ảnh 5.1 - Mã nguồn test chính Cypress (chèn ảnh thật tại đây)**  
`[Dán ảnh code Cypress vào đây]`

**Ảnh 5.2 - Kết quả chạy Cypress (chèn ảnh thật tại đây)**  
`[Dán ảnh kết quả Cypress vào đây]`

### b) Selenium

- BB-EP-01, BB-EP-02, BB-EP-03
- Kết quả gần nhất: **3/3 Pass**

**Ảnh 5.3 - Mã nguồn test chính Selenium (chèn ảnh thật tại đây)**  
`[Dán ảnh code Selenium vào đây]`

**Ảnh 5.4 - Kết quả chạy Selenium (chèn ảnh thật tại đây)**  
`[Dán ảnh kết quả Selenium vào đây]`

### c) Playwright

- BB-ST-01 đến BB-ST-05
- Kết quả gần nhất: **5/5 Pass**

**Ảnh 5.5 - Mã nguồn test chính Playwright (chèn ảnh thật tại đây)**  
`[Dán ảnh code Playwright vào đây]`

**Ảnh 5.6 - Kết quả chạy Playwright (chèn ảnh thật tại đây)**  
`[Dán ảnh kết quả Playwright vào đây]`

### d) Katalon Studio

- BB-DT-01 đến BB-DT-06
- Kết quả gần nhất: **6/6 Pass**

**Ảnh 5.7 - Mã nguồn test chính Katalon (chèn ảnh thật tại đây)**  
`[Dán ảnh code Katalon vào đây]`

**Ảnh 5.8 - Kết quả chạy Katalon (chèn ảnh thật tại đây)**  
`[Dán ảnh kết quả Katalon vào đây]`

---

## 5.4. Bảng tổng hợp kết quả (chèn trực tiếp)

Phần này đã được cập nhật trực tiếp từ file:
`E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\report.csv`

| Test Case ID | Chức năng | KQ mong đợi | KQ thực tế | Trạng thái |
| --- | --- | --- | --- | --- |
| BB-EP-01 | Đăng nhập | Đăng nhập thành công | Đăng nhập thành công và điều hướng tới trang Admin | Pass |
| BB-EP-02 | Đăng nhập | Báo lỗi khi email không tồn tại | Hiển thị đúng thông báo không tìm thấy tài khoản | Pass |
| BB-EP-03 | Đăng nhập | Báo lỗi khi sai mật khẩu | Hiển thị đúng thông báo sai mật khẩu | Pass |
| BB-EP-04 | Đăng nhập | Hiển thị lỗi khi để trống email | Đúng như mong đợi | Pass |
| BB-EP-05 | Đăng nhập | Hiển thị lỗi khi để trống mật khẩu | Đúng như mong đợi | Pass |
| BB-EP-06 | Đăng nhập | Hiển thị lỗi khi email sai định dạng | Đúng như mong đợi | Pass |
| BB-BVA-01 | Đặt vé | Chọn 1 ghế trống hợp lệ | Chọn 1 ghế thành công và bật nút đặt vé | Pass |
| BB-BVA-02 | Đặt vé | Chọn n = A ghế trống | Chọn toàn bộ ghế trống khả dụng thành công | Pass |
| BB-BVA-03 | Đặt vé | Chọn 2 ghế trống hợp lệ | Chọn đúng 2 ghế trống thành công | Pass |
| BB-BVA-04 | Đặt vé | Chọn n = A-1 ghế trống | Chọn A-1 ghế trống thành công | Pass |
| BB-BVA-05 | Đặt vé | n = 0 thì không thể đặt vé | Nút đặt vé bị vô hiệu hóa khi chưa chọn ghế | Pass |
| BB-BVA-06 | Đặt vé | Không cho chọn n = A+1 | Không thể chọn vượt quá ghế khả dụng | Pass |
| BB-BVA-07 | Đặt vé | Snack quantity = 1 hợp lệ | Chọn snack số lượng 1 thành công | Pass |
| BB-BVA-08 | Đặt vé | Snack quantity = 10 hợp lệ | Chọn snack số lượng 10 thành công | Pass |
| BB-BVA-09 | Đặt vé | Snack quantity = 2 hợp lệ | Chọn snack số lượng 2 thành công | Pass |
| BB-BVA-10 | Đặt vé | Snack quantity = 9 hợp lệ | Chọn snack số lượng 9 thành công | Pass |
| BB-BVA-11 | Đặt vé | Snack quantity = 0 | Hệ thống xử lý đúng khi giảm về 0 và bỏ chọn snack | Pass |
| BB-BVA-12 | Đặt vé | Snack quantity = 11 thì báo lỗi | Hiển thị thông báo lỗi giới hạn số lượng snack | Pass |
| BB-DT-01 | Áp mã giảm giá | Từ chối khi InvoiceId không tồn tại | Trả về success=false, không tìm thấy hóa đơn | Pass |
| BB-DT-02 | Áp mã giảm giá | Từ chối hóa đơn đã thanh toán | Trả về success=false, hóa đơn đã thanh toán | Pass |
| BB-DT-03 | Áp mã giảm giá | Từ chối khi không phải chủ hóa đơn | Trả về success=false, không có quyền áp dụng mã | Pass |
| BB-DT-04 | Áp mã giảm giá | Từ chối mã khuyến mãi không tồn tại | Trả về success=false, mã khuyến mãi không tồn tại | Pass |
| BB-DT-05 | Áp mã giảm giá | Từ chối mã khuyến mãi hết hạn | Trả về success=false, mã khuyến mãi đã hết hạn | Pass |
| BB-DT-06 | Áp mã giảm giá | Áp mã hợp lệ thành công | Trả về success=true và cập nhật số tiền phải trả | Pass |
| BB-ST-01 | Thanh toán VNPay | Tạo payment URL thành công | Hệ thống tạo liên kết thanh toán thành công | Pass |
| BB-ST-02 | Thanh toán VNPay | Callback thành công cập nhật đã thanh toán | Hóa đơn chuyển sang trạng thái đã thanh toán | Pass |
| BB-ST-03 | Thanh toán VNPay | Callback sai chữ ký không cập nhật thanh toán | Hệ thống từ chối callback sai chữ ký | Pass |
| BB-ST-04 | Thanh toán VNPay | Callback thất bại không cập nhật thanh toán | Hệ thống ghi nhận callback thất bại | Pass |
| BB-ST-05 | Thanh toán VNPay | Từ chối áp mã cho hóa đơn đã thanh toán | Hệ thống từ chối áp mã khuyến mãi | Pass |

---

## 5.5. Kết luận ngắn gọn

Bộ kiểm thử tự động đã bao phủ các chức năng chính:

- Đăng nhập
- Đặt vé theo giá trị biên
- Áp mã giảm giá
- Thanh toán VNPay

Kết quả hiện tại cho thấy các kịch bản chính đang chạy ổn định và có thể dùng lại cho các lần kiểm tra sau.
