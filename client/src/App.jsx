import { useEffect, useState } from "react";

const api = (path, opts) => fetch(`/api${path}`, opts).then((r) => r.json());

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api("/todos").then(setTodos),
      api("/health").then(setHealth),
    ]).finally(() => setLoading(false));
  }, []);

  const addTodo = async () => {
    if (!input.trim()) return;
    const todo = await api("/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input.trim() }),
    });
    setTodos((prev) => [...prev, todo]);
    setInput("");
  };

  const toggleTodo = async (id) => {
    const updated = await api(`/todos/${id}`, { method: "PATCH" });
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const deleteTodo = async (id) => {
    await api(`/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>📝 Todo App</h1>
        <p style={styles.subtitle}>Express + React/Vite on Vercel</p>

        {/* Health badge */}
        <div style={styles.healthBadge}>
          API status:{" "}
          <strong style={{ color: health ? "#22c55e" : "#ef4444" }}>
            {loading ? "checking…" : health ? "✅ online" : "❌ offline"}
          </strong>
          {health && (
            <span style={styles.timestamp}>
              {" "}· {new Date(health.timestamp).toLocaleTimeString()}
            </span>
          )}
        </div>

        {/* Add todo */}
        <div style={styles.row}>
          <input
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="What needs to be done?"
          />
          <button style={styles.addBtn} onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Todo list */}
        {loading ? (
          <p style={styles.empty}>Loading…</p>
        ) : todos.length === 0 ? (
          <p style={styles.empty}>No todos yet. Add one above!</p>
        ) : (
          <ul style={styles.list}>
            {todos.map((todo) => (
              <li key={todo.id} style={styles.item}>
                <span
                  style={{
                    ...styles.text,
                    textDecoration: todo.done ? "line-through" : "none",
                    opacity: todo.done ? 0.45 : 1,
                  }}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.done ? "✅" : "⬜"} {todo.text}
                </span>
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <p style={styles.hint}>
          Click a todo to toggle · press Enter to add
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "36px",
    width: "100%",
    maxWidth: "480px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  },
  title: { margin: 0, fontSize: "28px", color: "#1e1b4b" },
  subtitle: { margin: "4px 0 20px", color: "#6b7280", fontSize: "14px" },
  healthBadge: {
    background: "#f3f4f6",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "13px",
    marginBottom: "20px",
    color: "#374151",
  },
  timestamp: { color: "#9ca3af" },
  row: { display: "flex", gap: "8px", marginBottom: "20px" },
  input: {
    flex: 1,
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1.5px solid #e5e7eb",
    fontSize: "15px",
    outline: "none",
  },
  addBtn: {
    padding: "10px 18px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },
  list: { listStyle: "none", padding: 0, margin: 0 },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #f3f4f6",
  },
  text: { cursor: "pointer", fontSize: "15px", color: "#111827", flex: 1 },
  deleteBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#9ca3af",
    fontSize: "16px",
    padding: "2px 6px",
    borderRadius: "4px",
  },
  empty: { textAlign: "center", color: "#9ca3af", padding: "20px 0" },
  hint: {
    textAlign: "center",
    color: "#d1d5db",
    fontSize: "12px",
    marginTop: "16px",
    marginBottom: 0,
  },
};
