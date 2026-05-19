import type { Ride } from "@prisma/client";
import type { IRideRepository } from "../interfaces/IRideRepository.js";
import { prisma } from "../prisma/prisma.js";

export class RideRepository implements IRideRepository {
  async create(data: Partial<Ride>): Promise<Ride> {
    return prisma.ride.create({
      data: {
        pickup: data.pickup!,
        destination: data.destination!,
        price: data.price!,
        status: data.status!,
        passengerId: data.passengerId!,
        driverId: data.driverId!,
      },
    });
  }

  async findAll(): Promise<Ride[]> {
    return prisma.ride.findMany({
      orderBy: {
        id: "desc",
      },
    });
  }

  async update(id: number, data: Partial<Ride>): Promise<Ride> {
    return prisma.ride.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: number): Promise<Ride> {
    return prisma.ride.delete({
      where: {
        id,
      },
    });
  }
}
