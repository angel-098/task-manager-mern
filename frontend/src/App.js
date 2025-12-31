import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h1 style={{ textAlign: "center" }}>Task Manager</h1>
      <TaskForm fetchTasks={fetchTasks} editTask={editTask} setEditTask={setEditTask} />
      <TaskList tasks={tasks} fetchTasks={fetchTasks} setEditTask={setEditTask} />
    </div>
  );
}

export default App;
