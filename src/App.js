import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import EditTask from './pages/EditTask';
import FetchTask from './pages/FetchTask';
import { getTasks } from './utils/localStorageHelper';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Signup from './pages/Signup'; // ✅ new import

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('isLoggedIn') === 'true'
  );


  useEffect(() => {
    if (isLoggedIn) {
      setTasks(getTasks());
    }
  }, [isLoggedIn]);

  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <Routes>
          {/* Default route: always show login first unless logged in */}
          <Route
            path="/"
            element={<Navigate to="/login" />} 
          />
           {/* Public Routes */}
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/logout" element={<Logout setIsLoggedIn={setIsLoggedIn} />} />
          <Route
            path="/home"
            element={isLoggedIn ? <Home tasks={tasks} setTasks={setTasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/add"
            element={isLoggedIn ? <AddTask tasks={tasks} setTasks={setTasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/edit/:id"
            element={isLoggedIn ? <EditTask tasks={tasks} setTasks={setTasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/fetch/:id"
            element={<FetchTask />}
          />
          {/* Fallback */}
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
