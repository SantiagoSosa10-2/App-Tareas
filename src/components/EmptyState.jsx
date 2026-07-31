import React, { useEffect, useState } from "react";
import "./EmptyState.css";

function EmptyState() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  if (tasks.length > 0) {
    return null;
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">📝</div>

      <h2>No tienes tareas</h2>

      <p>
        ¡Comienza agregando tu primera tarea para organizar mejor tu día!
      </p>
    </div>
  );
}

export default EmptyState;