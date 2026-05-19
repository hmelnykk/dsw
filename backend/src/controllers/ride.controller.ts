import { Router } from "express";
import { RideRepository } from "../repositories/ride.repository.js";
import { RideService } from "../services/ride.service.js";

const router = Router();

const rideRepository = new RideRepository();
const rideService = new RideService(rideRepository);

router.post("/", async (req, res) => {
  try {
    const ride = await rideService.createRide(req.body);

    res.json(ride);
  } catch (error) {
    res.status(400).json({
      message: "Error creating ride",
    });
  }
});

router.get("/", async (_, res) => {
  const rides = await rideService.getAllRides();

  res.json(rides);
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const updatedRide = await rideService.updateRide(id, req.body);

    res.json(updatedRide);
  } catch (error) {
    res.status(400).json({
      message: "Error updating ride",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    await rideService.deleteRide(id);

    res.json({
      message: "Ride deleted",
    });
  } catch (error) {
    res.status(400).json({
      message: "Error deleting ride",
    });
  }
});

export default router;
