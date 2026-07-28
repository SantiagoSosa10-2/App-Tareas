import React, { useEffect, useState } from "react";
import TaskAction from "./components/TaskAction";
import TaskItem from "./components/TaskItem";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  return (
    <div className="App">
      <h1>Lista de Tareas</h1>

      <TaskAction
        tasks={tasks}
        setTasks={setTasks}
      />

      {tasks.length === 0 ? (
        <p>No hay tareas registradas.</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            tasks={tasks}
            setTasks={setTasks}
          />
        ))
      )}
    </div>
  );
}

export default App;