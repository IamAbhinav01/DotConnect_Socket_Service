const messageHandlers = (socket) => {
  console.log(socket.id);

  socket.on('reply', (data, callback) => {
    callback({
      status: 'success',
      content: data,
    });
  });
};
module.exports = { messageHandlers };
