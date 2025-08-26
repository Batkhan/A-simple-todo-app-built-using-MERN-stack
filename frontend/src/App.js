import React, { useEffect, useState } from "react";

function App() {
  const [todotasks, setTodotasks] = useState([]);
  const [task, setTask] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/todos")
      .then((res) => res.json())
      .then((data) => setTodotasks(data));
  }, []);

  const addTodo = async () => {
    const res = await fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });
    const newTodo = await res.json();
    setTodotasks([...todotasks, newTodo]);
    setTask("");
  };

  const toggleTodo = async (id, completed) => {
    const res = await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    const updated = await res.json();
    setTodotasks(todotasks.map((t) => (t._id === id ? updated : t)));
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "DELETE",
    });
    setTodotasks(todotasks.filter((t) => t._id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Todo Basic skeleton app (MERN)</h1>
      <input
        style={{ padding: "14px", fontSize: "18px", width: "400px" }}
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button
        onClick={addTodo}
        style={{
          marginLeft: "10px",
          padding: "14px 28px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {todotasks.map((todo) => (
          <li
            key={todo._id}
            style={{
              marginBottom: "12px",
              fontSize: "20px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo._id, todo.completed)}
              style={{ width: "24px", height: "24px" }}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                flex: 1,
              }}
            >
              {todo.task}
            </span>
            <button
              onClick={() => deleteTodo(todo._id)}
              style={{
                padding: "8px 16px",
                fontSize: "16px",
                cursor: "pointer",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
