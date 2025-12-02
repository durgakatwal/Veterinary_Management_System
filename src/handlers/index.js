import { Router } from "express";
const router = Router();
import petHandler from "./pet.js";
import appointmentHandler from "./appointment.js";

router.use("/pets", petHandler);
router.use("/appointments", appointmentHandler);

export default router;
