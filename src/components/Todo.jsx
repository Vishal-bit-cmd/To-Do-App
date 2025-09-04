import React from 'react'
import { useState } from 'react'
import TodoList from './TodoList';
import "./App.css";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [showCompleted, setShowCompleted] = useState(false);

  const addTask = () => {
    if (task.trim() === "") return;
    const newTodo = { id: Date.now(), text: task };
    setTodos([...todos, newTodo]);
    setTask("");
  };

    const completeTask = (id) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      setTodos(todos.filter((t) => t.id !== id));
      setCompleted([...completed, todo]);
    }
  };

  const uncompleteTask = (id) => {
    const todo = completed.find((t) => t.id === id);
    if (todo) {
      setCompleted(completed.filter((t) => t.id !== id));
      setTodos([...todos, todo]);
    }
  };

    const deleteTask = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className='app'>
    <h1>To-Do List</h1> 
      <div className='input-container'>
        <input type='text'
        value={task}
        placeholder='Enter a task...'
        onChange={(i)=>setTask(i.target.value)}
        onKeyDown={(i)=>i.key==="Enter" && addTask()}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <h2>Active Tasks</h2>
      <TodoList todos={todos} onComplete={completeTask} onDelete={deleteTask} /> 
      
        {completed.length > 0 && (
        <div className="completed-toggle">
          <button onClick={() => setShowCompleted(!showCompleted)}>
            {showCompleted ? "Hide Completed Tasks" : "Show Completed Tasks"}
          </button>
        </div>
      )}
        {showCompleted && completed.length > 0 && (
        <>
          <h2>Completed Tasks</h2>
          <ul className="completed-list">
            {completed.map((todo) => (
              <li key={todo.id}>
                <input
                  type="checkbox"
                  checked
                  onChange={() => uncompleteTask(todo.id)} 
                />
                <span>{todo.text}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default Todo;