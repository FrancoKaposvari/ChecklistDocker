import { useEffect, useState } from "react";
import { Task, fetchTasks, addTask, toggleTask, removeTask } from "./api";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadTasks() {
    try {
      setError(null);
      const data = await fetchTasks();
      setTasks(data);
    } catch (e) {
      setError("No se pudo conectar con el backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await addTask(title.trim());
    setTitle("");
    loadTasks();
  }

  async function handleToggle(id: string) {
    await toggleTask(id);
    loadTasks();
  }

  async function handleDelete(id: string) {
    await removeTask(id);
    loadTasks();
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Checklist</h1>

      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva tarea..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Agregar</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Cargando...</p>}

      {!loading && (
        <>
          <p>
            Completadas: {completedCount} / {tasks.length}
          </p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task) => (
              <li
                key={task.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: 8,
                  borderBottom: "1px solid #ddd",
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task.id)}
                />
                <span
                  style={{
                    flex: 1,
                    textDecoration: task.completed ? "line-through" : "none",
                    color: task.completed ? "#888" : "#000",
                  }}
                >
                  {task.title}
                </span>
                <button onClick={() => handleDelete(task.id)}>Borrar</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
