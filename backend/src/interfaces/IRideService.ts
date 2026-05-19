import type { Ride } from "@prisma/client";

export interface IRideService {
  createRide(data: Partial<Ride>): Promise<Ride>;
  getAllRides(): Promise<Ride[]>;
  updateRide(id: number, data: Partial<Ride>): Promise<Ride>;
  deleteRide(id: number): Promise<Ride>;
}
