import React, { useState } from "react";

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      setError("Task title cannot be empty!");
      return;
    }

    onAddTask(title.trim());
    setTitle("");
    setError("");
  };

  return (
    <form onSubmit={handleAddTask} className="task-form">
      <input
        type="text"
        placeholder="Enter a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="task-input"
      />
      <button type="submit" className="add-btn">
        Add Task
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default TaskForm;
