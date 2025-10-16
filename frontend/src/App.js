import Todos from './pages/todo/todo';
import {  Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login/login';
import Register from './pages/register/register';
import { useAuth } from './context/authContext';

import './App.css';
 
// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="container">Loading...</div>;
  }
  
  return user ? children : <Navigate to="/auth/login" />;
};

// Public Route Component (redirect to todos if already logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="container">Loading...</div>;
  }
  
  return user ? <Navigate to="/todos" /> : children;
};

function App() {
  return (
    // <Router>
      <div className="App">
        <Routes>
          {/* Redirect root to todos */}
          <Route path="/" element={<Navigate to="/todos" />} />
          
          {/* Public routes */}
          <Route 
            path="/auth/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/auth/register" 
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />
          
          {/* Protected routes */}
          <Route 
            path="/todos" 
            element={
              <ProtectedRoute>
                <Todos />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    // </Router>
  );
}

export default App;
