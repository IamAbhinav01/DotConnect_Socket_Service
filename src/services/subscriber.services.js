import { appSub } from '../config/redis.config.js';
import { InvalidRequest } from '../errors/customErrors.error.js';
import { MESSAGE_CHANNEL } from './publisher.services.js';

export async function startSubscriber(io) {
  await appSub.subscribe(MESSAGE_CHANNEL);
  console.log(`[Subscriber] listening on Redis channel "${MESSAGE_CHANNEL}"`);

  appSub.on('message', (channel, raw) => {
    if (channel != MESSAGE_CHANNEL) {
      throw new InvalidRequest('Invalid Channel');
    }
    try {
      const payload = JSON.parse(raw);
      if (!payload?.roomId) {
        throw new InvalidRequest('Incorrect payoad');
      }
      io.to(payload.roomId).emit('welcome', payload);
    } catch (err) {
      throw new InvalidRequest(err);
    }
  });
}
