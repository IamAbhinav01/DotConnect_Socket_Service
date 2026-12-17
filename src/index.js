import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import { messageHandlers } from './controllers/handlers.controller.js';
import { EnvConfiguration } from './config/index.js';
import { createAdapter } from '@socket.io/redis-adapter';
import { redisConfiguration } from './config/redis.config.js';

const app = express();
const server = createServer(app);
export const io = new Server(server);

io.adapter(
  createAdapter(redisConfiguration.PubClient, redisConfiguration.SubClient)
);

app.get('/ping', (req, res) => {
  return res.status(200).json({
    data: 'Hi Pong!',
  });
});

io.on('connection', (socket) => {
  messageHandlers(socket);
});

server.listen(EnvConfiguration.PORT, () => {
  console.log(`server running at http://localhost:${EnvConfiguration.PORT}`);
});
