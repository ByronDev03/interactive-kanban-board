import app from './app.js';
import { env } from './config/env.js';
import { AppDataSource } from './database/data-source.js';

const startServer = async () => {
  try {
    // Initialize database connection
    await AppDataSource.initialize();

    console.log('Database connected successfully');

    // Start Express server
    app.listen(env.port, () => {
      console.log(`Server running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

startServer();
