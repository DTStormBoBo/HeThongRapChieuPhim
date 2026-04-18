# AutomationTests

Thư mục này chứa bộ kiểm thử tự động cho CinemaS với 4 công cụ:
- Cypress
- Selenium
- Playwright
- Katalon Studio

---

## 1) Chuẩn bị chung trước khi chạy test

1. Mở project CinemaS và chạy ứng dụng web bằng profile HTTPS.

```powershell
cd E:\AllProject\KTPM\CinemaS\CinemaS
dotnet run --launch-profile https
```

2. Xác nhận app đang chạy tại `https://localhost:7224` (hoặc URL HTTPS bạn đang dùng).

> Nếu bạn chạy URL khác, cập nhật biến cấu hình tương ứng cho từng tool.

---

## 2) Cypress

### Đường dẫn
- Thư mục tool: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\cypress`
- Config chính: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\cypress\cypress.config.js`
- Data:
  - `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\cypress\fixtures\blackbox.data.json`
  - `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\cypress\fixtures\bva.ui.data.json`

### Cài đặt
```powershell
cd E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\cypress
npm install
```

### Lệnh chạy
```powershell
# Mở giao diện Cypress
npm run cy:open

# Mở riêng spec BVA UI
npm run cy:open:bva-ui

# Chạy headless spec login
npm run cy:run

# Chạy headless spec BVA UI
npm run cy:run:bva-ui

# Chạy toàn bộ Cypress specs hiện có
npm run cy:run:all
```

### Lệnh chạy chậm (dễ quan sát video)
```powershell
npm run cy:open:slow
npm run cy:run:slow
npm run cy:run:bva-ui:slow
npm run cy:run:all:slow
```

> Bạn không cần thêm `stepDelayMs` vào `cypress.env.json`.  
> Các lệnh `*:slow` đã tự gắn delay.

---

## 3) Selenium

### Đường dẫn
- Thư mục tool: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\selenium`
- Config: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\selenium\selenium.config.js`
- Data: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\selenium\testdata.selenium.json`

### Cài đặt
```powershell
cd E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\selenium
npm install
```

### Lệnh chạy
```powershell
# Headless
npm run se:run

# Có mở browser
npm run se:run:headed

# Chạy chậm hơn (debug)
npm run se:run:slow
```

### Ghi chú cấu hình
- Selenium đọc dữ liệu từ `testdata.selenium.json`.
- Có thể override bằng biến môi trường `SE_*` (ví dụ: `SE_BASE_URL`, `SE_VALID_EMAIL`, `SE_VALID_PASSWORD`).

---

## 4) Playwright

### Đường dẫn
- Thư mục tool: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\playwright`
- Config: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\playwright\playwright.config.js`
- Data: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\playwright\data\testdata.playwright.json`

### Cài đặt
```powershell
cd E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\playwright
npm install
npm run pw:install
```

### Lệnh chạy
```powershell
# Chạy thường
npm run pw:run

# Chạy headed (chromium)
npm run pw:run:headed

# Mở Playwright UI mode
npm run pw:ui

# Debug mode
npm run pw:debug
```

### Xem báo cáo HTML
```powershell
npx playwright show-report artifacts\html-report
```

---

## 5) Katalon Studio

### Đường dẫn
- Project Katalon: `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\katalon-at`
- Test Suite chính: `TS_BB_DT_Promotion`

### Cách chạy
1. Mở Katalon Studio.
2. Chọn **Open Project** và trỏ đến thư mục `AutomationTests\katalon-at`.
3. Chọn profile chạy (thường là `default`).
4. Mở Test Suite `TS_BB_DT_Promotion`.
5. Nhấn **Run**.

---

## 6) Báo cáo kết quả

- Mapping testcase theo công cụ:  
  `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\mapping.csv`

- Báo cáo tổng hợp:  
  `E:\AllProject\KTPM\CinemaS\CinemaS\AutomationTests\report.csv`

> Sau mỗi lần chạy, hãy cập nhật lại `report.csv` theo kết quả thực tế mới nhất.
