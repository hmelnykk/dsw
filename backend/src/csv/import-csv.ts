import fs from "fs";
import csv from "csv-parser";
import { prisma } from "../prisma/prisma.js";

const rides: any[] = [];

fs.createReadStream("rides.csv")
  .pipe(csv())
  .on("data", (data) => {
    rides.push(data);
  })
  .on("end", async () => {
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

    for (const ride of rides) {
      await prisma.ride.create({
        data: {
          pickup: ride.pickup,
          destination: ride.destination,
          price: Number(ride.price),
          status: ride.status,
          passengerId: Number(ride.passengerId),
          driverId: Number(ride.driverId),
        },
      });
    }

    console.log("CSV imported");
  });
