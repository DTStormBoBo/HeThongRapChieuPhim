|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| ID | Chức năng | Mô tả | Dữ liệu vào | KQ mong đợi | KQ thực tế | Trạng thái |
| BB-BVA- 01 | Đặt vé | Chọn số ghế trống hợp lệ n = 1 | showTimeId=ST\_VALID, seatIds=[Seat\_1], snacks=[] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi |  |
| BB-BVA- 02 | Đặt vé | Chọn số ghế trống n =A | seatIds=[Seat\_1..Seat\_A] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi |  |
| BB-BVA- 03 | Đặt vé | Chọn số ghế trống hợp lệ n = 2 | seatIds=[Seat\_1, Seat\_2] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi |  |
| BB-BVA- 04 | Đặt vé | Chọn số ghế trống hợp lệ n = A-2 | seatIds=[Seat\_1..Seat\_(A-1)] | Hệ thống cho phép chọn bình thường | Đúng như mong đợi |  |
| BB-BVA- 05 | Đặt vé | Không chọn ghế n =0 | seatIds=[] | Không thể đặt vé | Đúng như mong đợi |  |
| BB-BVA- 06 | Đặt vé | Chọn số ghế lớn hơn tổng ghế trống | seatIds=[Seat\_1..Seat\_(A+1)] | Hệ thống không cho phép chọn | Đúng như mong đợi |  |
| BB-BVA- 07 | Đặt vé | Chọn số lượng snack hợp lệ sl =1 | seatIds=[Seat\_1], snacks=[{snackId:SNK01, quantity:1}] | Hệ thống cho phép đặt vé | Đúng như mong đợi |  |
| BB-BVA- 08 | Đặt vé | Chọn số lượng snack hợp lệ sl =10 | snacks=[{snackId:SNK01, quantity:10}] | Hệ thống cho phép đặt vé | Đúng như mong đợi |  |
| BB-BVA- 09 | Đặt vé | Chọn số lượng snack hợp lệ sl = 2 | snacks=[{snackId:SNK01, quantity:2}] | Hệ thống cho phép đặt vé | Đúng như mong đợi |  |
| BB-BVA- 10 | Đặt vé | Chọn số lượng snack hợp lệ sl = 9 | snacks=[{snackId:SNK01, quantity:9}] | Hệ thống cho phép đặt vé | Đúng như mong đợi |  |
| BB-BVA- 11 | Đặt vé | Chọn số lượng snack hợp lệ sl = 0 | snacks=[{snackId:SNK01, quantity:0}] | Hệ thống cho phép đặt vé | Đúng như mong đợi |  |
| BB-BVA- 12 | Đặt vé | Chọn số lượng snack hợp lệ sl = 11 | snacks=[{snackId:SNK01, quantity:11}] | Hệ thống báo lỗi | Đúng như mong đợi |  |