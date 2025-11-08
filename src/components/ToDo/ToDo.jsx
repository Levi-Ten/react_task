import React from "react";
import { useState } from "react";
import "../ToDo/ToDo.css";
function ToDo() {
  const [tasks, setTasks] = useState([]);
  const [taskValue, setTaskValue] = useState("");

  const handleTask = (event) => {
    setTaskValue(event.target.value);
    console.log(taskValue);
  };
  const addTask = () => {
    if (taskValue === "") return;
    const newTask = {
      id: Date.now(),
      title: taskValue,
    };
    setTasks([...tasks, newTask]);
    setTaskValue("");
  };
  const deletTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  return (
    <div>
      <div className="container">
        <h3>Задача 3: Mini To-Do</h3>
        <div className="task-create">
          <input
            value={taskValue}
            onChange={(event) => handleTask(event)}
            className="task-input"
            type="text"
            required
          />
          <button className="add-btn" onClick={() => addTask()}>
            Add Task
          </button>
        </div>
        <div className="tasks-list">
          <ul>
            {tasks.map((task, id) => (
              <li key={id} className="task-item">
                {task.title}
                <button onClick={() => deletTask(task.id)}>❌</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ToDo;
