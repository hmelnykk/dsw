export interface OutputStrategy {
  send(message: string): Promise<void>;
  close?(): Promise<void>;
}