
import { DataSource } from 'typeorm';
import { env } from '../config/env.js';

export const AppDataSource = new DataSource({
  type: 'mysql',

  host: env.database.host,
  port: env.database.port,
  username: env.database.username,
  password: env.database.password,
  database: env.database.database,

  synchronize: false,
  logging: false,

  entities: [],
  migrations: [],
});