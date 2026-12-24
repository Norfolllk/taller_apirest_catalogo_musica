import { Router } from "express";
import { getCanciones, getCancionId, createCancion, updateCancion, deleteCancion } from "../controllers/cancion.controller.js";

const router = Router();

router.get("/", getCanciones);
router.get("/:id", getCancionId);
router.post("/", createCancion);
router.put("/:id", updateCancion);
router.delete("/:id", deleteCancion);

export default router;