import { Server } from 'socket.io';
import { env } from './env.js';

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.CLIENT_URL,
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId;
    if (userId) socket.join(`user:${userId}`);

    socket.on('disconnect', () => {});
  });

  return io;
};
