import TodoItem from "./TodoItem";

function TodoList({todos, onToggle, onDelete}) {
  if(todos.length === 0) {
    return <p style={{textAlign: 'center', color: '#888'}}>
      Henüz todo yok
    </p>
  }
  return (
    <>
      <div style={{marginTop: '20px'}}>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete}/>
        ))}
      </div>
    </>
  )
}

export default TodoList;