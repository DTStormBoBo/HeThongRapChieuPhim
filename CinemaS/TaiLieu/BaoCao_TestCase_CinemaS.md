**BÁO CÁO KIỂM THỬ PHẦN MỀM**

**Hệ thống Rạp chiếu phim – CinemaS**

PaymentController – Chức năng Mã giảm giá & Thanh toán VNPay

# **CHƯƠNG 3 – THIẾT KẾ TEST CASE**

## **3.1. Test Scenario**

Bảng dưới đây liệt kê các kịch bản kiểm thử (Test Scenario) bao phủ toàn bộ các chức năng được kiểm thử trong dự án CinemaS.

| **Scenario ID** | **Module** | **Mô tả** | **Điều kiện tiên quyết** | **Các bước chính** | **Loại Test** |
| --- | --- | --- | --- | --- | --- |
| SC-01 | Đăng nhập | Kiểm tra toàn bộ luồng đăng nhập | Hệ thống đang chạy, DB có dữ liệu user | Nhập email + mật khẩu → Submit → Kiểm tra điều hướng | Black-box |
| SC-02 | Đặt ghế (BookSeats) | Kiểm tra đặt ghế với các tổ hợp dữ liệu biên | User đã đăng nhập, suất chiếu tồn tại | Chọn suất chiếu → Chọn ghế → Submit → Kiểm tra invoice | Black-box |
| SC-03 | Áp mã giảm giá | Kiểm tra logic áp dụng mã khuyến mãi theo bảng quyết định | Invoice pending tồn tại, user là chủ invoice | Nhập mã → Gọi ApplyPromotion → Kiểm tra kết quả | Black-box + White-box |
| SC-04 | Thanh toán VNPay | Kiểm tra chuyển trạng thái invoice qua VNPay | Invoice pending, URL VNPay hợp lệ | Gọi Create → Nhận URL → Callback → Kiểm tra trạng thái | Black-box |
| SC-05 | ValidatePromotion | Kiểm tra hàm validate promo theo luồng điều khiển | Promo object tồn tại | Gọi ValidatePromotion với các tổ hợp status/date/discount | White-box |
| SC-06 | NormalizeDiscountPercent | Kiểm tra chuẩn hóa % giảm giá theo luồng dữ liệu | Không cần | Truyền raw value → Kiểm tra percent output và ok flag | White-box |

## **3.2. Black-box Test Case**

Áp dụng 04 kỹ thuật: Phân lớp tương đương (BB-EP), Phân tích giá trị biên (BB-BVA), Bảng quyết định (BB-DT), Chuyển trạng thái (BB-ST) trên 04 chức năng tương ứng.

| **TC ID** | **Module** | **Kỹ thuật** | **Các bước** | **Dữ liệu vào** | **KQ mong đợi** | **KQ thực tế** | **Trạng thái** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BB-EP-01 | Đăng nhập | Phân lớp TĐ | 1. Nhập email hợp lệ 2. Nhập đúng mật khẩu 3. Submit | Email: user@test.com Pwd: Abc@1234 | Đăng nhập thành công, điều hướng Home/Admin theo role | Đúng như mong đợi | Pass |
| BB-EP-02 | Đăng nhập | Phân lớp TĐ | 1. Nhập email không tồn tại 2. Submit | Email: notexist@x.com Pwd: bất kỳ | Báo lỗi: 'Không tìm thấy tài khoản.' | Đúng như mong đợi | Pass |
| BB-EP-03 | Đăng nhập | Phân lớp TĐ | 1. Nhập email đúng 2. Nhập sai mật khẩu 3. Submit | Email: user@test.com Pwd: SaiMK123 | Báo lỗi: 'Sai mật khẩu.' | Đúng như mong đợi | Pass |
| BB-EP-04 | Đăng nhập | Phân lớp TĐ | 1. Để trống email 2. Submit | Email: (rỗng) Pwd: bất kỳ | Hiển thị lỗi bắt buộc nhập email | Đúng như mong đợi | Pass |
| BB-EP-05 | Đăng nhập | Phân lớp TĐ | 1. Để trống mật khẩu 2. Submit | Email: user@test.com Pwd: (rỗng) | Hiển thị lỗi bắt buộc nhập mật khẩu | Đúng như mong đợi | Pass |
| BB-EP-06 | Đăng nhập | Phân lớp TĐ | 1. Nhập email sai định dạng 2. Submit | Email: usertest Pwd: bất kỳ | Hiển thị lỗi định dạng email | Đúng như mong đợi | Pass |
| BB-BVA-01 | Đặt vé | Giá trị biên | 1. Chọn suất chiếu hợp lệ 2. Chọn 1 ghế trống 3. Tiến hành đặt vé | showTimeId=ST_VALID, seatIds=[Seat_1], snacks=[] | Hệ thống cho phép chọn và đặt vé bình thường | Đúng như mong đợi | Pass |
| BB-BVA-02 | Đặt vé | Giá trị biên | 1. Chọn suất chiếu hợp lệ 2. Chọn toàn bộ ghế trống n=A 3. Tiến hành đặt vé | seatIds=[Seat_1..Seat_A] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi | Pass |
| BB-BVA-03 | Đặt vé | Giá trị biên | 1. Chọn suất chiếu hợp lệ 2. Chọn 2 ghế trống 3. Tiến hành đặt vé | seatIds=[Seat_1, Seat_2] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi | Pass |
| BB-BVA-04 | Đặt vé | Giá trị biên | 1. Chọn suất chiếu hợp lệ 2. Chọn số ghế trống n=A-1 3. Tiến hành đặt vé | seatIds=[Seat_1..Seat_(A-1)] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi | Pass |
| BB-BVA-05 | Đặt vé | Giá trị biên | 1. Chọn suất chiếu hợp lệ 2. Không chọn ghế n=0 3. Thử đặt vé | seatIds=[] | Hệ thống không cho phép đặt vé | Đúng như mong đợi | Pass |
| BB-BVA-06 | Đặt vé | Giá trị biên | 1. Chọn suất chiếu hợp lệ 2. Thử chọn số ghế lớn hơn tổng ghế trống n=A+1 | seatIds=[Seat_1..Seat_(A+1)] | Hệ thống không cho phép chọn | Đúng như mong đợi | Pass |
| BB-BVA-07 | Đặt vé | Giá trị biên | 1. Chọn ghế hợp lệ 2. Chọn snack với số lượng sl=1 3. Tiến hành đặt vé | seatIds=[Seat_1], snacks=[{snackId:SNK01, quantity:1}] | Hệ thống cho phép đặt vé | Đúng như mong đợi | Pass |
| BB-BVA-08 | Đặt vé | Giá trị biên | 1. Chọn ghế hợp lệ 2. Chọn snack với số lượng sl=10 3. Tiến hành đặt vé | snacks=[{snackId:SNK01, quantity:10}] | Hệ thống cho phép đặt vé | Đúng như mong đợi | Pass |
| BB-BVA-09 | Đặt vé | Giá trị biên | 1. Chọn ghế hợp lệ 2. Chọn snack với số lượng sl=2 3. Tiến hành đặt vé | snacks=[{snackId:SNK01, quantity:2}] | Hệ thống cho phép đặt vé | Đúng như mong đợi | Pass |
| BB-BVA-10 | Đặt vé | Giá trị biên | 1. Chọn ghế hợp lệ 2. Chọn snack với số lượng sl=9 3. Tiến hành đặt vé | snacks=[{snackId:SNK01, quantity:9}] | Hệ thống cho phép đặt vé | Đúng như mong đợi | Pass |
| BB-BVA-11 | Đặt vé | Giá trị biên | 1. Chọn ghế hợp lệ 2. Chọn snack với số lượng sl=0 3. Tiến hành đặt vé | snacks=[{snackId:SNK01, quantity:0}] | Hệ thống cho phép đặt vé | Đúng như mong đợi | Pass |
| BB-BVA-12 | Đặt vé | Giá trị biên | 1. Chọn ghế hợp lệ 2. Chọn snack với số lượng sl=11 3. Tiến hành đặt vé | snacks=[{snackId:SNK01, quantity:11}] | Hệ thống báo lỗi | Đúng như mong đợi | Pass |
| BB-DT-01 | Áp mã giảm giá | Bảng quyết định | 1. Gọi ApplyPromotion 2. InvoiceId không tồn tại | InvoiceId: INVALID Code: SALE10 | success=false, 'Không tìm thấy hóa đơn.' | Đúng như mong đợi | Pass |
| BB-DT-02 | Áp mã giảm giá | Bảng quyết định | 1. Gọi ApplyPromotion 2. Invoice đã paid | InvoiceId: INV001 (Status=1) Code: SALE10 | success=false, 'Hóa đơn đã thanh toán.' | Đúng như mong đợi | Pass |
| BB-DT-03 | Áp mã giảm giá | Bảng quyết định | 1. Gọi ApplyPromotion 2. User không phải chủ invoice | InvoiceId: INV002 User: khác chủ | success=false, 'Không có quyền...' | Đúng như mong đợi | Pass |
| BB-DT-04 | Áp mã giảm giá | Bảng quyết định | 1. Gọi ApplyPromotion 2. Mã promo không tồn tại | InvoiceId: INV003 Code: NOTEXIST | success=false, 'Mã khuyến mãi không tồn tại.' | Đúng như mong đợi | Pass |
| BB-DT-05 | Áp mã giảm giá | Bảng quyết định | 1. Gọi ApplyPromotion 2. Promo hết hạn | InvoiceId: INV003 Code: EXPIRED | success=false, 'Mã khuyến mãi đã hết hạn.' | Đúng như mong đợi | Pass |
| BB-DT-06 | Áp mã giảm giá | Bảng quyết định | 1. Gọi ApplyPromotion 2. Invoice pending + promo hợp lệ | InvoiceId: INV003 Code: SALE20 | success=true, cập nhật PromotionId và payableAmount | Đúng như mong đợi | Pass |
| BB-ST-01 | Thanh toán VNPay | Chuyển trạng thái | 1. Gọi /Payment/Create 2. Invoice hợp lệ | InvoiceId: INV004 (S0 - Pending) | success=true, có paymentUrl (S0→S1) | Đúng như mong đợi | Pass |
| BB-ST-02 | Thanh toán VNPay | Chuyển trạng thái | 1. VNPay callback 2. Signature OK, resp=00, txn=00 | vnp\_ResponseCode: 00 vnp\_TransactionStatus: 00 | Invoice.Status=1, lưu PaymentTransaction success (S1→S2) | Đúng như mong đợi | Pass |
| BB-ST-03 | Thanh toán VNPay | Chuyển trạng thái | 1. VNPay callback 2. Sai chữ ký | vnp\_SecureHash: INVALID | PaymentTransaction fail, không set paid (S1→S3) | Đúng như mong đợi | Pass |
| BB-ST-04 | Thanh toán VNPay | Chuyển trạng thái | 1. VNPay callback 2. resp/txn khác 00 | vnp\_ResponseCode: 07 vnp\_TransactionStatus: 02 | PaymentTransaction fail, thông báo thất bại (S1→S3) | Đúng như mong đợi | Pass |
| BB-ST-05 | Thanh toán VNPay | Chuyển trạng thái | 1. Invoice đã paid 2. Thử áp promo | InvoiceId: INV004 (Status=1) Code: SALE20 | Bị từ chối: 'Hóa đơn đã thanh toán.' (S2 giữ nguyên) | Đúng như mong đợi | Pass |

## **3.3. White-box Test Case**

Áp dụng kiểm thử hộp trắng trên 04 đoạn chương trình: ApplyPromotion, ValidatePromotion, NormalizeDiscountPercent, và các vòng lặp trong ReturnVnPay. Phủ đủ C0, C1, C2, C3.

| **TC ID** | **Hàm / Đoạn code** | **Dữ liệu vào** | **KQ mong đợi** | **KQ thực tế** | **Trạng thái** | **Đường phủ** | **Coverage** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WB-AP-01 | ApplyPromotion | req = null | success=false, 'Thiếu mã hóa đơn...' | Đúng | Pass | P1: N1→N2(T)→N14 | C0,C1,C2,C3 |
| WB-AP-02 | ApplyPromotion | InvoiceId không tồn tại | success=false, 'Không tìm thấy hóa đơn.' | Đúng | Pass | P2: N1→N2(F)→N3→N4(T)→N14 | C0,C1,C2,C3 |
| WB-AP-03 | ApplyPromotion | Invoice Status=1 | success=false, 'Hóa đơn đã thanh toán.' | Đúng | Pass | P3: ...→N5(T)→N14 | C0,C1,C2,C3 |
| WB-AP-04 | ApplyPromotion | User không phải chủ invoice | success=false, 'Không có quyền...' | Đúng | Pass | P4+P5: ...→N6(F)→N7(T)→N14 | C0,C1,C2,C3 |
| WB-AP-05 | ApplyPromotion | Admin, code không tồn tại | success=false, 'Mã KM không tồn tại.' | Đúng | Pass | P6: ...→N6(T)→N8→N9(T)→N14 | C0,C1,C2,C3 |
| WB-AP-06 | ApplyPromotion | Promo hết hạn | success=false, message ValidatePromotion | Đúng | Pass | P7: ...→N10(T)→N14 | C0,C1,C2,C3 |
| WB-AP-07 | ApplyPromotion | baseTotal không tính được | success=false, lỗi tổng gốc | Đúng | Pass | P8: ...→N11(T)→N14 | C0,C1,C2,C3 |
| WB-AP-08 | ApplyPromotion | Invoice pending + promo hợp lệ (20%) | success=true, discount đúng, payable đúng | Đúng | Pass | P9: ...→N11(F)→N12→N13 | C0,C1,C2,C3 |
| WB-CF-VP-01 | ValidatePromotion | Status=false | Fail: 'Mã đang tắt' | Đúng | Pass | V1→V2(T)→V\_Exit | C0,C1,C2,C3 |
| WB-CF-VP-02 | ValidatePromotion | Status=true, StartDay=now+1 | Fail: 'Chưa bắt đầu' | Đúng | Pass | V1→V2(F)→V3(T)→V\_Exit | C0,C1,C2,C3 |
| WB-CF-VP-03 | ValidatePromotion | StartDay ok, EndDay=now-1 | Fail: 'Đã hết hạn' | Đúng | Pass | ...→V4(T)→V\_Exit | C0,C1,C2,C3 |
| WB-CF-VP-04 | ValidatePromotion | Discount=null | Fail: 'Thiếu giá trị giảm' | Đúng | Pass | ...→V5(T)→V\_Exit | C0,C1,C2,C3 |
| WB-CF-VP-05 | ValidatePromotion | Discount=101 | Fail: 'Giá trị không hợp lệ' | Đúng | Pass | ...→V6(T)→V\_Exit | C0,C1,C2,C3 |
| WB-CF-VP-06 | ValidatePromotion | Tất cả hợp lệ, Discount=30 | Success=true | Đúng | Pass | V1→V2(F)→...→V6(F)→V\_OK | C0,C1,C2,C3 |
| WB-DF-ND-01 | NormalizeDiscount | raw=0.2 | (true, 20.0) | Đúng | Pass | raw→p-use(T)→percent | C0,C1,C2 |
| WB-DF-ND-02 | NormalizeDiscount | raw=20 | (true, 20.0) | Đúng | Pass | raw→p-use(F)→percent | C0,C1,C2 |
| WB-DF-ND-03 | NormalizeDiscount | raw=0 | (false, 0) | Đúng | Pass | percent≤0→ok=False | C0,C1,C2 |
| WB-DF-ND-04 | NormalizeDiscount | raw=101 | (false, 0) | Đúng | Pass | percent>100→ok=False | C0,C1,C2 |
| WB-DF-ND-05 | NormalizeDiscount | raw=50 | (true, 50.0) | Đúng | Pass | ok=True | C0,C1,C2 |
| WB-LP-01 | Loop: NextDbSnackIdSafe | nextDb chưa tồn tại | Trả DBS{n} ngay lần đầu | Đúng | Pass | Lặp 1 lần | C0,C1 |
| WB-LP-02 | Loop: NextDbSnackIdSafe | nextDb+1 đã tồn tại | Trả DBS{n+2} | Đúng | Pass | Lặp 2 lần | C0,C1 |
| WB-LP-05 | Loop: foreach Snacks | Snacks=[] | snackSum=0, không ghi DB | Đúng | Pass | 0 lần lặp | C0,C1 |
| WB-LP-06 | Loop: foreach Snacks | 1 snack hợp lệ, qty=2 | 1 bản ghi, snackSum đúng | Đúng | Pass | 1 lần lặp | C0,C1 |
| WB-LP-10 | Loop: foreach Snacks | qty=0 (biên Math.Max) | qty ép=1, lineTotal=Unit×1 | Đúng | Pass | Biên qty | C0,C1,C2 |

## **3.4. Bảng Độ Bao Phủ – ApplyPromotion (V(G) = 9)**

Bảng ánh xạ test case theo 4 cấp độ bao phủ: Statement (C0), Branch (C1), Condition (C2), Path (C3).

| **Test Case** | **Đường đi qua** | **Statement (C0)** | **Branch (C1)** | **Condition (C2)** | **Path (C3)** | **Kết quả** |
| --- | --- | --- | --- | --- | --- | --- |
| WB-AP-01 | N1→N2(T)→N14 | N1,N2,N14 | N2-True | N2=True | P1 | Pass |
| WB-AP-02 | N1→N2(F)→N3→N4(T)→N14 | N3,N4 | N2-F, N4-T | N4=True | P2 | Pass |
| WB-AP-03 | ...→N5(T)→N14 | N5 | N4-F, N5-T | N5=True | P3 | Pass |
| WB-AP-04 | ...→N6(F)→N7(T)→N14 | N6,N7 | N5-F,N6-F,N7-T | N6=F, N7=T | P4+P5 | Pass |
| WB-AP-05 | ...→N6(T)→N8→N9(T)→N14 | N8,N9 | N6-T, N9-T | N6=T, N9=T | P6 | Pass |
| WB-AP-06 | ...→N9(F)→N10(T)→N14 | N10 | N9-F, N10-T | N10=True | P7 | Pass |
| WB-AP-07 | ...→N10(F)→N11(T)→N14 | N11 | N10-F, N11-T | N11=True | P8 | Pass |
| WB-AP-08 | ...→N11(F)→N12→N13 | N12,N13 | N11-False | N11=False | P9 | Pass |

| **Cấp độ bao phủ** | **Cần phủ** | **Đã phủ** | **Tỉ lệ** |
| --- | --- | --- | --- |
| Statement Coverage (C0) | 14 node | 14 node | 100% |
| Branch Coverage (C1) | 16 cạnh | 16 cạnh | 100% |
| Condition Coverage (C2) | 16 giá trị | 16 giá trị | 100% |
| Path Coverage (C3) | 9 đường (V(G)=9) | 9 đường | 100% |

# **CHƯƠNG 5 – MẪU TEST CASE & BUG REPORT**

## **5.2. Mẫu Test Case**

Dưới đây là mẫu test case chi tiết theo định dạng chuẩn, tổng hợp từ cả Black-box và White-box testing.

| **Test Case ID** | **Chức năng** | **Mô tả** | **Dữ liệu vào** | **KQ mong đợi** | **KQ thực tế** | **Trạng thái** |
| --- | --- | --- | --- | --- | --- | --- |
| BB-EP-01 | Đăng nhập | Đăng nhập với email và mật khẩu hợp lệ | Email: user@test.com Pwd: Abc@1234 | Đăng nhập thành công, điều hướng về trang Home hoặc Admin theo role | Đăng nhập thành công | Pass |
| BB-EP-03 | Đăng nhập | Đăng nhập với mật khẩu sai | Email: user@test.com Pwd: SaiMK123 | Báo lỗi: 'Sai mật khẩu.' | Hiển thị lỗi đúng | Pass |
| BB-DT-06 | Áp mã giảm giá | Áp promo hợp lệ vào invoice pending | InvoiceId: INV003 Code: SALE20 (20%) | success=true, PromotionId cập nhật, payableAmount giảm 20% | Đúng như mong đợi | Pass |
| BB-ST-02 | Thanh toán VNPay | VNPay callback thành công | vnp\_ResponseCode=00 vnp\_TransactionStatus=00 Signature hợp lệ | Invoice.Status=1, lưu PaymentTransaction success | Đúng như mong đợi | Pass |
| WB-AP-08 | ApplyPromotion | Đường thành công P9 - áp promo discount=20% | Invoice pending + promo hợp lệ Discount=0.2 | success=true, discountAmount=20% tổng gốc, payable đúng, DB cập nhật | Đúng như mong đợi | Pass |
| WB-LP-10 | Loop foreach Snacks | Biên qty=0 ép về 1 | SnackId hợp lệ, Quantity=0 | qty=1 (Math.Max), lineTotal=Unit×1 | Đúng như mong đợi | Pass |

## **5.3. Mẫu Bug Report**

Danh sách các lỗi/vấn đề phát hiện trong quá trình thiết kế và đánh giá test case.

| **Bug ID** | **Mô tả lỗi** | **Bước tái hiện** | **KQ mong đợi** | **KQ thực tế** | **Mức độ** | **Trạng thái** |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | P4 và P5 gộp chung 1 test case dù là 2 đường độc lập | 1. Chạy WB-AP-04 2. Quan sát chỉ 1 TC phủ 2 đường P4+P5 | Mỗi đường có 1 TC riêng biệt | P4 và P5 gộp chung WB-AP-04 | Low | Open |
| BUG-002 | CFG chỉ mô tả dạng text, không có hình vẽ đồ thị | 1. Xem mục 2.2.5.2 2. Tìm hình vẽ CFG | Có hình vẽ đồ thị node/edge rõ ràng | Chỉ có mô tả ASCII text | Medium | Open |
| BUG-003 | Bảng ánh xạ test case thiếu cột Path Coverage (C3) | 1. Xem bảng mục 2.2.5.3 2. Đếm số cột | Có 5 cột: TC ID, Đường đi, C0, C1, C2, C3 | Chỉ có 4 cột, thiếu cột C3 | Low | Fixed |
| BUG-004 | Black-box: mỗi kỹ thuật chỉ áp dụng 1 chức năng riêng, không phối hợp | 1. Xem mục 2.1 2. Kiểm tra chức năng áp dụng nhiều kỹ thuật | Ít nhất 1 chức năng áp dụng ≥2 kỹ thuật | Mỗi kỹ thuật - 1 chức năng độc lập | Medium | Open |
| BUG-005 | NormalizeDiscountPercent thiếu CFG và bảng bao phủ riêng | 1. Xem mục phân tích NormalizeDiscountPercent 2. Tìm CFG | Có CFG + bảng C0/C1/C2/C3 riêng | Chỉ có bảng Data Flow test case | Low | Open |

*— Hết báo cáo —*
