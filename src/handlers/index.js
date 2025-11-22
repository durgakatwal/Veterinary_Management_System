import { Router } from "express";
const router = Router();
import petHandler from "./pet.js";

router.use("/pets", petHandler);

export default router;
