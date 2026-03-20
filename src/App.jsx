import { useEffect, useState } from 'react'
import './App.css'

const API_BASE_URL = 'http://localhost:8080'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')
  const [todos, setTodos] = useState([])

  useEffect(() => {
    const loadTodos = async () => {
      const response = await fetch(`${API_BASE_URL}/todos`)
      const data = await response.json()
      setTodos(data)
    }

    loadTodos()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const title = inputValue.trim()
    if (!title) return

    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    const newTodo = await response.json()

    setTodos((prevTodos) => [...prevTodos, newTodo])
    setInputValue('')
  }

  const toggleTodo = async (id) => {
    const response = await fetch(`${API_BASE_URL}/todos/${id}/toggle`, {
      method: 'PUT',
    })
    const updatedTodo = await response.json()

    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? updatedTodo : todo)),
    )
  }

  const deleteTodo = async (id) => {
    await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    })

    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  const clearCompleted = async () => {
    const completedTodos = todos.filter((todo) => todo.completed)

    await Promise.all(
      completedTodos.map((todo) =>
        fetch(`${API_BASE_URL}/todos/${todo.id}`, { method: 'DELETE' }),
      ),
    )

    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed))
  }

  const totalCount = todos.length
  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = totalCount - completedCount

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="app">
      <h1>Mini ToDo</h1>
      <main>
        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Add a task"
          />
          <button type="submit">Add</button>
        </form>

        <div className="todo-stats">
          <span>Total: {totalCount}</span>
          <span>Done: {completedCount}</span>
          <span>Active: {activeCount}</span>
        </div>

        <div className="todo-filters">
          <button
            type="button"
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className={filter === 'active' ? 'active' : ''}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            type="button"
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button type="button" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>

        {todos.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul className="todo-list">
            {filteredTodos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className={todo.completed ? 'done' : ''}>{todo.title}</span>
                </label>
                <button type="button" onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

export default App