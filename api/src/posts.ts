import { Router } from "express";
import { z } from "zod";
import { idSchema, prisma, publicUser, requireAuth, textSchema } from "./lib.js";

export const posts = Router();
posts.use("/posts", requireAuth);

const include = {
  author: { select: publicUser },
  ratings: true,
  _count: { select: { comments: true } },
} as const;

function format(post: any, userId: number) {
  const { ratings, _count, ...rest } = post;
  const total = ratings.reduce((sum: number, r: any) => sum + r.stars, 0);
  return {
    ...rest,
    commentCount: _count.comments,
    ratingCount: ratings.length,
    average: ratings.length ? total / ratings.length : 0,
    myStars: ratings.find((r: any) => r.userId === userId)?.stars ?? 0,
  };
}

// ?others=1 (tela inicial) | ?author=usuario | ?q=texto (pesquisa)
posts.get("/posts", async (req, res) => {
  const userId: number = res.locals.userId;
  const { others, author, q } = req.query;
  const list = await prisma.post.findMany({
    where: {
      ...(others === "1" && { authorId: { not: userId } }),
      ...(typeof author === "string" && { author: { username: author } }),
      ...(typeof q === "string" && { content: { contains: q, mode: "insensitive" as const } }),
    },
    include,
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  res.json(list.map((p) => format(p, userId)));
});

posts.post("/posts", async (req, res) => {
  const content = textSchema.parse(req.body.content);
  const post = await prisma.post.create({
    data: { content, authorId: res.locals.userId },
    include,
  });
  res.status(201).json(format(post, res.locals.userId));
});

posts.get("/posts/:id", async (req, res) => {
  const post = await prisma.post.findUnique({
    where: { id: idSchema.parse(req.params.id) },
    include,
  });
  if (!post) {
    res.status(404).json({ error: "Post não encontrado" });
    return;
  }
  const comments = await prisma.comment.findMany({
    where: { postId: post.id },
    include: { author: { select: publicUser } },
    orderBy: { createdAt: "asc" },
  });
  res.json({ ...format(post, res.locals.userId), comments });
});

posts.post("/posts/:id/comments", async (req, res) => {
  const postId = idSchema.parse(req.params.id);
  const content = textSchema.parse(req.body.content);
  const parentId = idSchema.nullish().parse(req.body.parentId ?? undefined);
  if (parentId) {
    const parent = await prisma.comment.findFirst({ where: { id: parentId, postId } });
    if (!parent) {
      res.status(400).json({ error: "Comentário pai inválido" });
      return;
    }
  }
  const comment = await prisma.comment.create({
    data: { content, postId, parentId, authorId: res.locals.userId },
    include: { author: { select: publicUser } },
  });
  res.status(201).json(comment);
});

posts.put("/posts/:id/rating", async (req, res) => {
  const postId = idSchema.parse(req.params.id);
  const stars = z.number().int().min(1).max(3).parse(req.body.stars);
  const userId: number = res.locals.userId;
  await prisma.rating.upsert({
    where: { userId_postId: { userId, postId } },
    create: { userId, postId, stars },
    update: { stars },
  });
  res.status(204).end();
});
