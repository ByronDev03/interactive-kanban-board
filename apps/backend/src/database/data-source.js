
import { DataSource } from 'typeorm';
import { env } from '../config/env.js';
import { User } from './entities/user.entity.js';
import { Task } from './entities/task.entity.js';

export const AppDataSource = new DataSource({
  type: 'mysql',

  host: env.database.host,
  port: env.database.port,
  username: env.database.username,
  password: env.database.password,
  database: env.database.database,

  synchronize: false,
  logging: false,

  entities: [User, Task],
  migrations: ['src/database/migrations/*.js'],
  migrationsTableName: 'typeorm_migrations',
});