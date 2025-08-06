// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { deleteTask, getTasks } from '../utils/localStorageHelper';

function Home({ tasks, setTasks }) {
  const handleDelete = (id) => {
    deleteTask(id);
    setTasks(getTasks());
  };

  return (
    <div className="container fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img src="/todo-illustration.svg" alt="Taskify Logo" style={{ width: 64, height: 64, marginBottom: 8, animation: 'float 2.5s ease-in-out infinite alternate' }} />
        <h2 style={{ margin: 0, fontSize: '2.3rem', fontWeight: 800, color: '#1976d2', letterSpacing: '2.5px', fontFamily: 'Segoe UI, Arial, sans-serif', textShadow: '0 2px 8px #cfdef3' }}>Taskify</h2>
        <span style={{ color: '#43cea2', fontWeight: 600, fontSize: '1.2rem', marginTop: 8, marginBottom: 8, letterSpacing: '1px', fontFamily: 'Segoe UI, Arial, sans-serif' }}></span>
      </div>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <Link to="/add">
          <button style={{ fontSize: '1.08rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', color: '#fff', borderRadius: '6px', padding: '8px 24px', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', border: 'none', margin: '0 8px', transition: 'background 0.2s, box-shadow 0.2s' }}>Add New Task</button>
        </Link>
        <span style={{ display: 'block', color: '#185a9d', fontWeight: 500, fontSize: '1.05rem', marginTop: 8, fontFamily: 'Segoe UI, Arial, sans-serif' }}></span>
      </div>
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <span className="task-title" style={{ display: 'block', textAlign: 'left', fontSize: '1.18rem', fontWeight: 700, color: '#185a9d', letterSpacing: '1.5px', marginBottom: 6, fontFamily: 'Montserrat, Segoe UI, Arial, sans-serif', textShadow: '0 1px 6px #cfdef3' }}>{task.title}</span>
                <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '12px', marginTop: 8 }}>
                <Link to={`/edit/${task.id}`}>
                  <button style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', color: '#fff', borderRadius: '6px', padding: '7px 18px', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', border: 'none', transition: 'background 0.2s, box-shadow 0.2s' }}>Edit</button>
                </Link>
                <Link to={`/fetch/${task.id}`}>
                  <button style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', color: '#fff', borderRadius: '6px', padding: '7px 18px', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', border: 'none', transition: 'background 0.2s, box-shadow 0.2s' }}>View</button>
                </Link>
                <button onClick={() => handleDelete(task.id)} style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '1px', background: 'linear-gradient(90deg, #43cea2 0%, #1976d2 100%)', color: '#fff', borderRadius: '6px', padding: '7px 18px', boxShadow: '0 2px 8px rgba(25,118,210,0.10)', border: 'none', transition: 'background 0.2s, box-shadow 0.2s' }}>
                  Delete
                </button>
              </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
