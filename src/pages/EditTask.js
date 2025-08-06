// src/pages/EditTask.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTasks, updateTask, getTaskById } from '../utils/localStorageHelper';

function EditTask({ setTasks }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const taskId = parseInt(id);

  const [title, setTitle] = useState('');

  useEffect(() => {
    const task = getTaskById(taskId);
    if (task) {
      setTitle(task.title);
    }
  }, [taskId]);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (title.trim() === '') return;

    const updatedTask = { id: taskId, title: title.trim() };
    updateTask(updatedTask);
    setTasks(getTasks()); // refresh task list in App state
    navigate('/home');
  };

  const taskExists = getTaskById(taskId);
  if (!taskExists) return <p className="container fade-in">Task not found.</p>;

  return (
    <div className="container fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img src="/todo-illustration.svg" alt="Taskify Logo" style={{ width: 64, height: 64, marginBottom: 8, animation: 'float 2.5s ease-in-out infinite alternate' }} />
        <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#1976d2', letterSpacing: '2px', fontFamily: 'Segoe UI, Arial, sans-serif', textShadow: '0 2px 8px #cfdef3' }}>Edit Task</h2>
        <span style={{ color: '#43cea2', fontWeight: 500, fontSize: '1.1rem', marginTop: 4, marginBottom: 8, letterSpacing: '1px' }}>Update your task below</span>
      </div>
      <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <input
          type="text"
          value={title}
          placeholder="Update task"
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '80%', maxWidth: 300, textAlign: 'center', padding: '12px', marginBottom: 12, borderRadius: 8, border: '1px solid #43cea2', fontSize: '1rem', background: '#e3f2fd', boxShadow: '0 1px 4px rgba(67,206,162,0.08)' }}
        />
        <button type="submit" style={{ width: '24%', minWidth: 70, margin: '8px auto 0 auto', padding: '7px 0', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', border: 'none', borderRadius: '4px', color: '#fff', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', transition: 'background 0.2s, box-shadow 0.2s' }}>Update</button>
      </form>
    </div>
  );
}

export default EditTask;
