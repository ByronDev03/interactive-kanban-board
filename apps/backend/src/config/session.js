
import session from 'express-session';
import MySQLStoreFactory from 'express-mysql-session';
import { env } from './env.js';

// MySQL session store
const MySQLStore = MySQLStoreFactory(session);

// Session expiration: 7 days
const SESSION_EXPIRATION = 1000 * 60 * 60 * 24 * 7;

// MySQL session storage configuration
const sessionStore = new MySQLStore({
  host: env.database.host,
  port: env.database.port,
  user: env.database.username,
  password: env.database.password,
  database: env.database.database,

  createDatabaseTable: true,
  expiration: SESSION_EXPIRATION,
  checkExpirationInterval: 1000 * 60 * 15,
});

// Express session middleware
export const sessionMiddleware = session({
  name: 'kanban.sid',

  secret: env.sessionSecret,

  store: sessionStore,

  resave: false,
  saveUninitialized: false,

  cookie: {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: SESSION_EXPIRATION,
  },
});