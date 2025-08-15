import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeederService } from '../database/seeder.service';

async function runSeeder() {
  console.log('🚀 Starting database seeder...');
  
  const app = await NestFactory.createApplicationContext(AppModule);
  const seederService = app.get(SeederService);

  try {
    const command = process.argv[2];
    
    switch (command) {
      case 'seed':
        await seederService.seedTasks();
        break;
      case 'clear':
        await seederService.clearTasks();
        break;
      case 'reset':
        await seederService.resetTasks();
        break;
      default:
        console.log('Available commands:');
        console.log('  seed  - Add sample tasks to the database');
        console.log('  clear - Remove all tasks from the database');
        console.log('  reset - Clear and re-seed the database');
        console.log('');
        console.log('Usage: npm run seed <command>');
        break;
    }
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  } finally {
    await app.close();
    console.log('👋 Seeder finished!');
  }
}

runSeeder();
