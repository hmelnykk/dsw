import { prisma } from "../prisma/prisma.js";
import { createOutputStrategy } from "../output/create-output-strategy.js";
import { readRidesCsv } from "./read-csv.js";

async function importCsv() {
  const rides = await readRidesCsv("rides.csv");
  const outputStrategy = await createOutputStrategy();

  try {
    const passengerIds = [...new Set(rides.map((ride) => Number(ride.passengerId)))];
    const driverIds = [...new Set(rides.map((ride) => Number(ride.driverId)))];

    await Promise.all(
      passengerIds.map((id) =>
        prisma.passenger.upsert({
          where: { id },
          update: {},
          create: {
            id,
            fullName: `Passenger ${id}`,
            phone: `000000000${id}`,
          },
        })
      )
    );

    await Promise.all(
      driverIds.map((id) =>
        prisma.driver.upsert({
          where: { id },
          update: {},
          create: {
            id,
            fullName: `Driver ${id}`,
            phone: `111111111${id}`,
            rating: 0,
          },
        })
      )
    );

    await prisma.ride.createMany({
      data: rides.map((ride) => ({
        pickup: ride.pickup,
        destination: ride.destination,
        price: Number(ride.price),
        status: ride.status,
        passengerId: Number(ride.passengerId),
        driverId: Number(ride.driverId),
      })),
    });

    const chunkSize = 100;

    for (let index = 0; index < rides.length; index += chunkSize) {
      const chunk = rides.slice(index, index + chunkSize);

      await outputStrategy.send(JSON.stringify(chunk));
    }

    await outputStrategy.send(`CSV imported: ${rides.length} rides`);
  } finally {
    await outputStrategy.close?.();
    await prisma.$disconnect();
  }
}

void importCsv();
