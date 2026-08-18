import { createClient, RedisClientType } from "redis";

// El backend conoce la conexión a Redis SOLO mediante esta variable de entorno.
const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

export const redisClient: RedisClientType = createClient({ url: REDIS_URL });

redisClient.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

export async function connectRedis(): Promise<void> {
  if (!redisClient.isOpen) {
    await redisClient.connect();
    console.log(`Connected to Redis at ${REDIS_URL}`);
  }
}
