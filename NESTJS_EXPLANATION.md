# Giải thích về các thành phần chính của NestJS

## 📚 Tổng quan về NestJS

NestJS là một framework Node.js được xây dựng trên Express (hoặc Fastify) và sử dụng TypeScript làm ngôn ngữ chính. Framework này được thiết kế theo kiến trúc module-based và sử dụng các design patterns như Dependency Injection để tạo ra các ứng dụng scalable và maintainable.

## 🧩 Modules (Mô-đun)

### Định nghĩa
Modules là các container tổ chức và đóng gói các thành phần liên quan của ứng dụng. Mỗi module là một lớp được trang trí bằng decorator `@Module()`.

### Vai trò
- **Encapsulation**: Đóng gói các providers, controllers và imports liên quan
- **Organization**: Tổ chức code theo tính năng (feature-based structure)
- **Dependency Management**: Quản lý dependencies giữa các module
- **Lazy Loading**: Hỗ trợ lazy loading để tối ưu performance

### Ví dụ trong dự án
```typescript
@Module({
  imports: [TypeOrmModule.forFeature([Task])],    // Import dependencies
  controllers: [TasksController],                  // Controllers của module
  providers: [TasksService],                      // Services của module
  exports: [TasksService],                        // Export để module khác sử dụng
})
export class TasksModule {}
```

### Cấu trúc Module
- **imports**: Các module khác mà module này cần
- **controllers**: Các controllers thuộc module
- **providers**: Các services, repositories, guards, pipes...
- **exports**: Các providers được export để module khác sử dụng

## 🎮 Controllers (Bộ điều khiển)

### Định nghĩa
Controllers chịu trách nhiệm xử lý các HTTP requests và trả về responses cho client. Chúng định nghĩa các routes và endpoints của API.

### Vai trò
- **Route Handling**: Định nghĩa các routes và HTTP methods
- **Request Processing**: Xử lý request data (params, query, body)
- **Response Formatting**: Format và trả về response
- **Middleware Integration**: Tích hợp với pipes, guards, interceptors

### Ví dụ trong dự án
```typescript
@ApiTags('tasks')
@Controller('tasks')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  findAll(@Query('status') status?: TaskStatus): Promise<Task[]> {
    if (status) {
      return this.tasksService.findByStatus(status);
    }
    return this.tasksService.findAll();
  }
}
```

### Decorators chính
- **@Controller(path)**: Định nghĩa base route
- **@Get(), @Post(), @Put(), @Delete()**: HTTP methods
- **@Param(), @Query(), @Body()**: Extract data từ request
- **@HttpCode()**: Tùy chỉnh HTTP status code

## 🔧 Services (Dịch vụ)

### Định nghĩa
Services chứa business logic của ứng dụng. Chúng là các providers có thể được inject vào controllers hoặc services khác.

### Vai trò
- **Business Logic**: Chứa logic nghiệp vụ chính
- **Data Access**: Tương tác với database thông qua repositories
- **Reusability**: Có thể được sử dụng lại ở nhiều nơi
- **Testability**: Dễ dàng test và mock

### Ví dụ trong dự án
```typescript
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.tasksRepository.create({
      ...createTaskDto,
      status: createTaskDto.status || TaskStatus.TODO,
    });
    return await this.tasksRepository.save(task);
  }

  async findAll(): Promise<Task[]> {
    return await this.tasksRepository.find({
      order: { createdAt: 'DESC' },
    });
  }
}
```

### Đặc điểm
- **@Injectable()**: Decorator đánh dấu class có thể được inject
- **Constructor Injection**: Nhận dependencies thông qua constructor
- **Repository Pattern**: Sử dụng repository để truy cập data
- **Async/Await**: Xử lý bất đồng bộ với database

## 🔗 Mối quan hệ giữa các thành phần

### 1. Module → Controller → Service
```
TasksModule
├── imports: [TypeOrmModule.forFeature([Task])]
├── controllers: [TasksController]
└── providers: [TasksService]

TasksController
├── depends on: TasksService
└── handles: HTTP requests

TasksService
├── depends on: Repository<Task>
└── contains: Business logic
```

### 2. Dependency Injection Flow
```typescript
// 1. Module đăng ký providers
@Module({
  providers: [TasksService],
  controllers: [TasksController],
})

// 2. Controller inject service
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}
}

// 3. Service inject repository
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}
}
```

## 💻 TypeScript Support trong NestJS

### 1. Type Safety
```typescript
// Strong typing cho DTOs
export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;
}
```

### 2. Decorators và Metadata
```typescript
// Decorators provide metadata cho framework
@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;
}
```

### 3. Interface và Generic Types
```typescript
// Repository với generic type
Repository<Task>

// Service methods với return types
async findOne(id: string): Promise<Task>
async findAll(): Promise<Task[]>
```

### 4. Enum Support
```typescript
export enum TaskStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  DONE = 'Done',
}
```

## 🏗️ Kiến trúc tổng thể trong dự án Task API

```
AppModule (Root)
├── imports:
│   ├── TypeOrmModule.forRoot() (Database config)
│   └── TasksModule
├── controllers: [AppController]
└── providers: [AppService]

TasksModule
├── imports: [TypeOrmModule.forFeature([Task])]
├── controllers: [TasksController]
├── providers: [TasksService]
└── exports: [TasksService]

Request Flow:
Client → TasksController → TasksService → Repository → Database
                ↓
Response ← TasksController ← TasksService ← Repository ← Database
```

## ✅ Lợi ích của kiến trúc này

### 1. **Separation of Concerns**
- Controller: HTTP layer
- Service: Business logic
- Repository: Data access
- Module: Organization

### 2. **Dependency Injection**
- Loose coupling giữa các components
- Easy testing và mocking
- Better maintainability

### 3. **TypeScript Benefits**
- Compile-time error checking
- Better IDE support
- Self-documenting code
- Refactoring safety

### 4. **Scalability**
- Modular architecture
- Feature-based organization
- Easy to add new modules
- Clear boundaries between features

## 🎯 Best Practices được áp dụng

1. **Single Responsibility**: Mỗi class có một trách nhiệm duy nhất
2. **Dependency Inversion**: Depend on abstractions, not concretions
3. **Open/Closed Principle**: Open for extension, closed for modification
4. **Interface Segregation**: Use specific interfaces
5. **DRY (Don't Repeat Yourself)**: Reuse code through services
6. **SOLID Principles**: Applied throughout the architecture
