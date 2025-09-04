function TodoItem({ todo, onComplete, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        onChange={() => onComplete(todo.id)}
      />
      <span>{todo.text}</span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
