import React from "react";
import TaskForm from "./TaskForm";
import { useTasks } from "./useTasks";
import { ThemeProvider, useTheme } from "./ThemeContext";
import "./App.css";

const TaskList = ({ tasks, onToggle, onDelete }) => (
  <ul className="task-list">
    {tasks.map((task) => (
      <li key={task.id} className={task.done ? "done" : ""}>
        <span onClick={() => onToggle(task.id)}>{task.title}</span>
        <button onClick={() => onDelete(task.id)}>❌</button>
      </li>
    ))}
  </ul>
);

const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button className="theme-btn" onClick={toggleTheme}>
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
};

const AppContent = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  return (
    <div className="app-container">
      <h1>📝 Task Manager</h1>
      <ThemeButton />
      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
