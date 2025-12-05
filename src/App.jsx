import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList';
import useLocaleStorage from './hooks/useLocalStorage';

function App() {
  const [todos, setTodos] = useLocaleStorage('todos' ,[]);

  const addTodo = (text) => {
    const newTodo = {
      id: new Date(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <>
      <div style={{maxWidth: '600px', margin: '50px auto', padding: '20px'}}>
        <h1 style={{textAlign: 'center'}}>Todo App</h1>
        <TodoForm addTodo={addTodo} />
        <TodoList 
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
    </>
  )
}

export default App
