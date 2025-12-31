import axios from "axios";

function TaskList({ tasks, fetchTasks, setEditTask }) {
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  if (!tasks.length) return <p style={{ textAlign: "center" }}>No tasks yet.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task._id}
          style={{
            background: "#f9f9f9",
            marginBottom: "10px",
            padding: "10px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div>
            <strong>{task.title}</strong> - {task.description}
          </div>

          <div>
            <button
              onClick={() => setEditTask(task)}
              style={{
                marginRight: "10px",
                backgroundColor: "#2196F3",
                color: "#fff",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteTask(task._id)}
              style={{
                backgroundColor: "#f44336",
                color: "#fff",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
