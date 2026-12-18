import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import { EnvConfiguration } from './config/index.js';
import { createAdapter } from '@socket.io/redis-adapter';
import { adapterPub, adapterSub } from './config/redis.config.js';
import { startSubscriber } from './services/subscriber.services.js';
import { registerHandlers } from './controllers/handlers.controller.js';
import { socketAuthMiddleware } from './middlewares/auth.middleware.js';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  },
});

app.get('/ping', (_req, res) => res.json({ ok: true }));

async function start() {
  try {
    io.adapter(createAdapter(adapterPub, adapterSub));
    io.use(socketAuthMiddleware);
    io.on('connection', (socket) => {
      console.log(`[Socket] connected: ${socket.id}`);
      registerHandlers(socket);
    });

    await startSubscriber(io);

    server.listen(EnvConfiguration.PORT, () => {
      console.log(
        `server running at http://localhost:${EnvConfiguration.PORT}`
      );
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
