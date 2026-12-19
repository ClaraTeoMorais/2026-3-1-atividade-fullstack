import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";

export const prisma = new PrismaClient();

const secret = process.env.JWT_SECRET!;
if (!secret) throw new Error("Defina JWT_SECRET no .env");

export const createToken = (userId: number) =>
  jwt.sign({ userId }, secret, { expiresIn: "7d" });

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  try {
    const data = jwt.verify(token ?? "", secret) as { userId: number };
    res.locals.userId = data.userId;
    next();
  } catch {
    res.status(401).json({ error: "Faça login" });
  }
}

export const idSchema = z.coerce.number().int().positive();
export const textSchema = z.string().trim().min(1).max(280);
export const publicUser = { id: true, username: true, name: true, bio: true } as const;
