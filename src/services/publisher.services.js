import { appPub } from '../config/redis.config.js';

export const MESSAGE_CHANNEL = 'message';

export async function publishMessage(payload) {
  const recievers = await appPub.publish(
    MESSAGE_CHANNEL,
    JSON.stringify(payload)
  );
  return recievers;
}
