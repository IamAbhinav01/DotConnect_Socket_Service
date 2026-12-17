import { redisConfiguration } from '../config/redis.config';

const publisher = redisConfiguration.PubClient;

setInterval(() => {
  const payload = {
    content: 'Hi,Abhinav !',
    timeStamp: Date.now(),
  };

  publisher.emit('welcome', JSON.stringify(payload));
  console.log(`published payload : ${payload}`);
}, 2000);
