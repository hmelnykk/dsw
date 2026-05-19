import { Redis } from "ioredis";
import type { OutputStrategy } from "./output-strategy.js";

export interface RedisOutputConfig {
  url: string;
  channel: string;
}

export class RedisOutputStrategy implements OutputStrategy {
  private constructor(
    private readonly client: Redis,
    private readonly channel: string,
  ) {}

  static async create(config: RedisOutputConfig): Promise<RedisOutputStrategy> {
    const client = new Redis(config.url);

    await client.ping();

    return new RedisOutputStrategy(client, config.channel);
  }

  async send(message: string): Promise<void> {
    await this.client.publish(this.channel, message);
  }

  async close(): Promise<void> {
    await this.client.quit();
  }
}