import express from "express";

import { Router } from "express";
const router = Router();
import {
  createPet,
  getPets,
  getPetById,
  updatePet,
  deletePet,
} from "../services/pet.js";

router.post("/", createPet);
router.get("/", getPets);
router.get("/:id", getPetById);
router.put("/:id", updatePet);
router.delete("/:id", deletePet);

export default router;
