import { Redis } from 'ioredis';
import { EnvConfiguration } from './env.config.js';

const options = {
  host: EnvConfiguration.REDIS_HOST,
  port: EnvConfiguration.REDIS_PORT,
};

// 1. Dedicated clients for @socket.io/redis-adapter
export const adapterPub = new Redis(options);
export const adapterSub = adapterPub.duplicate();

// 2. Dedicated clients for  app's 'message' pub/sub channel
export const appPub = new Redis(options);
export const appSub = new Redis(options);

for (const [name, client] of [
  ['adapterPub', adapterPub],
  ['adapterSub', adapterSub],
  ['appPub', appPub],
  ['appSub', appSub],
]) {
  client.on('connect', () => console.log(`[Redis:${name}] connected`));
  client.on('error', (err) =>
    console.error(`[Redis:${name}] error:`, err.message)
  );
}
