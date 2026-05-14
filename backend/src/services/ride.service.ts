import type { Ride } from "@prisma/client"
import type { IRideRepository } from "../interfaces/IRideRepository.js"
import type { IRideService } from "../interfaces/IRideService.js"

export class RideService implements IRideService {
  constructor(
    private readonly rideRepository: IRideRepository
  ) {}

  async createRide(data: Partial<Ride>): Promise<Ride> {
    if (!data.pickup || !data.destination) {
      throw new Error('Invalid route')
    }

    return this.rideRepository.create(data)
  }

  async getAllRides(): Promise<Ride[]> {
    return this.rideRepository.findAll()
  }
}
