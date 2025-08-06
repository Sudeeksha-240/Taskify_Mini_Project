import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login({ setIsLoggedIn }) {
  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const matchedUser = users.find(user => user.email === email && user.password === password);
    if (matchedUser) {
      localStorage.setItem('isLoggedIn', 'true');
      setIsLoggedIn(true);
      navigate('/home');
    } else {
      alert('Invalid credentials. Please try again or Sign Up.');
    }
  };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  return (
    <div className="auth-container fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img src="/todo-illustration.svg" alt="Taskify Logo" style={{ width: 64, height: 64, marginBottom: 8, animation: 'float 2.5s ease-in-out infinite alternate' }} />
        <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#1976d2', letterSpacing: '2px', fontFamily: 'Segoe UI, Arial, sans-serif', textShadow: '0 2px 8px #cfdef3' }}>Welcome to Taskify</h2>
        <span style={{ color: '#43cea2', fontWeight: 500, fontSize: '1.1rem', marginTop: 4, marginBottom: 8, letterSpacing: '1px' }}>Login to manage your tasks</span>
      </div>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', textAlign: 'center', marginBottom: 10 }}>
          <label htmlFor="email" style={{ display: 'block', fontWeight: 500, color: '#1976d2', fontSize: '1.05rem', marginBottom: 4 }}>Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ textAlign: 'center' }}
          />
        </div>
        <div style={{ width: '100%', textAlign: 'center', marginBottom: 10 }}>
          <label htmlFor="password" style={{ display: 'block', fontWeight: 500, color: '#1976d2', fontSize: '1.05rem', marginBottom: 4 }}>Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ textAlign: 'center' }}
          />
        </div>
        <button type="submit" style={{ width: '24%', minWidth: 70, margin: '16px auto 0 auto', padding: '6px 0', fontSize: '0.92rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', border: 'none', borderRadius: '4px', color: '#fff', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', transition: 'background 0.2s, box-shadow 0.2s' }}>Login</button>
      </form>
      <div style={{ textAlign: 'center' }}>
        <Link to="/signup" className="auth-link">Don't have an account? Sign Up</Link>
      </div>
    </div>
  );
}

export default Login;
