import bcrypt from "bcryptjs";
import { Router } from "express";
import { z } from "zod";
import { createToken, prisma, publicUser, requireAuth } from "./lib.js";

export const users = Router();

const credentials = z.object({
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9_]{3,20}$/),
  password: z.string().min(6).max(72),
});

users.post("/auth/register", async (req, res) => {
  const data = credentials.extend({ name: z.string().trim().min(1).max(60) }).parse(req.body);
  const user = await prisma.user.create({
    data: {
      username: data.username,
      name: data.name,
      passwordHash: await bcrypt.hash(data.password, 10),
    },
    select: publicUser,
  });
  res.status(201).json({ token: createToken(user.id), user });
});

users.post("/auth/login", async (req, res) => {
  const data = credentials.parse(req.body);
  const found = await prisma.user.findUnique({ where: { username: data.username } });
  if (!found || !(await bcrypt.compare(data.password, found.passwordHash))) {
    res.status(401).json({ error: "Usuário ou senha inválidos" });
    return;
  }
  const { id, username, name, bio } = found;
  res.json({ token: createToken(id), user: { id, username, name, bio } });
});

users.get("/me", requireAuth, async (_req, res) => {
  res.json(await prisma.user.findUnique({ where: { id: res.locals.userId }, select: publicUser }));
});

users.put("/me", requireAuth, async (req, res) => {
  const data = z.object({
    name: z.string().trim().min(1).max(60),
    bio: z.string().trim().max(160),
  }).parse(req.body);
  res.json(await prisma.user.update({ where: { id: res.locals.userId }, data, select: publicUser }));
});

users.get("/users/:username", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { username: req.params.username },
    select: publicUser,
  });
  if (!user) {
    res.status(404).json({ error: "Usuário não encontrado" });
    return;
  }
  res.json(user);
});
