// src/lib/queue.ts
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export const getEmailDelay = async (): Promise<number> => {
  const QUEUE_KEY = 'email_queue_counter';
  const DELAY_INTERVAL_SECONDS = 10;

  try {
    // 1. Atomically increase the queue line
    // If it's the first person, count becomes 1. If 10th, count becomes 10.
    const currentPosition = await redis.incr(QUEUE_KEY);

    // 2. Calculate the delay
    // Person 1 gets 0s. Person 2 gets 10s. Person 10 gets 90s.
    const delayInSeconds = (currentPosition - 1) * DELAY_INTERVAL_SECONDS;

    // 3. Dynamic Expiry (The magic trick)
    // We tell Redis to delete this counter exactly when the LAST email is scheduled to send.
    // If no one else orders, the queue clears itself.
    const timeUntilQueueClears = currentPosition * DELAY_INTERVAL_SECONDS;
    await redis.expire(QUEUE_KEY, timeUntilQueueClears);

    return delayInSeconds;
  } catch (error) {
    console.error('Redis error:', error);
    // Fallback: If Redis fails, return 0 so the user still gets their email immediately
    return 0; 
  }
};