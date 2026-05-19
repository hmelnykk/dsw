import type { Ride } from '@prisma/client'

export interface IRideService {
  createRide(data: Partial<Ride>): Promise<Ride>
  getAllRides(): Promise<Ride[]>
}
