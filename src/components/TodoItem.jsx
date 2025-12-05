function TodoItem({ todo, onToggle, onDelete }){
  return (
    <>
      <div style={{
          display: 'flex',
          alignItems: 'center',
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
        />
        <span style={{
          textDecoration: todo.completed ? 'line-through' : 'none', 
          color: todo.completed ? '#888' : '#000'}}
        >
          {todo.text}
        </span>
        <button 
          onClick={() => onDelete(todo.id)}
          style={{
            background: '#ff4444',
            color: 'white',
            border: 'none',
            padding: '4px 12px',
            borderRadius: '4px',
            cursor: 'pointer'            
          }}
        >
          Sil
        </button>
      </div>
    </>
  )
}

export default TodoItem;