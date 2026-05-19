import express from "express";
import cors from "cors";
import rideController from "./controllers/ride.controller.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/rides", rideController);

export default app;
