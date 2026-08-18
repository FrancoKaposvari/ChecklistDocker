export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// El frontend conoce la ruta del backend SOLO mediante esta variable de entorno.
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export async function fetchTasks(): Promise<Task[]> {
  const res = await fetch(`${BACKEND_URL}/tasks`);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
}

export async function addTask(title: string): Promise<Task> {
  const res = await fetch(`${BACKEND_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
}

export async function toggleTask(id: string): Promise<Task> {
  const res = await fetch(`${BACKEND_URL}/tasks/${id}/toggle`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Failed to toggle task");
  return res.json();
}

export async function removeTask(id: string): Promise<void> {
  const res = await fetch(`${BACKEND_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete task");
}
