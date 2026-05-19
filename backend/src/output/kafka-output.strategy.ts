import { Kafka, Partitioners } from "kafkajs";
import type { OutputStrategy } from "./output-strategy.js";

export interface KafkaOutputConfig {
  clientId: string;
  brokers: string[];
  topic: string;
}

export class KafkaOutputStrategy implements OutputStrategy {
  private constructor(private readonly producer: ReturnType<Kafka["producer"]>, private readonly topic: string) {}

  static async create(config: KafkaOutputConfig): Promise<KafkaOutputStrategy> {
    const kafka = new Kafka({
      clientId: config.clientId,
      brokers: config.brokers,
    });

    const admin = kafka.admin();
    await admin.connect();

    try {
      const topics = await admin.listTopics();

      if (!topics.includes(config.topic)) {
        await admin.createTopics({
          topics: [
            {
              topic: config.topic,
              numPartitions: 1,
              replicationFactor: 1,
            },
          ],
          waitForLeaders: true,
        });
      }
    } finally {
      await admin.disconnect();
    }

    const producer = kafka.producer({
      createPartitioner: Partitioners.LegacyPartitioner,
    });

    await producer.connect();

    return new KafkaOutputStrategy(producer, config.topic);
  }

  async send(message: string): Promise<void> {
    await this.producer.send({
      topic: this.topic,
      messages: [{ value: message }],
    });
  }
}