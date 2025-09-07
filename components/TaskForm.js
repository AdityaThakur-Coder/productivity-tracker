import { useState } from "react";

export default function TaskForm({ setTasks }) {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, duration }),
    });
    const newTask = await res.json();
    setTasks((prev) => [...prev, newTask]);
    setTitle("");
    setDuration("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Task description"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Duration (min)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        required
      />
      <button type="submit">➕ Add Task</button>
    </form>
  );
}
