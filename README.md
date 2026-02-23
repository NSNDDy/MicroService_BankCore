# OpenBank - Hệ Thống Ngân Hàng Số Hiệu Năng Cao

## Tổng Quan
OpenBank là một nền tảng ngân hàng số hiện đại, có khả năng mở rộng, được thiết kế để mô phỏng kiến trúc Java doanh nghiệp đang có nhu cầu tuyển dụng cao hiện nay. Dự án sử dụng mô hình kiến trúc **Microservices**, một kỹ năng được đánh giá rất cao trên thị trường lao động nhờ khả năng mở rộng, bảo trì và chịu lỗi tốt.

Mục tiêu của dự án này là giúp bạn nắm vững các công nghệ lõi thường được sử dụng trong các hệ thống tài chính lớn (Fintech/Banking).

## Kiến Trúc Hệ Thống

Hệ thống được xây dựng dựa trên các công nghệ cốt lõi sau:

### Backend (Hệ sinh thái Java)
- **Spring Boot 3.2**: Xây dựng các ứng dụng độc lập, chuẩn production.
- **Spring Cloud Gateway**: Đóng vai trò là cổng API duy nhất để định tuyến yêu cầu đến các microservices thích hợp.
- **Spring Data JPA**: Tương tác với cơ sở dữ liệu sử dụng Hibernate/JPA.
- **PostgreSQL**: Hệ quản trị cơ sở dữ liệu quan hệ mạnh mẽ, mã nguồn mở.
- **Apache Kafka**: Kiến trúc hướng sự kiện (Event-Driven) và giao tiếp bất đồng bộ (ví dụ: thông báo giao dịch).
- **Docker & Docker Compose**: Đóng gói ứng dụng và thiết lập môi trường phát triển dễ dàng.

### Frontend
- **React 18**: Thư viện JavaScript xây dựng giao diện người dùng.
- **TypeScript**: Giúp code an toàn hơn với kiểu dữ liệu tĩnh, giảm thiểu lỗi runtime.
- **Vite**: Công cụ build tool thế hệ mới, cực nhanh.
- **Tailwind CSS**: Framework CSS ưu tiên tiện ích (utility-first) để thiết kế giao diện nhanh chóng.

## Cấu Trúc Dự Án

```
OpenBank/
├── api-gateway/          # Cổng vào cho tất cả yêu cầu từ client (Port 8080)
├── user-service/         # Quản lý định danh và hồ sơ người dùng (Port 8081)
├── account-service/      # Quản lý tài khoản ngân hàng và số dư (Port 8082)
├── transaction-service/  # Xử lý chuyển tiền và lịch sử giao dịch (Port 8083)
├── frontend/             # Ứng dụng web React + TypeScript (Port 5173)
└── docker-compose.yml    # Cấu hình hạ tầng (Database, Kafka, Zookeeper)
```

## Hướng Dẫn Cài Đặt & Chạy Dự Án

### Yêu Cầu Tiên Quyết
- Java 21 (JDK)
- Node.js & npm
- Docker & Docker Compose
- Maven

### Bước 1: Khởi Chạy Hạ Tầng (Infrastructure)
Chạy cơ sở dữ liệu và message broker bằng Docker:
```bash
docker-compose up -d
```
Lệnh này sẽ khởi động PostgreSQL, Zookeeper và Kafka.

### Bước 2: Chạy Các Microservices
Bạn có thể chạy từng service trên một terminal riêng biệt hoặc dùng IDE:

1. **User Service**:
   ```bash
   cd user-service
   mvn spring-boot:run
   ```
2. **Account Service**:
   ```bash
   cd account-service
   mvn spring-boot:run
   ```
3. **Transaction Service**:
   ```bash
   cd transaction-service
   mvn spring-boot:run
   ```
4. **API Gateway**:
   ```bash
   cd api-gateway
   mvn spring-boot:run
   ```

### Bước 3: Chạy Frontend
```bash
cd frontend
npm install
npm run dev
```
Truy cập ứng dụng tại: `http://localhost:5173`

## Lộ Trình Học Tập (Roadmap)
Để tối đa hóa giá trị học hỏi từ dự án này, bạn nên tập trung vào các điểm sau:

1.  **Microservices**: Hiểu cách chia nhỏ một ứng dụng nguyên khối (Monolith) thành các dịch vụ nhỏ, dễ quản lý.
2.  **Event-Driven Design**: Sử dụng Kafka để tách biệt các dịch vụ (ví dụ: Transaction Service gửi sự kiện, Notification Service nhận và xử lý).
3.  **API Gateway**: Quản lý các vấn đề chung như định tuyến (routing), bảo mật (security) và giới hạn tốc độ (rate limiting) tại một nơi duy nhất.
4.  **Containerization**: Sử dụng Docker để mô phỏng môi trường production ngay trên máy cá nhân.
5.  **Security**: Tích hợp OAuth2/JWT để bảo mật API.

## Các Cổng (Ports) Mặc Định
| Service | Port | Mô tả |
|---------|------|-------|
| API Gateway | 8080 | Cổng chính vào hệ thống |
| User Service | 8081 | API người dùng |
| Account Service | 8082 | API tài khoản |
| Transaction Service | 8083 | API giao dịch |
| Frontend | 5173 | Giao diện Web |
| PostgreSQL | 5432 | Database |
| Kafka | 9092 | Message Broker |
