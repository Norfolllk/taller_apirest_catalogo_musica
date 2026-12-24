import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";


export const getAlbumes = async (req: Request, res: Response) => {
  try {
    const albumes = await prisma.album.findMany();
    res.send(albumes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar los albumes" });
  }
};

export const getAlbumId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const album = await prisma.album.findUnique({
      where: { id: Number(id) },
    });
    if (!album) {
      return res.status(404).json({ error: "Album no encontrado con el id: " + id });
    }
    res.send(album);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar el album" });
  }
};

export const createAlbumes = async (req: Request, res: Response) => {
  const { titulo, artista, anio } = req.body;
  try {
    const album = await prisma.album.create({
      data: {
        titulo, artista, anio,
      },
    });
    res.status(201).send(album);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear un album" });
  }
};

export const updateAlbum = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, artista, anio } = req.body;
  try {
    const album = await prisma.album.update({
      where: { id: Number(id) },
      data: {
        titulo, artista, anio,
      },
    });
    res.send(album);
  } catch (error) {
    console.error(error);
    if (
      typeof error === "object" && error !== null && "code" in error && error.code === "P2025")
      {
      return res.status(404).json({ error: "Album no encontrado con el id: " + id });
    }
    res.status(500).json({ error: "Error al actualizar un album" });
  }
};

export const deleteAlbum = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const album = await prisma.album.delete({
      where: { id: Number(id) },
    });
    res.send(album);
  } catch (error) {
    console.error(error);
    if ((error as { code?: string }).code === "P2025") 
      {
      return res.status(404).json({ error: "Album no encontrado con el id: " + id });
    }
    res.status(500).json({ error: "Error al eliminar el album" });
  }
};