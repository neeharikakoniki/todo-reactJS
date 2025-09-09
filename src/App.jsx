import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const addTask = (e) => {
    e.preventDefault(); // to stop the page from reloading 
    if (!text.trim()) return;

    if (editId) {
      setTasks(tasks.map(t => t.id === editId ? { ...t, text } : t));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text }]);
    }
    setText("");
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const editTask = (id) => {
    const task = tasks.find(t => t.id === id);
    setText(task.text);
    setEditId(id);
  };

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <form onSubmit={addTask} className="form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter a task..."
        />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <ul className="list">
        {tasks.map((t) => (
          <li key={t.id}>
            <span>{t.text}</span>
            <div>
              <button onClick={() => editTask(t.id)}>Edit</button>
              <button onClick={() => deleteTask(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
