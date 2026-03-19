import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, register } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { LogIn, UserPlus, Loader2 } from 'lucide-react';

const AuthPage = ({ mode = 'login' }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const responseBody = mode === 'login' 
        ? await login({ email: formData.email, password: formData.password })
        : await register(formData);
      
      if (responseBody.success) {
        loginUser(responseBody.data.token, responseBody.data.user);
      } else {
        setError(responseBody.message || 'Authentication failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass" style={{ maxWidth: '400px', margin: 'auto', padding: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          {mode === 'login' ? 'Login to manage your tasks' : 'Start organizing today'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === 'register' && (
          <div className="input-group">
            <label>Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
        )}
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>

        {error && <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</p>}

        <button className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? <Loader2 className="animate-spin" size={20} /> : (mode === 'login' ? <LogIn size={20} /> : <UserPlus size={20} />)}
          {mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
        <Link to={mode === 'login' ? '/register' : '/login'} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
          {mode === 'login' ? 'Register here' : 'Login here'}
        </Link>
      </p>
    </div>
  );
};

export default AuthPage;
