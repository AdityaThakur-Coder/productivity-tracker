export default function TaskList({ tasks }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          {task.title} — {task.duration} min
        </li>
      ))}
    </ul>
  );
}
