// src/pages/FetchTask.js
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTaskById } from '../utils/localStorageHelper';

function FetchTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const taskId = parseInt(id);
  const task = getTaskById(taskId);

  if (!task) return <p className="container fade-in">Task not found.</p>;

  return (
    <div className="container fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img src="/todo-illustration.svg" alt="Taskify Logo" style={{ width: 64, height: 64, marginBottom: 8, animation: 'float 2.5s ease-in-out infinite alternate' }} />
        <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#1976d2', letterSpacing: '2px', fontFamily: 'Segoe UI, Arial, sans-serif', textShadow: '0 2px 8px #cfdef3' }}>Task Details</h2>
      </div>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '1.05rem', color: '#185a9d', fontWeight: 500 }}><strong>ID:</strong> {task.id}</p>
        <p style={{ fontSize: '1.05rem', color: '#185a9d', fontWeight: 500 }}><strong>Title:</strong> {task.title}</p>
        <button 
          onClick={() => navigate(-1)}
          style={{ width: '24%', minWidth: 70, margin: '8px auto 0 auto', padding: '7px 0', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', border: 'none', borderRadius: '4px', color: '#fff', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', transition: 'background 0.2s, box-shadow 0.2s' }}>
            Back
        </button>
      </div>
    </div>
  );
}

export default FetchTask;
