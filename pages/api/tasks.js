let tasks = [];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(tasks);
  } else if (req.method === "POST") {
    const { title, duration } = req.body;
    const newTask = { id: Date.now(), title, duration: Number(duration) };
    tasks.push(newTask);
    res.status(201).json(newTask);
  }
}
