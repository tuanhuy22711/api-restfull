# Task Management API

Một API RESTful được xây dựng bằng NestJS để quản lý tasks với các thao tác CRUD đầy đủ.

## 📋 Mô tả

API này được thiết kế để quản lý tasks với các tính năng:
- Tạo, đọc, cập nhật và xóa tasks (CRUD)
- Phân loại tasks theo trạng thái (To Do, In Progress, Done)
- Validation đầu vào với Pipes
- Tài liệu API tự động với Swagger
- Unit tests với Jest
- Cơ sở dữ liệu SQLite với TypeORM

## 🏗️ Kiến trúc

### Các thành phần chính trong NestJS:

#### 1. **Modules** 
Modules là các container tổ chức mã nguồn, giúp chia nhỏ ứng dụng thành các phần độc lập:
- `AppModule`: Module gốc chứa cấu hình TypeORM và import TasksModule
- `TasksModule`: Module quản lý tasks, bao gồm controller, service và entity

#### 2. **Controllers**
Controllers xử lý các HTTP requests và định nghĩa các endpoints:
- `TasksController`: Xử lý các endpoints cho tasks (GET, POST, PUT, DELETE)
- Sử dụng decorators như `@Get()`, `@Post()`, `@Param()`, `@Body()`

#### 3. **Services**
Services chứa business logic và tương tác với database:
- `TasksService`: Chứa logic nghiệp vụ cho tasks
- Được inject vào Controllers thông qua Dependency Injection

#### 4. **TypeScript Support**
NestJS sử dụng TypeScript để:
- Type safety và auto-completion
- Decorators cho metadata (validation, routing, dependency injection)
- Interface và types cho data models
- Better development experience với static type checking

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js (v18 hoặc cao hơn)
- npm hoặc yarn

### Các bước cài đặt

1. **Navigate to project directory:**
```bash
cd task-api
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Chạy ứng dụng:**

**Development mode:**
```bash
npm run start:dev
```

**Production mode:**
```bash
npm run build
npm run start:prod
```

4. **Truy cập ứng dụng:**
- API: http://localhost:3000
- Swagger Documentation: http://localhost:3000/docs

## 📊 Database

Ứng dụng sử dụng SQLite database với TypeORM:
- Database file: `tasks.db` (tự động tạo)
- Entity: `Task` với các trường:
  - `id`: UUID (Primary Key)
  - `title`: String (Required, Max 255 chars)
  - `description`: Text (Optional)
  - `status`: Enum ("To Do", "In Progress", "Done")
  - `createdAt`: Timestamp (Auto-generated)

## 🔗 API Endpoints

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/tasks` | Tạo task mới |
| GET | `/tasks` | Lấy danh sách tất cả tasks |
| GET | `/tasks?status=<status>` | Lọc tasks theo trạng thái |
| GET | `/tasks/statistics` | Thống kê tasks theo trạng thái |
| GET | `/tasks/:id` | Lấy task theo ID |
| PATCH | `/tasks/:id` | Cập nhật task |
| DELETE | `/tasks/:id` | Xóa task |

### Example Requests

**Tạo task mới:**
```bash
curl -X POST http://localhost:3000/tasks 
  -H "Content-Type: application/json" 
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation",
    "status": "To Do"
  }'
```

**Lấy tất cả tasks:**
```bash
curl http://localhost:3000/tasks
```

**Lọc tasks theo trạng thái:**
```bash
curl http://localhost:3000/tasks?status=To%20Do
```

**Cập nhật task:**
```bash
curl -X PATCH http://localhost:3000/tasks/<task-id> 
  -H "Content-Type: application/json" 
  -d '{
    "status": "In Progress"
  }'
```

## 📚 Swagger Documentation

Truy cập tài liệu API tương tác tại: http://localhost:3000/docs

Swagger cung cấp:
- Chi tiết các endpoints
- Schema của request/response
- Khả năng test API trực tiếp
- Examples cho mỗi endpoint

## 🧪 Testing

### Chạy unit tests:
```bash
npm run test
```

### Chạy tests với coverage:
```bash
npm run test:cov
```

### Chạy e2e tests:
```bash
npm run test:e2e
```

### Cấu trúc tests:
- `tasks.service.spec.ts`: Tests cho TasksService
- `tasks.controller.spec.ts`: Tests cho TasksController
- Coverage bao gồm tất cả business logic chính

## ⚡ Performance

API được tối ưu để:
- Phản hồi dưới 200ms cho GET requests với 100 records
- Sử dụng database indexing
- Efficient querying với TypeORM
- Connection pooling cho database

### Performance Testing:
```bash
# Test với 100 records
curl http://localhost:3000/tasks
```

## 🔧 Configuration

### Environment Variables:
```bash
# Port (optional, default: 3000)
PORT=3000

# Database (SQLite file path)
DB_PATH=tasks.db
```

### TypeORM Configuration:
```typescript
TypeOrmModule.forRoot({
  type: 'sqlite',
  database: 'tasks.db',
  entities: [Task],
  synchronize: true, // Only for development
  logging: false,
})
```

## 📁 Cấu trúc Project

```
src/
├── app.module.ts          # Root module
├── main.ts               # Application entry point
├── tasks/
│   ├── dto/
│   │   ├── create-task.dto.ts    # Validation for creating tasks
│   │   └── update-task.dto.ts    # Validation for updating tasks
│   ├── entities/
│   │   └── task.entity.ts        # Task database entity
│   ├── tasks.controller.ts       # HTTP request handlers
│   ├── tasks.service.ts          # Business logic
│   ├── tasks.module.ts           # Tasks module
│   ├── tasks.controller.spec.ts  # Controller tests
│   └── tasks.service.spec.ts     # Service tests
```

## 🛡️ Validation

Ứng dụng sử dụng class-validator cho validation:
- `title`: Required, không rỗng, max 255 characters
- `description`: Optional string
- `status`: Phải là một trong: "To Do", "In Progress", "Done"

Example validation error:
```json
{
  "statusCode": 400,
  "message": [
    "Title cannot be empty",
    "Status must be one of: To Do, In Progress, Done"
  ],
  "error": "Bad Request"
}
```

## 🔄 Clean Code Principles

Code được viết theo các nguyên tắc Clean Code:
- Single Responsibility Principle
- Dependency Injection
- Clear naming conventions
- Proper error handling
- Comprehensive testing
- Documentation

## 🚨 Error Handling

API trả về các HTTP status codes chuẩn:
- `200`: Success
- `201`: Created
- `204`: No Content (Delete)
- `400`: Bad Request (Validation errors)
- `404`: Not Found
- `500`: Internal Server Error

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
