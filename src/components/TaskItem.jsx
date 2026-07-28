import "./TaskItem.css";

function TaskItem({ task }) {
  return (
    <li className="task-item">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
    </li>
  );
}

export default TaskItem;