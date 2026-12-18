import dotenv from 'dotenv';
dotenv.config();

export const EnvConfiguration = {
  PORT: Number(process.env.PORT ?? 4005),
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: Number(process.env.REDIS_PORT),
  JWT_SECRET: process.env.JWT_SECRET,
};
