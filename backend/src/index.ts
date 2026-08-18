import express, { Request, Response } from "express";
import cors from "cors";
import { connectRedis } from "./redisClient";
import { getAllTasks, createTask, toggleTask, deleteTask } from "./taskStore";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

// Listar todas las tareas (con estado completado/pendiente)
app.get("/tasks", async (_req: Request, res: Response) => {
  const tasks = await getAllTasks();
  res.json(tasks);
});

// Crear tarea nueva
app.post("/tasks", async (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  const task = await createTask(title.trim());
  res.status(201).json(task);
});

// Marcar/desmarcar tarea como completada
app.patch("/tasks/:id/toggle", async (req: Request, res: Response) => {
  const task = await toggleTask(req.params.id);
  if (!task) return res.status(404).json({ error: "task not found" });
  res.json(task);
});

// Borrar tarea
app.delete("/tasks/:id", async (req: Request, res: Response) => {
  const ok = await deleteTask(req.params.id);
  if (!ok) return res.status(404).json({ error: "task not found" });
  res.status(204).send();
});

async function main() {
  await connectRedis();
  app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
