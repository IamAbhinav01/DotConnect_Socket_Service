const express = require('express');

const app = express();

app.get('/ping', (req, res) => {
  return res.status(200).json({
    data: 'Hi Pong!',
  });
});

app.listen(4005, () => {
  console.log('Server started');
});
