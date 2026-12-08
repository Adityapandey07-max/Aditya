
import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])

  function addTask() {
    if (task.trim() === '') return

    setTodos([...todos, task])
    setTask('')
  }

  function deleteTask(index) {
    setTodos(todos.filter((item, i) => i !== index))
  }

  return (
    <>
      <section id="center">
        <h1>My Todo App</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter your task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="button" onClick={addTask}>
            Add Task
          </button>
        </div>

        <div className="todo-list">
          <h2>My Tasks</h2>

          <ul>
            {todos.map((item, index) => (
              <li key={index}>
                {item}
                <button
                  type="button"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default App
