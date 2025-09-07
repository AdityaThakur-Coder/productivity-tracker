import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ totalTime: 0 });

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));

    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  return (
    <div>
      <h2>🕒 Productivity Tracker</h2>
      <TaskForm setTasks={setTasks} />
      <TaskList tasks={tasks} />
      <p><strong>Total Time Spent:</strong> {stats.totalTime} minutes</p>
    </div>
  );
}
