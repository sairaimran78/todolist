import React, { useState, useEffect } from 'react';
import './App.css'; 

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (todo.trim() !== "") {
      setTodos([...todos, todo]);
      setTodo("");
    }
  };

  return (
    <div className="main-wrapper">
      <div className="app-container">
        <h2>Todo App</h2>
        <div className="input-group">
          <input 
            type="text" 
            value={todo} 
            onChange={(e) => setTodo(e.target.value)} 
            placeholder="Enter todo" 
          />
          <button onClick={addTodo} id="addBtn">Add</button>
        </div>
        <ul>
          {todos.map((t, index) => (
            <li key={index}>
              <span>{t}</span>
              <button className="delete-btn" onClick={() => setTodos(todos.filter((_, i) => i !== index))}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;