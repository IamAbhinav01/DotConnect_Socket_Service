import { io } from '..';
import { redisConfiguration } from '../config/redis.config';
import { InvalidRequest } from '../errors/customErrors.error';

const subscriber = redisConfiguration.SubClient;
subscriber.subscribe('message', async (channel, msg) => {
  if (!channel) {
    throw new InvalidRequest('Invalid Channel');
  }
  const message = JSON.parse(msg);
  io.to('room-101').emit('welcome', message);
  console.log('Fetched the info from publisher');
});
