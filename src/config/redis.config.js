import { Redis } from 'ioredis';
import { EnvConfiguration } from '.';

const pubClient = new Redis({
  host: EnvConfiguration.REDIS_HOST,
  port: EnvConfiguration.REDIS_PORT,
});

const subClient = pubClient.duplicate();

pubClient.on('connect', () => {
  console.log(
    `Publisher Client connected on ${Number(EnvConfiguration.REDIS_PORT)}`
  );
});
pubClient.on('error', () => {
  console.log(
    `Publisher Error occured at ${Number(EnvConfiguration.REDIS_PORT)}`
  );
});
subClient.on('error', () => {
  console.log(
    `Publisher Error occured at ${Number(EnvConfiguration.REDIS_PORT)}`
  );
});

export const redisConfiguration = {
  PubClient: pubClient,
  SubClient: subClient,
};
