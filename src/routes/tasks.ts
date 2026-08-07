import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/auth";

export const tasksRouter = Router();
tasksRouter.use(requireAuth);

const API_STATUSES = ["todo", "in-progress", "done"] as const;
type ApiStatus = (typeof API_STATUSES)[number];

const DB_STATUS_BY_API: Record<ApiStatus, "todo" | "in_progress" | "done"> = {
  todo: "todo",
  "in-progress": "in_progress",
  done: "done",
};

const API_STATUS_BY_DB: Record<"todo" | "in_progress" | "done", ApiStatus> = {
  todo: "todo",
  in_progress: "in-progress",
  done: "done",
};

function serializeTask(task: {
  id: string;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: API_STATUS_BY_DB[task.status],
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
}

const createTaskSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().optional(),
});

tasksRouter.post("/", async (req, res) => {
  const parsed = createTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Title is required" });
    return;
  }

  const task = await prisma.task.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      userId: req.userId!,
    },
  });

  res.status(201).json(serializeTask(task));
});

const listQuerySchema = z.object({
  status: z.enum(API_STATUSES).optional(),
});

tasksRouter.get("/", async (req, res) => {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid status filter" });
    return;
  }

  const tasks = await prisma.task.findMany({
    where: {
      userId: req.userId!,
      ...(parsed.data.status ? { status: DB_STATUS_BY_API[parsed.data.status] } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  res.status(200).json(tasks.map(serializeTask));
});

const updateTaskSchema = z.object({
  title: z.string().trim().min(1).optional(),
  description: z.string().optional(),
});

tasksRouter.patch("/:id", async (req, res) => {
  const parsed = updateTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid update payload" });
    return;
  }

  const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.userId) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  const updated = await prisma.task.update({
    where: { id: existing.id },
    data: parsed.data,
  });

  res.status(200).json(serializeTask(updated));
});

const updateStatusSchema = z.object({
  status: z.enum(API_STATUSES),
});

tasksRouter.patch("/:id/status", async (req, res) => {
  const parsed = updateStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Status must be one of todo, in-progress, done" });
    return;
  }

  const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.userId) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  const updated = await prisma.task.update({
    where: { id: existing.id },
    data: { status: DB_STATUS_BY_API[parsed.data.status] },
  });

  res.status(200).json(serializeTask(updated));
});

tasksRouter.delete("/:id", async (req, res) => {
  const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.userId) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  await prisma.task.delete({ where: { id: existing.id } });
  res.status(204).send();
});
