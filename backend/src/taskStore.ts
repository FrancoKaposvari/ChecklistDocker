import { v4 as uuidv4 } from "uuid";
import { redisClient } from "./redisClient";
import { Task } from "./types";

// Todas las tareas se guardan como UN array JSON bajo esta key en Redis.
const TASKS_KEY = "checklist:tasks";

async function readTasks(): Promise<Task[]> {
  const raw = await redisClient.get(TASKS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Task[];
  } catch {
    return [];
  }
}

async function writeTasks(tasks: Task[]): Promise<void> {
  await redisClient.set(TASKS_KEY, JSON.stringify(tasks));
}

export async function getAllTasks(): Promise<Task[]> {
  return readTasks();
}

export async function createTask(title: string): Promise<Task> {
  const tasks = await readTasks();
  const newTask: Task = {
    id: uuidv4(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  await writeTasks(tasks);
  return newTask;
}

export async function toggleTask(id: string): Promise<Task | null> {
  const tasks = await readTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  task.completed = !task.completed;
  await writeTasks(tasks);
  return task;
}

export async function deleteTask(id: string): Promise<boolean> {
  const tasks = await readTasks();
  const filtered = tasks.filter((t) => t.id !== id);
  if (filtered.length === tasks.length) return false;
  await writeTasks(filtered);
  return true;
}
