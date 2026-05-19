import express from "express";
import rideController from "./controllers/ride.controller.js";

const app = express();

app.use(express.json());

app.use("/rides", rideController);

export default app;
