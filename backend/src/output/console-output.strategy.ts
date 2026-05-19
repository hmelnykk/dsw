import type { OutputStrategy } from "./output-strategy.js";

export class ConsoleOutputStrategy implements OutputStrategy {
  async send(message: string): Promise<void> {
    console.log(message);
  }
}