# Clean Architecture Example

Đây là một ví dụ minh họa Clean Architecture được xây dựng bằng TypeScript và Express.js.

## 🏗️ Cấu trúc Clean Architecture

```
src/
├── entities/           # Tầng trong cùng - Business Rules
│   └── User.ts
├── use-cases/         # Application Business Rules
│   ├── CreateUser.ts
│   └── GetUser.ts
├── interfaces/        # Interface Adapters
│   └── UserRepository.ts
├── frameworks/        # Frameworks & Drivers
│   ├── database/
│   │   └── InMemoryUserRepository.ts
│   └── web/
│       └── UserController.ts
├── dependency-injection/
│   └── Container.ts
└── app.ts            # Entry Point
```

## 🎯 Nguyên tắc Clean Architecture

### 1. **Dependency Inversion**
- Các lớp bên trong không phụ thuộc vào các lớp bên ngoài
- Cả hai đều phụ thuộc vào abstraction (interface)

### 2. **Independence**
- **Framework Independence**: Có thể thay đổi Express.js mà không ảnh hưởng business logic
- **Database Independence**: Có thể thay đổi từ InMemory sang PostgreSQL/MySQL
- **UI Independence**: Có thể thay đổi từ REST API sang GraphQL
- **External Agency Independence**: Business rules không biết gì về thế giới bên ngoài

### 3. **Testability**
- Dễ dàng unit test mà không cần external dependencies
- Business logic được test độc lập

## 🚀 Cách chạy

### Cài đặt dependencies
```bash
npm install
```

### Chạy development mode
```bash
npm run dev
```

### Build và chạy production
```bash
npm run build
npm start
```

### Chạy tests
```bash
npm test
```

## 📡 API Endpoints

### Tạo user mới
```bash
POST http://localhost:3000/users
Content-Type: application/json

{
  "email": "john@example.com",
  "name": "John Doe"
}
```

### Lấy thông tin user
```bash
GET http://localhost:3000/users/1
```

### Health check
```bash
GET http://localhost:3000/health
```

## 🔄 Luồng xử lý

1. **Request** → Controller (Web Layer)
2. **Controller** → Use Case (Application Layer)
3. **Use Case** → Entity (Business Layer)
4. **Use Case** → Repository Interface (Interface Layer)
5. **Repository Interface** → Database Implementation (Framework Layer)

## ✅ Lợi ích của Clean Architecture

1. **Maintainability**: Dễ bảo trì và mở rộng
2. **Testability**: Dễ dàng viết unit tests
3. **Flexibility**: Dễ dàng thay đổi framework, database, UI
4. **Independence**: Các layer độc lập với nhau
5. **Business Focus**: Business logic được bảo vệ và tập trung

## 🧪 Testing Strategy

- **Unit Tests**: Test từng entity và use case riêng biệt
- **Integration Tests**: Test tương tác giữa các layer
- **End-to-End Tests**: Test toàn bộ flow từ API đến database

## 🔧 Mở rộng

Để mở rộng ứng dụng, bạn có thể:

1. **Thêm database thật**: Tạo PostgreSQLUserRepository
2. **Thêm validation**: Sử dụng class-validator
3. **Thêm authentication**: JWT middleware
4. **Thêm logging**: Winston logger
5. **Thêm caching**: Redis cache layer

## 📚 Tài liệu tham khảo

- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Dependency Inversion Principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle)



