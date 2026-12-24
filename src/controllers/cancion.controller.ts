import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

export const getCanciones = async (req: Request, res: Response) => {
  try {
    const canciones = await prisma.cancion.findMany();
    res.send(canciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar las canciones" });
  }
};

export const getCancionId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const cancion = await prisma.cancion.findUnique({
      where: { id: Number(id) },
    });
    if (!cancion) {
      return res.status(404).json({ error: "Cancion no encontrada con el id: " + id });
    }
    res.send(cancion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar la cancion" });
  }
};

export const createCancion = async (req: Request, res: Response) => {
  const { titulo, duracion, albumId } = req.body;
  try {
    const cancion = await prisma.cancion.create({
      data: { titulo, duracion, albumId },
    });
    res.status(201).send(cancion);
  } catch (error) {
    console.error(error);
    if ((error as { code?: string }).code === "P2003") {
      return res.status(404).json({ error: "No existe un album con el id: " + albumId });
    }
    res.status(500).json({ error: "Error al crear la cancion" });
  }
};

export const updateCancion = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, duracion, albumId } = req.body;
  try {
    const cancion = await prisma.cancion.update({
      where: { id: Number(id) },
      data: { titulo, duracion, albumId },
    });
    res.send(cancion);
  } catch (error) {
    console.error(error);
    const { code } = error as { code?: string };
    if (code === "P2025") {
      return res.status(404).json({ error: "Cancion no encontrada con el id: " + id });
    }
    if (code === "P2003") {
      return res.status(404).json({ error: "No existe un album con el id: " + albumId });
    }
    res.status(500).json({ error: "Error al actualizar la cancion" });
  }
};

export const deleteCancion = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.cancion.delete({ where: { id: Number(id) } });
    res.json({ mensaje: "Canción eliminada correctamente" });
  } catch (error) {
    console.error(error);
    if ((error as { code?: string }).code === "P2025") {
      return res.status(404).json({ error: "Cancion no encontrada con el id: " + id });
    }
    res.status(500).json({ error: "Error al eliminar la cancion" });
  }
};