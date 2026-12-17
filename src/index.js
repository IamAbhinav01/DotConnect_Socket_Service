import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import { messageHandlers } from './controllers/handlers.controller.js';
import { EnvConfiguration } from './config/index.js';

const app = express();
const server = createServer(app);
const io = new Server(server);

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
