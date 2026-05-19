import type { Ride } from "@prisma/client";

export interface IRideRepository {
  create(data: Partial<Ride>): Promise<Ride>;
  findAll(): Promise<Ride[]>;
  update(id: number, data: Partial<Ride>): Promise<Ride>;
  delete(id: number): Promise<Ride>;
}
