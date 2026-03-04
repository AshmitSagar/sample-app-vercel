import express from "express";

const app = express();
app.use(express.json());

// --- Sample data (in-memory, fine for demo) ---
const todos = [
  { id: 1, text: "Buy groceries", done: false },
  { id: 2, text: "Read a book", done: true },
];
let nextId = 3;

// --- Routes ---

// GET all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// POST a new todo
app.post("/api/todos", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "text is required" });
  const todo = { id: nextId++, text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH toggle done
app.patch("/api/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Not found" });
  todo.done = !todo.done;
  res.json(todo);
});

// DELETE a todo
app.delete("/api/todos/:id", (req, res) => {
  const idx = todos.findIndex((t) => t.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  todos.splice(idx, 1);
  res.json({ success: true });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Local dev: start the server (Vercel ignores this)
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
}

export default app;
