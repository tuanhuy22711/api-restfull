import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from '../tasks/entities/task.entity';

@Injectable()
export class SeederService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async seedTasks(): Promise<void> {
    // Kiểm tra xem đã có data chưa
    const existingTasks = await this.tasksRepository.count();
    if (existingTasks > 0) {
      console.log('✅ Data already exists, skipping seed...');
      return;
    }

    console.log('🌱 Seeding tasks data...');

    const seedTasks = [
      {
        title: 'Setup project structure',
        description: 'Create the basic folder structure and configure the development environment',
        status: TaskStatus.DONE,
      },
      {
        title: 'Implement user authentication',
        description: 'Add JWT-based authentication system with login and registration',
        status: TaskStatus.IN_PROGRESS,
      },
      {
        title: 'Design database schema',
        description: 'Create ERD and implement database tables for the application',
        status: TaskStatus.DONE,
      },
      {
        title: 'Create API documentation',
        description: 'Write comprehensive API documentation using Swagger/OpenAPI',
        status: TaskStatus.IN_PROGRESS,
      },
      {
        title: 'Implement unit tests',
        description: 'Write unit tests for all services and controllers to ensure code quality',
        status: TaskStatus.TODO,
      },
      {
        title: 'Setup CI/CD pipeline',
        description: 'Configure automated testing and deployment pipeline using GitHub Actions',
        status: TaskStatus.TODO,
      },
      {
        title: 'Add error handling',
        description: 'Implement global error handling and custom exception filters',
        status: TaskStatus.IN_PROGRESS,
      },
      {
        title: 'Optimize database queries',
        description: 'Review and optimize database queries for better performance',
        status: TaskStatus.TODO,
      },
      {
        title: 'Add input validation',
        description: 'Implement comprehensive input validation using class-validator',
        status: TaskStatus.DONE,
      },
      {
        title: 'Create user dashboard',
        description: 'Build a responsive dashboard for users to manage their tasks',
        status: TaskStatus.TODO,
      },
      {
        title: 'Implement search functionality',
        description: 'Add search and filter capabilities for tasks',
        status: TaskStatus.TODO,
      },
      {
        title: 'Add file upload feature',
        description: 'Allow users to attach files to their tasks',
        status: TaskStatus.TODO,
      },
      {
        title: 'Setup monitoring and logging',
        description: 'Implement application monitoring and structured logging',
        status: TaskStatus.TODO,
      },
      {
        title: 'Security audit',
        description: 'Perform security review and implement security best practices',
        status: TaskStatus.TODO,
      },
      {
        title: 'Performance optimization',
        description: 'Optimize application performance and implement caching strategies',
        status: TaskStatus.TODO,
      },
    ];

    // Tạo tasks với khoảng thời gian khác nhau để test sorting
    const tasks = seedTasks.map((taskData, index) => {
      const task = this.tasksRepository.create(taskData);
      // Tạo timestamps khác nhau (từ 15 ngày trước đến hiện tại)
      const daysAgo = 15 - index;
      const createdAt = new Date();
      createdAt.setDate(createdAt.getDate() - daysAgo);
      
      return { ...task, createdAt };
    });

    await this.tasksRepository.save(tasks);

    const taskCount = await this.tasksRepository.count();
    console.log(`✅ Successfully seeded ${taskCount} tasks!`);
    
    // Log statistics
    const todoCount = await this.tasksRepository.count({ where: { status: TaskStatus.TODO } });
    const inProgressCount = await this.tasksRepository.count({ where: { status: TaskStatus.IN_PROGRESS } });
    const doneCount = await this.tasksRepository.count({ where: { status: TaskStatus.DONE } });
    
    console.log(`📊 Task Statistics:`);
    console.log(`   • To Do: ${todoCount}`);
    console.log(`   • In Progress: ${inProgressCount}`);
    console.log(`   • Done: ${doneCount}`);
  }

  async clearTasks(): Promise<void> {
    console.log('🗑️  Clearing all tasks...');
    await this.tasksRepository.clear();
    console.log('✅ All tasks cleared!');
  }

  async resetTasks(): Promise<void> {
    await this.clearTasks();
    await this.seedTasks();
  }
}
