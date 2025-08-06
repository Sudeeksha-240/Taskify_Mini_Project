import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addTask } from '../utils/localStorageHelper';

function AddTask({ tasks, setTasks }) {
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '') return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
    };

    addTask(newTask);
    setTasks(JSON.parse(localStorage.getItem('tasks'))); // update state
    navigate('/home');
  };

  return (
    <div className="container fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img src="/todo-illustration.svg" alt="Taskify Logo" style={{ width: 64, height: 64, marginBottom: 8, animation: 'float 2.5s ease-in-out infinite alternate' }} />
        <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#1976d2', letterSpacing: '2px', fontFamily: 'Segoe UI, Arial, sans-serif', textShadow: '0 2px 8px #cfdef3' }}>Add Task</h2>
        <span style={{ color: '#43cea2', fontWeight: 500, fontSize: '1.1rem', marginTop: 4, marginBottom: 8, letterSpacing: '1px' }}>Enter a new task below</span>
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
          style={{ width: '80%', maxWidth: 300, textAlign: 'center', padding: '12px', marginBottom: 12, borderRadius: 8, border: '1px solid #43cea2', fontSize: '1rem', background: '#e3f2fd', boxShadow: '0 1px 4px rgba(67,206,162,0.08)' }}
        />
        <button type="submit" style={{ width: '24%', minWidth: 70, margin: '8px auto 0 auto', padding: '7px 0', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', border: 'none', borderRadius: '4px', color: '#fff', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', transition: 'background 0.2s, box-shadow 0.2s' }}>Add</button>
      </form>
    </div>
  );
}

export default AddTask;
