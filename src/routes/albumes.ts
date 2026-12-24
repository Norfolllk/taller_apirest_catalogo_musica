import { Router } from "express";
import { getAlbumes, getAlbumId, createAlbumes, updateAlbum, deleteAlbum } from "../controllers/album.controller.js";

const router = Router();

router.get("/", getAlbumes);
router.get("/:id", getAlbumId);
router.post("/", createAlbumes);
router.put("/:id", updateAlbum);
router.delete("/:id", deleteAlbum);

export default router;