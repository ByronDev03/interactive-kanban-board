import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

import { env } from './config/env.js';
import { sessionMiddleware } from './config/session.js';

import apiRoutes from './routes/index.js';

import notFoundMiddleware from './middlewares/not-found.middleware.js';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();

// Security middlewares
app.use(helmet());

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

// Global middlewares
app.use(express.json());

// Session middleware
app.use(sessionMiddleware);

// API routes
app.use('/api', apiRoutes);

// Error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;