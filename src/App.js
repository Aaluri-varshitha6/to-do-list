import React, { useState } from "react";
import "./App.css";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  const addTask = () => {
    if (newTask.trim() === "") return alert("Please enter a task!");

    const task = {
      id:
        todoList.length === 0
          ? 1
          : todoList[todoList.length - 1].id + 1,
      taskName: newTask,
    };

    setTodoList([...todoList, task]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter((task) => task.id !== id));
  };

  return (
    <div className="App">
      <h1 className="title">📝 My To-Do List</h1>

      <div className="addTask">
        <input
          value={newTask}
          onChange={handleChange}
          placeholder="Enter a new task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="list">
        {todoList.length === 0 ? (
          <p className="empty">No tasks yet — add one!</p>
        ) : (
          todoList.map((task) => (
            <div key={task.id} className="task">
              <span>{task.taskName}</span>
              <button onClick={() => deleteTask(task.id)}>✖</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
