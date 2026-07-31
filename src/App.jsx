<<<<<<< HEAD
import NuevaTarea from "./components/nuevaTarea"
import Tarea from "./components/Tarea"
import Header from "./Header"
import TaskForm from "./TaskForm"
function App (){
  return (
    <>
    <Header/>


    <TaskForm></TaskForm>
    
    </>
  )
=======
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
>>>>>>> d36c703b2f09f8da09c4abdbf7fbc46b77c33149
}

export default App;

import React, { useEffect, useState } from "react";
import TaskItem from "./TaskItem";

function App() {

  const [tasks, setTasks] = useState([]);

  // Cargar tareas desde localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedTasks) {
      setTasks(savedTasks);
    } else {
      const initialTasks = [
        {
          id: 1,
          title: "Estudiar React",
          completed: false
        },
        {
          id: 2,
          title: "Hacer ejercicio",
          completed: true
        },
        {
          id: 3,
          title: "Leer documentación",
          completed: false
        }
      ];

      setTasks(initialTasks);
      localStorage.setItem("tasks", JSON.stringify(initialTasks));
    }
  }, []);

  // Guardar cambios en localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Marcar como completada o pendiente
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  // Eliminar tarea
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <div style={{ width: "600px", margin: "30px auto" }}>
      <h1>Lista de Tareas</h1>

      {tasks.length === 0 ? (
        <p>No hay tareas.</p>
      ) : (
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={toggleComplete}
            onDelete={deleteTask}
          />
        ))
      )}
    </div>
  );
}

export default App;