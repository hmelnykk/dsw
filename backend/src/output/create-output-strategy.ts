import fs from "fs/promises";
import type { OutputStrategy } from "./output-strategy.js";
import { ConsoleOutputStrategy } from "./console-output.strategy.js";
import { KafkaOutputStrategy, type KafkaOutputConfig } from "./kafka-output.strategy.js";
import { RedisOutputStrategy, type RedisOutputConfig } from "./redis-output.strategy.js";

type OutputMode = "console" | "kafka" | "redis";

interface OutputConfig {
  strategy: OutputMode;
  kafka: KafkaOutputConfig;
  redis: RedisOutputConfig;
}

const configUrl = new URL("../config/output.config.json", import.meta.url);

async function loadOutputConfig(): Promise<OutputConfig> {
  const rawConfig = await fs.readFile(configUrl, "utf8");

  return JSON.parse(rawConfig) as OutputConfig;
}

export async function createOutputStrategy(): Promise<OutputStrategy> {
  const config = await loadOutputConfig();

  if (config.strategy === "kafka") {
    return KafkaOutputStrategy.create(config.kafka);
  }

  if (config.strategy === "redis") {
    return RedisOutputStrategy.create(config.redis);
  }

  return new ConsoleOutputStrategy();
}