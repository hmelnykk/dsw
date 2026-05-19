import fs from "fs";
import csv from "csv-parser";

export interface RideCsvRow {
  pickup: string;
  destination: string;
  price: string;
  status: string;
  passengerId: string;
  driverId: string;
}

export function readRidesCsv(filePath: string): Promise<RideCsvRow[]> {
  return new Promise((resolve, reject) => {
    const rides: RideCsvRow[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => {
        rides.push(data as RideCsvRow);
      })
      .on("end", () => {
        resolve(rides);
      })
      .on("error", reject);
  });
}