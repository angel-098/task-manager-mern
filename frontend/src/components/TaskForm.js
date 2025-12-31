import { useState, useEffect } from "react";
import axios from "axios";

function TaskForm({ fetchTasks, editTask, setEditTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // When edit button clicked, fill form
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
    }
  }, [editTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editTask) {
        // UPDATE
        await axios.put(`http://localhost:5000/tasks/${editTask._id}`, {
          title,
          description,
        });
        setEditTask(null);
      } else {
        // CREATE
        await axios.post("http://localhost:5000/tasks", {
          title,
          description,
        });
      }

      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      console.error("Error saving task:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ padding: "10px", marginBottom: "10px" }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ padding: "10px", marginBottom: "10px" }}
      />
      <button
        type="submit"
        style={{
          padding: "10px",
          backgroundColor: editTask ? "#2196F3" : "#4CAF50",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;
