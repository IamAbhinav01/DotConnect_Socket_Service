const express = require('express');
const { Server } = require('socket.io');
const { createServer } = require('node:http');
const { messageHandlers } = require('./controllers/handlers.controller');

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

server.listen(4005, () => {
  console.log('server running at http://localhost:4005');
});
