function TodoItem({ todo, onToggle, onDelete }){
  return (
    <>
      <div style={{
          display: 'flex',
          gap: '10px',
          padding: '8px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          marginBottom: '8px'
        }}
      >
        <input 
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={{ cursor: 'pointer'}}
        />
        <span style={{
          textDecoration: todo.completed ? 'line-through' : 'none', 
          color: todo.completed ? '#888' : '#000'}}
        > 
          <ul>
            <li>{todo.text}</li>
          </ul>
        </span>
        <button
          className="btn-small btn-danger"
          onClick={() => onDelete(todo.id)}
          style={{ cursor: 'pointer'}}
        >
          Sil
        </button>
      </div>
    </>
  )
}

export default TodoItem;