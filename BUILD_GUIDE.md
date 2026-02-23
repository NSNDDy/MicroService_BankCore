# Hướng Dẫn Xây Dựng Dự Án OpenBank (Từ A-Z)

Tài liệu này được thiết kế để giúp bạn **vừa học vừa làm**, từng bước xây dựng hệ thống ngân hàng số OpenBank. Bạn có thể sử dụng dự án này làm **Portfolio** (Hồ sơ năng lực) để ứng tuyển vào các vị trí Java Developer lương cao.

---

## 🚀 Giai Đoạn 1: Khởi Tạo Dự Án & Quản Lý Mã Nguồn (Git)

Trước khi viết code, hãy thiết lập môi trường chuyên nghiệp.

### 1.1. Cấu Trúc Maven Multi-module
Chúng ta sử dụng cấu trúc đa mô-đun để quản lý các microservices.
- **Tại sao?**: Giúp quản lý chung các phiên bản thư viện (dependency) tại `pom.xml` cha, tránh xung đột phiên bản giữa các service.
- **Thực hiện**:
  - Tạo thư mục gốc `OpenBank`.
  - Tạo file `pom.xml` gốc với `<packaging>pom</packaging>`.
  - Khai báo các module con: `user-service`, `account-service`, `transaction-service`, `api-gateway`.

### 1.2. Khởi Tạo Git
Để đưa dự án lên GitHub/GitLab:

```bash
# Tại thư mục gốc OpenBank
git init
git add .
git commit -m "Initial commit: Project structure setup"
```
*Lưu ý: File `.gitignore` đã được tạo để loại bỏ các file rác (target, .idea, node_modules).*

---

## 🛠️ Giai Đoạn 2: Thiết Lập Hạ Tầng (Infrastructure)

Các hệ thống lớn không chạy database trên máy cá nhân theo cách cài đặt thủ công. Họ dùng **Docker**.

### 2.1. Docker Compose
File `docker-compose.yml` giúp bạn bật toàn bộ hệ thống chỉ với 1 lệnh.
- **PostgreSQL**: Cơ sở dữ liệu chính.
- **Kafka & Zookeeper**: Hệ thống nhắn tin (Messaging Queue) cho giao dịch bất đồng bộ.

**Cách chạy:**
```bash
docker-compose up -d
```

---

## 💻 Giai Đoạn 3: Phát Triển Backend (Spring Boot)

Chúng ta sẽ xây dựng từng service theo mô hình 3 lớp (Controller - Service - Repository).

### 3.1. User Service (Quản lý người dùng)
**Mục tiêu**: Tạo API để đăng ký và xem thông tin người dùng.

1.  **Cấu hình Database (`application.yml`)**: Kết nối đến PostgreSQL.
2.  **Tạo Entity (`User.java`)**: Ánh xạ bảng `users` trong database.
    ```java
    @Entity
    @Table(name = "users")
    public class User {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        private String username;
        private String email;
        // getters & setters
    }
    ```
3.  **Tạo Repository (`UserRepository.java`)**: Interface kế thừa `JpaRepository`.
4.  **Tạo Service (`UserService.java`)**: Chứa logic nghiệp vụ (ví dụ: kiểm tra email trùng lặp).
5.  **Tạo Controller (`UserController.java`)**: Expose REST API (GET, POST).

### 3.2. Account Service (Quản lý tài khoản)
**Mục tiêu**: Mỗi user có thể có nhiều tài khoản (Checking, Savings).
- Cần có `userId` để liên kết với User Service.
- Logic quan trọng: Không được phép số dư âm (trừ thấu chi).

### 3.3. Transaction Service (Giao dịch)
**Mục tiêu**: Chuyển tiền giữa các tài khoản.
- Đây là phần phức tạp nhất. Cần đảm bảo tính toàn vẹn dữ liệu (Transactional).
- Khi giao dịch thành công -> Gửi message vào **Kafka** để thông báo (ví dụ: gửi email, cập nhật số dư realtime).

---

## 🌐 Giai Đoạn 4: API Gateway (Cổng Giao Tiếp)

Thay vì client phải nhớ port của từng service (8081, 8082...), họ chỉ cần gọi vào Gateway (8080).

**Cấu hình (`application.yml` trong api-gateway):**
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: http://localhost:8081
          predicates:
            - Path=/users/**
```
*Học được gì?*: Routing, Load Balancing, Security Filter.

---

## 🎨 Giai Đoạn 5: Frontend (React + TypeScript)

Xây dựng giao diện người dùng hiện đại.

1.  **Cài đặt**: `npm create vite@latest` (đã làm).
2.  **Cấu trúc thư mục**:
    - `src/components`: Các thành phần tái sử dụng (Button, Input).
    - `src/pages`: Các trang chính (Dashboard, Transfer, Profile).
    - `src/services`: Gọi API (dùng `axios` hoặc `fetch`).
3.  **Kết nối**: Gọi API thông qua Gateway (`http://localhost:8080/...`).

---

## 📝 Giai Đoạn 6: Đẩy Lên GitHub & Viết Portfolio

Khi hoàn thành, hãy làm cho dự án của bạn "sáng" hơn trong mắt nhà tuyển dụng.

1.  **README.md**: Phải thật chi tiết (như file tôi đã tạo). Có ảnh chụp màn hình (Screenshot) càng tốt.
2.  **Clean Code**: Đặt tên biến rõ ràng, format code chuẩn.
3.  **Commit History**: Commit nhỏ, nội dung rõ ràng (VD: "feat: add money transfer logic" thay vì "update").

### Lệnh đẩy lên GitHub:
```bash
git remote add origin https://github.com/USERNAME/OpenBank.git
git branch -M main
git push -u origin main
```

---

## 🎯 Bài Tập Thực Hành Tiếp Theo

Để biến dự án này thành của riêng bạn, hãy thử tự làm các tính năng sau:

1.  **Bảo mật**: Thêm Spring Security và JWT vào API Gateway.
2.  **Lịch sử giao dịch**: API cho phép user xem 10 giao dịch gần nhất.
3.  **Thông báo**: Tạo thêm `notification-service` lắng nghe Kafka để giả lập gửi email khi nhận tiền.

Chúc bạn thành công trên con đường trở thành Senior Java Developer!
