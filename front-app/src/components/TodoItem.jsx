import React from "react"

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <span
        onClick={() => onToggle(todo.id)}
        style={{ cursor: "pointer", textDecoration: todo.done ? "line-through" : "none" }}
      >
        {todo.text}
      </span>
      {" "}
      <button type="button" onClick={() => onDelete(todo.id)}>Supprimer</button>
    </li>
  )
}

export default TodoItem
