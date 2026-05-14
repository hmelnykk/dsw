import type { Ride } from '@prisma/client'

export interface IRideRepository {
  create(data: Partial<Ride>): Promise<Ride>
  findAll(): Promise<Ride[]>
}
