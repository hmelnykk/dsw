import { createObjectCsvWriter } from "csv-writer";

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

csvWriter.writeRecords(rides).then(() => {
  console.log("CSV generated");
});
