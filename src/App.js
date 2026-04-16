import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );
  const [task, setTask] = useState("");
  const [category, setCategory] = useState("Work");
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (!task.trim()) return;

    setTodos([
      ...todos,
      {
        text: task,
        completed: false,
        category,
        date: new Date().toLocaleDateString(),
      },
    ]);

    setTask("");
  };

  const toggleComplete = (i) => {
    const updated = [...todos];
    updated[i].completed = !updated[i].completed;
    setTodos(updated);
  };

  const deleteTask = (i) => {
    setTodos(todos.filter((_, index) => index !== i));
  };

  const filtered = todos.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  const progress =
    todos.length === 0
      ? 0
      : (todos.filter((t) => t.completed).length / todos.length) * 100;

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="container">

        {/* HEADER */}
        <div className="header">
          <h1>⚡ TaskFlow</h1>
          <button onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* PROGRESS BAR */}
        <div className="progress-bar">
          <div style={{ width: `${progress}%` }}></div>
        </div>

        {/* INPUT */}
        <div className="input-box">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What needs to be done?"
          />

          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="Work">💼 Work</option>
            <option value="Personal">🏠 Personal</option>
            <option value="Study">📚 Study</option>
          </select>

          <button onClick={addTask}>+</button>
        </div>

        {/* SEARCH */}
        <input
          className="search"
          placeholder="🔍 Search tasks..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* TASK LIST */}
        <div className="list">
          {filtered.map((todo, i) => (
            <motion.div
              key={i}
              className={`card ${todo.completed ? "done" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
            >
              <div onClick={() => toggleComplete(i)}>
                <h3>{todo.text}</h3>
                <p>{todo.category} • {todo.date}</p>
              </div>

              <button onClick={() => deleteTask(i)}>❌</button>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}