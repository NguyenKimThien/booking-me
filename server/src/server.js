import 'dotenv/config';
import http from 'http';
import app from './app.js';
import { initSocket } from './config/socket.js';
import { startReminderJob } from './jobs/reminderJob.js';
import { env } from './config/env.js';

const httpServer = http.createServer(app);
initSocket(httpServer);
startReminderJob();

httpServer.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT} [${env.NODE_ENV}]`);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  httpServer.close(() => process.exit(1));
});
