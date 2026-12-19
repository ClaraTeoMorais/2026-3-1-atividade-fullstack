import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import { ZodError } from "zod";
import { posts } from "./posts.js";
import { users } from "./users.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", users, posts);

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) return void res.status(400).json({ error: "Dados inválidos" });
  if (err.code === "P2002") return void res.status(409).json({ error: "Usuário já existe" });
  if (err.code === "P2003") return void res.status(404).json({ error: "Registro não encontrado" });
  console.error(err);
  res.status(500).json({ error: "Erro interno" });
});

app.listen(3000, () => console.log("API em http://localhost:3000"));
