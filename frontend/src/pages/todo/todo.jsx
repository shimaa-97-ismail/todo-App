import  { useState, useEffect } from "react";
import axios from "axios";
import {useAuth} from '../../context/authContext';
import "./todo.css";

const API = axios.create({
  baseURL: "http://localhost:5000/todos",
   headers: {
              "Content-Type": "application/json",
            }
});
function Todo() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user, logout } = useAuth();
  const statusOptions = [
    { value: 'to-do', label: '📝 Todo', color: '#ffeb3b' },
    { value: 'in-progress', label: '🔄 In Progress', color: '#2196f3' },
    { value: 'completed', label: '✅ Completed', color: '#4caf50' }
  ];
  // Fetch todos from the backend when the component mounts
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await API.get("/");
      setTodos(response.data.data);
    } catch (err) {
      setError("Failed to fetch todos");
      console.error("Error fetching todos:", err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async () => {
    if (inputValue.trim()) {
      try {
        const response = await API.post(
          "/",
          {
            title: inputValue,
          }
        );
        setTodos([...todos, response.data.data]);
        setInputValue("");
      } catch (error) {
        console.error("Error adding todo:", error);
      }
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await API.delete(`/${id}`);
      if (response.status === 200) {
        setTodos(todos.filter((todo) => todo._id !== id));
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
   
      setError('');
      const response = await API.put(`/${id}`, 
  
        { status: newStatus }
      );
   
      const updatedTodo = await response.data.data;
      setTodos(todos.map((todo) => (todo._id === id ? updatedTodo : todo)));
    } catch (error) {
       setError('Failed',error);
    }
  };
  const todosByStatus = {
    'to-do': todos.filter(todo => todo.status === 'to-do'),
    'in-progress': todos.filter(todo => todo.status === 'in-progress'),
    'completed': todos.filter(todo => todo.status === 'completed')
  };
  
  
  return (
    <div className="container">
      {/* <div className="heading">
        <h1>Todo App</h1>
        <p>Manage your tasks with different statuses</p>
      </div> */}
      <div className="header">
        <div className="user-info">
          <h2>Welcome, {user.username}!</h2>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>
  {error && <div className="error">{error}</div>}
      <div className="form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="todo-boards">
            {statusOptions.map(status => (
          <div key={status.value} className="status-board">
            <div className="board-header" style={{ borderBottom: `3px solid ${status.color}` }}>
              <h3>{status.label}</h3>
              <span className="count">{todosByStatus[status.value]?.length || 0}</span>
            </div>
             <div className="board-content">
              {todosByStatus[status.value].map(todo => (
                <div key={todo._id} className="todo-card">
                  <div className="todo-content">
                    <h4>{todo.title}</h4>
                   
                    <div className="todo-actions">
                      <select 
                        value={todo.status || 'to-do'}
                        onChange={(e) => updateStatus(todo._id, e.target.value)}
                        className="status-select"
                        style={{ borderColor: statusOptions.find(s => s.value === todo.status)?.color }}
                      >
                        {statusOptions.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      
                      <button 
                        onClick={() => deleteTodo(todo._id)}
                        className="delete-btn"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {todosByStatus[status.value].length === 0 && (
                <div className="empty-state">No tasks</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
            
  

export default Todo;
      {/* {todos.map((todo) => (
          <div key={todo._id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.status}
              onChange={() => toggleCompleted(todo._id, todo.status)}
            />
            <p className={todo.status ? "completed" : ""}>{todo.title}</p>
            <button onClick={() => deleteTodo(todo._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
} */}