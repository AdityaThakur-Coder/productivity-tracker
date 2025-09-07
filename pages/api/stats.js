import tasks from "./tasks";

export default function handler(req, res) {
  const totalTime = tasks.reduce((sum, t) => sum + t.duration, 0);
  res.status(200).json({ totalTime });
}
