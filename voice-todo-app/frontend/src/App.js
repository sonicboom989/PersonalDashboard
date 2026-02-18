import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch todos from backend when component loads
  useEffect(() => {
    fetchTodos();
  }, []);

  // Fetch all todos from the backend
  const fetchTodos = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/todos');
      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  // Submit a new to-do
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/submit-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText: inputValue })
      });

      const data = await response.json();
      console.log('Response:', data);
      
      setInputValue('');
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error('Error submitting:', error);
    } finally {
      setLoading(false);
    }
  };

  // Delete a to-do
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3001/api/todos/${id}`, {
        method: 'DELETE'
      });
      fetchTodos();
    } catch (error) {
      console.error('Error deleting:', error);
    }
  };

  return (
    <div className="App">
      <h1>Voice To-Do List</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type or speak your to-do..."
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Add To-Do'}
        </button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <div>
              <strong>{todo.task || todo.rawText}</strong>
              {todo.dueDate && <p>Due: {todo.dueDate}</p>}
              {todo.location && <p>Location: {todo.location}</p>}
              <small>Status: {todo.status}</small>
            </div>
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;