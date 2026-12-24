import express, { type Request, type Response } from "express";
import albumesRouter from "./routes/albumes.js";
import cancionesRouter from "./routes/canciones.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hola mundo");
});

app.use("/albumes", albumesRouter);
app.use("/canciones", cancionesRouter);


app.listen(port, () => {
    console.log("Server is running at http://localhost:" + port);
});
