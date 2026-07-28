import React, { useEffect, useState } from "react";
import "./TaskCounter.css";

const TaskCounter = ({ tasks, onFilterChange }) => {
  const [filter, setFilter] = useState(() => {
    return localStorage.getItem("taskFilter") || "all";
  });

  useEffect(() => {
    localStorage.setItem("taskFilter", filter);

    if (onFilterChange) {
      onFilterChange(filter);
    }
  }, [filter, onFilterChange]);

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  return (
    <div className="task-counter">

      <div className="statistics">

        <div className="card total">
          <h3>Total</h3>
          <p>{total}</p>
        </div>

        <div className="card completed">
          <h3>Completadas</h3>
          <p>{completed}</p>
        </div>

        <div className="card pending">
          <h3>Pendientes</h3>
          <p>{pending}</p>
        </div>

      </div>

      <div className="filters">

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

    </div>
  );
};

export default TaskCounter;