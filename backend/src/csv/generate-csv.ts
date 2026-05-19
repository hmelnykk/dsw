import { createObjectCsvWriter } from "csv-writer";
import { createOutputStrategy } from "../output/create-output-strategy.js";

const csvWriter = createObjectCsvWriter({
  path: "rides.csv",

  header: [
    { id: "pickup", title: "pickup" },
    { id: "destination", title: "destination" },
    { id: "price", title: "price" },
    { id: "status", title: "status" },
    { id: "passengerId", title: "passengerId" },
    { id: "driverId", title: "driverId" },
  ],
});

const rides = [];

const outputStrategy = await createOutputStrategy();

for (let i = 1; i <= 1000; i++) {
  rides.push({
    pickup: `Point ${i}`,
    destination: `Destination ${i}`,
    price: Math.floor(Math.random() * 500),
    status: "completed",
    passengerId: 1,
    driverId: 1,
  });
}

csvWriter.writeRecords(rides).then(async () => {
  await outputStrategy.send("CSV generated");
  await outputStrategy.close?.();
});
