import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header.jsx';

function App() {

  const [todoList, setTodoList] = useState([
    { id: 1, task: 'Learn React', isCompleted: false },
    { id: 2, task: 'Build a Todo App', isCompleted: false },
    { id: 3, task: 'Master JavaScript', isCompleted: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      task: inputValue,
      isCompleted: false
    };
    setTodoList([...todoList, newTodo]);
    setInputValue('');
  }

  const handleDeleteTodo = (id) => {
    setTodoList(todoList.filter(todo => todo.id !== id));
  }


  return (
    <>
      <ul>
        {todoList.map(todo => (
          <li key={todo.id}>
            {todo.task}
            <button onClick={() => handleDeleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <div>
        <form onSubmit={handleAddTodo}>
          <input type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder='Enter a new task' />
          <button>Add</button>
        </form>
      </div>
    </>
  );
}

export default App
