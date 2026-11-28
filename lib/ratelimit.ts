import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

let contactRateLimit: Ratelimit | undefined;

export function getContactRateLimit() {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;

    if (!url || !token) {
        throw new Error("Upstash Redis environment variables are not configured");
    }

    if (!contactRateLimit) {
        const redis = new Redis({ url, token });

        contactRateLimit = new Ratelimit({
            redis,
            limiter: Ratelimit.slidingWindow(5, "10 m"),
            prefix: "portfolio:contact",
        });
    }

    return contactRateLimit;
}
