const WINDOW_MS = 60_000;
const MAX_REQUESTS = 25;

type Counter = {
  count: number;
  resetAt: number;
};

const counters = new Map<string, Counter>();

export const checkRateLimit = (key: string) => {
  const now = Date.now();
  const current = counters.get(key);

  if (!current || current.resetAt < now) {
    counters.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: MAX_REQUESTS - 1 };
  }

  if (current.count >= MAX_REQUESTS) {
    return { allowed: false, remaining: 0 };
  }

  current.count += 1;
  counters.set(key, current);
  return { allowed: true, remaining: MAX_REQUESTS - current.count };
};
