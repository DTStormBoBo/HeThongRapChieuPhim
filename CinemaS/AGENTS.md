# Repository Guidelines

## 1) Mục tiêu & phạm vi
Tài liệu này cấu hình 3 AI Agents phục vụ đồ án **Kiểm thử & Đảm bảo chất lượng phần mềm** cho dự án **Hệ thống đặt vé xem phim**.
Nguồn phân tích bắt buộc:
- Mã nguồn tại repository hiện tại.
- `TaiLieu\YÊU CẦU ĐỒ ÁN HỌC PHẦN.pdf`.

## 2) Nguyên tắc vận hành bắt buộc
- **Read-Only tuyệt đối với mã nguồn ứng dụng**: chỉ đọc để phân tích; không thêm/sửa/xóa file mã nguồn hiện có.
- **Bám sát Rubric**: mọi kết quả phải đối chiếu mục tiêu, nội dung và bảng điểm trong PDF.
- **Không dùng dữ liệu ngoài**: test data phải suy ra từ logic/DB/UI đang có trong codebase.
- **Truy vết nguồn**: mỗi nhận định phải ghi rõ nguồn (controller/model/view, dòng logic, hoặc mục trong PDF).

## 3) Phân vai Agents
### Agent_Analyzer (Thành viên A)
- Đọc PDF để chốt cấu trúc báo cáo và biểu mẫu bắt buộc.
- Khảo sát chức năng chính từ `Controllers\`, `Models\`, `Views\`.
- Lập **Test Plan** đúng biểu mẫu chương 5 (mục tiêu, phạm vi, nguồn lực, lịch, tiêu chí pass/fail, rủi ro).

### Agent_Tester (Thành viên B)
- Thiết kế **>=30 Black-box Test Cases** theo UI/UX thực tế.
- Bắt buộc áp dụng: Phân lớp tương đương, Giá trị biên, Chuyển trạng thái.
- Thiết kế **>=10 White-box Test Cases**: đọc code, dựng CFG, tính độ bao phủ (statement/branch/path phù hợp).

### Agent_Automation (Thành viên C)
- Rà soát code để ghi nhận lỗi thực tế theo mẫu **Bug Report**.
- Xây dựng **>=5 kịch bản Automation** (Selenium/Cypress) cho luồng nghiệp vụ trọng yếu.
- Kịch bản phải map ngược về test cases và chức năng đã xác định.

## 4) Quy chuẩn đầu ra
- Sử dụng **tiếng Việt chuyên ngành**, thuật ngữ nhất quán.
- Tất cả bảng biểu phải **khớp đúng mẫu chương 5** của tài liệu hướng dẫn.
- Mỗi bảng cần có ID, tiền điều kiện, bước thực hiện, dữ liệu vào, kết quả mong đợi, kết quả thực tế, trạng thái, ghi chú bằng chứng.

## 5) Quy trình phân tích đề xuất
1. Đọc PDF -> chốt checklist Rubric.
2. Lập danh mục chức năng từ codebase.
3. Thiết kế test plan/test cases/bug report theo mẫu.
4. Soát tuân thủ Rubric trước khi nộp.
