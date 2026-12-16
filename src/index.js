const express = require('express');
const { Server } = require('socket.io');
const { createServer } = require('node:http');

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get('/ping', (req, res) => {
  return res.status(200).json({
    data: 'Hi Pong!',
  });
});

io.on('connection', (socket) => {
  console.log(socket.id);
  io.emit('newMessage', 'Hi hello');
  console.log('message sent');

  socket.on('reply', (data, callback) => {
    callback({
      status: 'success',
      content: data,
    });
  });
});

server.listen(4005, () => {
  console.log('server running at http://localhost:4005');
});
