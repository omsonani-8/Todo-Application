import React, { useState, useEffect } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, CheckCircle, Circle, LogOut, Edit2, X, Loader2 } from 'lucide-react';

const TaskDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [editingTask, setEditingTask] = useState(null);
  const { logout, user } = useAuth();

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);


  useEffect(() => {
    if (debouncedSearchTerm) {
      setFilteredTasks(tasks.filter(task => 
        (task?.title?.toLowerCase() || '').includes(debouncedSearchTerm.toLowerCase()) ||
        (task?.description?.toLowerCase() || '').includes(debouncedSearchTerm.toLowerCase())
      ));
    } else {
      setFilteredTasks(tasks);
    }
  }, [debouncedSearchTerm, tasks]);

  const loadTasks = async () => {
    try {
      const responseBody = await fetchTasks();
      if (responseBody.success) {
        setTasks(responseBody.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    try {
      const responseBody = await createTask(newTask);
      if (responseBody.success) {
        setTasks([responseBody.data, ...tasks]);
        setNewTask({ title: '', description: '' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      const responseBody = await updateTask(task._id, { status: newStatus });
      if (responseBody.success) {
        setTasks(tasks.map(t => t._id === task._id ? responseBody.data : t));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const responseBody = await deleteTask(id);
      if (responseBody.success) {
        setTasks(tasks.filter(t => t._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const responseBody = await updateTask(editingTask._id, editingTask);
      if (responseBody.success) {
        setTasks(tasks.map(t => t._id === editingTask._id ? responseBody.data : t));
        setEditingTask(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Task Master</h1>
          <p style={{ color: 'var(--text-muted)' }}>Organize your day, effectively.</p>
        </div>
        <button onClick={logout} className="btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      {/* Search Bar */}
      <div className="input-group" style={{ marginBottom: '1.5rem' }}>
        <input 
          type="text" 
          placeholder="Search tasks..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="glass"
          style={{ width: '100%', padding: '0.8rem 1.2rem' }}
        />
      </div>

      {/* Create Task Form */}
      <section className="glass" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <input 
              type="text" 
              placeholder="What needs to be done?" 
              value={newTask.title}
              onChange={(e) => setNewTask({...newTask, title: e.target.value})}
              style={{ fontSize: '1.1rem' }}
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <textarea 
              placeholder="Add a description (optional)" 
              value={newTask.description}
              onChange={(e) => setNewTask({...newTask, description: e.target.value})}
              rows="2"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end' }}>
            <Plus size={20} /> Add Task
          </button>
        </form>
      </section>

      {/* Task List */}
      <section>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <Loader2 className="animate-spin" size={32} color="var(--primary)" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <p>{searchTerm ? 'No matches found.' : 'No tasks yet. Add one to get started!'}</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filteredTasks.map(task => {
              if (!task) return null;
              return (
                <div key={task._id} className="glass" style={{ padding: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <button 
                    onClick={() => handleToggleStatus(task)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: '0.25rem' }}
                  >
                    {task.status === 'completed' 
                      ? <CheckCircle color="var(--success)" size={24} /> 
                      : <Circle color="var(--text-muted)" size={24} />
                    }
                  </button>
                  
                  <div style={{ flex: 1 }}>
                    {editingTask && editingTask._id === task._id ? (
                      <form onSubmit={handleUpdate}>
                        <input 
                          className="glass"
                          style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', background: 'rgba(247, 255, 255, 0.2)' }}
                          value={editingTask.title}
                          onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                        />
                        <textarea 
                          className="glass"
                          style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', background: 'rgba(255, 255, 255, 0.2)' }}
                          value={editingTask.description}
                          onChange={(e) => setEditingTask({...editingTask, description: e.target.value})}
                        />
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button type="submit" className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Save</button>
                          <button onClick={() => setEditingTask(null)} className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)' }}>Cancel</button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <h3 style={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none', color: task.status === 'completed' ? 'var(--text-muted)' : 'white' }}>
                          {task.title}
                        </h3>
                        {task.description && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{task.description}</p>}
                      </>
                    )}
                  </div>

                  {!editingTask && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => setEditingTask(task)} className="btn" style={{ padding: '0.5rem', background: 'transparent' }}>
                        <Edit2 size={18} color="var(--text-muted)" />
                      </button>
                      <button onClick={() => handleDelete(task._id)} className="btn" style={{ padding: '0.5rem', background: 'transparent' }}>
                        <Trash2 size={18} color="var(--danger)" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default TaskDashboard;
