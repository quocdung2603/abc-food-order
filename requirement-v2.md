Dưới đây là bản đã chuyển sang **tiếng Việt có dấu đầy đủ** cho tài liệu của bạn:

---

# REQUIREMENT V2 - Hệ thống QR Order cho quán ăn

## 1. Tổng quan

### 1.1 Mục tiêu

Xây dựng hệ thống order bằng QR code cho quán ăn nhỏ, ưu tiên thao tác nhanh trên điện thoại, đồng bộ đơn hàng thời gian thực tại quầy, và in bill nhanh sau khi xác nhận đơn.

### 1.2 Phạm vi

- Khách quét QR để vào menu web và tạo đơn.
- Đơn hàng được xử lý theo quy trình trạng thái tại quầy.
- Quầy xác nhận đơn, thu tiền, in bill bếp và bill khách.
- Admin quản lý menu (thêm/sửa/xóa/thay đổi giá/tắt món khi hết).
- Báo cáo thống kê cơ bản theo ngày, tháng, quý, năm.

### 1.3 Ngoài phạm vi (Out of scope cho giai đoạn này)

- Đặt bàn theo bàn số hoặc số chỗ.
- Đặt món trước và hẹn giờ lấy.
- Thanh toán online qua cổng thanh toán.
- Quản lý đa chi nhánh.
- Tích hợp POS đầy đủ (ngoài demo in bill).

---

## 2. Đối tượng sử dụng

- Khách hàng: đặt món tại chỗ.
- Nhân viên quầy: xác nhận đơn, cập nhật trạng thái, in bill.
- Admin: quản trị menu và xem thống kê.

---

## 3. Định nghĩa và quy ước

- QR chung toàn quán: không gắn theo bàn.
- Đơn mới tạo có trạng thái mặc định là **NEW**.
- Chỉ khi nhân viên quầy confirm đơn mới thu tiền và in bill.
- Món hết hàng vẫn hiển thị trên menu với nhãn “Hết món”, không cho add vào giỏ.

---

## 4. Yêu cầu chức năng

### 4.1 Menu và đặt món (Khách hàng)

- Truy cập menu bằng QR trên điện thoại.
- Xem danh sách món (tên, giá, trạng thái còn/hết).
- Chọn món, số lượng, nhập tên khách, ghi chú.
- Gửi order.

### 4.2 Xử lý đơn hàng (Quầy)

- Đơn mới vào hệ thống với trạng thái NEW.
- Quầy thực hiện xác nhận lại thông tin đơn với khách.
- Khi confirm đơn: thu tiền và kích hoạt in bill.
- Hệ thống in 2 loại bill: bill bếp và bill khách.
- Quầy cập nhật trạng thái đơn theo tiến trình chuẩn.

### 4.3 Quản trị menu (Admin)

- Thêm món mới.
- Sửa thông tin món.
- Xóa món.
- Cập nhật giá.
- Đánh dấu món hết hàng (hiển thị “Hết món” trên menu, không ẩn món).

### 4.4 Thống kê

- Tổng số đơn theo bộ lọc thời gian.
- Số lượng từng món bán được theo:
  - Ngày
  - Tháng
  - Quý
  - Năm

---

## 5. User flow

### 5.1 User flow khách hàng (Order tại chỗ)

1. Khách quét QR.
2. Hệ thống mở trang menu mobile.
3. Khách chọn món, số lượng, tên, ghi chú.
4. Khách bấm ORDER.
5. Hệ thống tạo đơn trạng thái NEW.
6. Quầy nhận đơn và xác nhận lại.
7. Quầy confirm đơn, thu tiền.
8. Hệ thống in bill bếp + bill khách.
9. Đơn tiếp tục được cập nhật đến khi hoàn thành.

### 5.2 User flow nhân viên quầy

1. Theo dõi danh sách đơn mới.
2. Mở chi tiết đơn NEW để xác nhận.
3. Confirm đơn, thu tiền, in bill.
4. Chuyển trạng thái theo tiến trình.
5. Đánh dấu hoàn thành khi đã giao món.

### 5.3 User flow admin

1. Đăng nhập trang quản trị.
2. Quản lý menu (CRUD, giá, hết hàng).
3. Xem báo cáo theo bộ lọc thời gian.

---

## 6. Mô hình trạng thái đơn hàng

### 6.1 Tập trạng thái

- NEW
- ĐÃ_NHẬN
- ĐANG_CHUẨN_BỊ
- SẴN_SÀNG
- HOÀN_THÀNH

### 6.2 Ý nghĩa từng trạng thái

- NEW: Đơn vừa tạo, chờ quầy xác nhận.
- ĐÃ_NHẬN: Quầy đã xác nhận đơn (đã thu tiền, đã in bill).
- ĐANG_CHUẨN_BỊ: Bếp đang chế biến.
- SẴN_SÀNG: Đơn đã xong, chờ khách nhận.
- HOÀN_THÀNH: Đơn đã giao khách.

### 6.3 Transition hợp lệ

- NEW → ĐÃ_NHẬN
- ĐÃ_NHẬN → ĐANG_CHUẨN_BỊ
- ĐANG_CHUẨN_BỊ → SẴN_SÀNG
- SẴN_SÀNG → HOÀN_THÀNH

Không cho phép nhảy cóc trạng thái nếu không đúng thứ tự trên.

---

## 7. Acceptance criteria (nghiệm thu)

### 7.1 Module Menu và Order

- AC-01: Khách quét QR mở được menu trên mobile trong điều kiện mạng bình thường.
- AC-02: Khách có thể tạo đơn với các trường bắt buộc: tên khách, ít nhất 1 món, số lượng hợp lệ.
- AC-03: Đơn vừa tạo phải có trạng thái NEW.
- AC-04: Món có trạng thái hết hàng vẫn hiển thị trong menu và không thể thêm vào giỏ.

### 7.2 Module Xử lý đơn tại quầy

- AC-05: Đơn NEW phải hiển thị ngay trên màn hình quầy (realtime).
- AC-06: Ở bước NEW, quầy phải có thao tác confirm trước khi thu tiền.
- AC-07: Sau khi confirm, hệ thống cho phép đánh dấu đã thu tiền.
- AC-08: Bill chỉ được in sau khi confirm đơn.
- AC-09: Mỗi đơn confirm in được 2 liên: bill bếp và bill khách.
- AC-10: Hệ thống cho phép cập nhật trạng thái đơn theo đúng thứ tự quy định.

### 7.3 Module Admin

- AC-11: Admin thêm/sửa/xóa món thành công và thay đổi hiển thị ngay trên menu.
- AC-12: Admin cập nhật giá món, giá mới áp dụng cho đơn tạo sau thời điểm cập nhật.
- AC-13: Admin tắt món thì menu hiển thị “Hết món”, không ẩn item.

### 7.4 Module Thống kê

- AC-14: Hệ thống hiển thị tổng số đơn theo bộ lọc ngày/tháng/quý/năm.
- AC-15: Hệ thống hiển thị số lượng từng món bán theo bộ lọc ngày/tháng/quý/năm.

### 7.5 In bill và kết nối máy in (demo)

- AC-16: Hệ thống có cơ chế gọi in bill tại quầy sau khi đơn được confirm.
- AC-17: Trường hợp in lỗi, hệ thống hiển thị thông báo thất bại và cho phép thao tác in lại.

---

## 8. Yêu cầu phi chức năng

- Giao diện ưu tiên mobile-first, thao tác nhanh, ít bước.
- Đơn mới cần đến màn hình quầy gần như thời gian thực.
- Log sự kiện đơn hàng để dễ đối soát vận hành.
- Hệ thống dễ mở rộng thêm món, thêm trường thông tin, và nâng cấp tính năng sau này.

---

## 9. Công nghệ dự kiến

### 9.1 Backend

- NodeJS
- Express
- Socket.io
- MongoDB
- Cloudinary + Multer

### 9.2 Frontend

- React + TypeScript
- Vite
- Tailwind
- Zustand + React Hook Form
- Socket.IO Client

---

## 10. Cấu trúc source code đề xuất

### 10.1 Mô hình repository

- Sử dụng 1 GitHub repository.
- Tách 2 folder chính:
  - backend
  - frontend (Nx monorepo)

### 10.2 Cấu trúc thư mục mức cao

```text
abc-food-order/
  backend/
    src/
      modules/
        orders/
        menu/
        stats/
        print/
      sockets/
      common/
    package.json
  frontend/
    apps/
      customer/
      cashier/
      admin/
    libs/
      shared-types/
      api-client/
      shared-ui/
      shared-utils/
    nx.json
    package.json
```

### 10.3 Nguyên tắc phân chia

- backend: quản lý API, nghiệp vụ đơn hàng, socket realtime, và tích hợp in bill.
- frontend/apps/customer: giao diện khách quét QR và đặt món.
- frontend/apps/cashier: giao diện thu ngân nhận đơn, confirm, thu tiền, in bill, cập nhật trạng thái.
- frontend/apps/admin: giao diện quản trị menu và xem thống kê.
- frontend/libs/shared-types: dùng chung kiểu dữ liệu, enum trạng thái đơn, contract request/response.
- frontend/libs/api-client: đóng gói gọi API dùng chung cho các app frontend.
- frontend/libs/shared-ui, frontend/libs/shared-utils: chia sẻ UI component và hàm tiện ích.

### 10.4 Quy ước đồng bộ contract Backend - Frontend

- Chuẩn hóa enum trạng thái đơn dùng chung: NEW, DA_NHAN, DANG_CHUAN_BI, SAN_SANG, HOAN_THANH.
- Các thay đổi contract API phải cập nhật đồng thời tài liệu API và shared-types.
- Ưu tiên version hóa API khi thay đổi breaking change.

### 10.5 Mục tiêu của cấu trúc này

- Dễ mở rộng thêm app frontend mà không phá vỡ app hiện tại.
- Tối ưu tốc độ phát triển nhờ dùng lại code chung trong Nx.
- Giữ backend độc lập để deploy và scale linh hoạt.

---

## 11. Ghi chú triển khai giai đoạn 1 (MVP)

- Tập trung hoàn thiện luồng: tạo đơn → confirm → thu tiền → in bill → cập nhật trạng thái.
- Hoàn thiện admin menu và thống kê cơ bản.
- Không triển khai đặt món trước trong giai đoạn hiện tại.

---
