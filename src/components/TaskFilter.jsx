import React, { useEffect, useState } from "react";
import "./TaskFilter.css";

const STORAGE_KEY = "taskFilter";

const TaskFilter = ({ tasks, onFilter }) => {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const savedFilter = localStorage.getItem(STORAGE_KEY);

    if (savedFilter) {
      setFilter(savedFilter);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, filter);

    let filteredTasks = tasks;

    switch (filter) {
      case "completed":
        filteredTasks = tasks.filter(task => task.completed);
        break;

      case "pending":
        filteredTasks = tasks.filter(task => !task.completed);
        break;

      default:
        filteredTasks = tasks;
    }

    onFilter(filteredTasks);

  }, [filter, tasks, onFilter]);

  return (
    <div className="task-filter">

      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        Todas
      </button>

      <button
        className={filter === "pending" ? "active" : ""}
        onClick={() => setFilter("pending")}
      >
        Pendientes
      </button>

      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Completadas
      </button>

    </div>
  );
};

export default TaskFilter;