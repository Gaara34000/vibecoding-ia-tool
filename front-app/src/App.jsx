import React, { useState, useEffect } from "react"
import Header from "./components/Header.jsx"
import TodoItem from "./components/TodoItem.jsx"
import "./App.css"

const STORAGE_KEY = "todo_app_react_v1"

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [newTask, setNewTask] = useState("")
  const [filter, setFilter] = useState("all")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (todos.length > 0) return
    let ignore = false
    setLoading(true)
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) {
          const formatted = data.map((item) => ({
            id: item.id,
            text: item.title,
            done: item.completed
          }))
          setTodos(formatted)
        }
      })
      .catch((err) => console.error("Erreur fetch:", err))
      .finally(() => { if (!ignore) setLoading(false) })
    return () => { ignore = true }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch (err) {
      console.error("Erreur localStorage:", err)
    }
  }, [todos])

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newTask.trim()) return
    setTodos((prevTodos) => [
      ...prevTodos,
      { id: Date.now(), text: newTask.trim(), done: false }
    ])
    setNewTask("")
  }

  const handleToggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  const handleDelete = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  const remainingCount = todos.filter((todo) => !todo.done).length

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done
    if (filter === "completed") return todo.done
    return true
  })

  return (
    <div className="app-container">
      <Header title="Ma Todo List" />
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nouvelle tache..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", gap: "8px", flexWrap: "wrap" }}>
        <span><strong>{remainingCount}</strong> tache(s) restante(s)</span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" onClick={() => setFilter("all")}>Toutes</button>
          <button type="button" onClick={() => setFilter("active")}>A faire</button>
          <button type="button" onClick={() => setFilter("completed")}>Terminees</button>
        </div>
      </div>
      {loading && <p>Chargement...</p>}
      <ul>
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
