
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { authAPI } from '../utils/api';
import { setToken } from '../utils/auth';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (credentials) => authAPI.login(credentials),
    onSuccess: (data) => {
      setToken(data.data.access_token);
      onLogin();
      navigate('/dashboard');
    },
    onError: (error) => {
      setError(error.response?.data?.detail || 'Login failed. Please try again.');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    loginMutation.mutate({ username, password });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '3rem 2.5rem',
          width: '100%',
          maxWidth: '420px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              fontSize: '4rem',
              marginBottom: '0.5rem',
              color: '#fff',
            }}
          >
            🔐
          </div>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#fff',
              margin: '0 0 0.5rem 0',
            }}
          >
            Welcome Back
          </h2>
          <p
            style={{
              color: '#e0e7ff',
              fontSize: '1rem',
              margin: 0,
              opacity: 0.9,
            }}
          >
            Sign in to your account
          </p>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>
          {error && (
            <div
              style={{
                background: 'linear-gradient(135deg, #ef4444, #f87171)',
                color: 'white',
                padding: '0.9rem 1.2rem',
                borderRadius: '12px',
                fontSize: '0.95rem',
                fontWeight: '500',
                textAlign: 'center',
              }}
            >
              {error}
            </div>
          )}

          {/* Inputs */}
          {['username', 'password'].map((field, idx) => (
            <input
              key={field}
              type={field === 'password' ? 'password' : 'text'}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={field === 'username' ? username : password}
              onChange={(e) => (field === 'username' ? setUsername(e.target.value) : setPassword(e.target.value))}
              required
              style={{
                width: '100%',
                padding: '1rem 1.25rem',
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                outline: 'none',
                fontSize: '1rem',
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                transition: 'all 0.3s ease',
              }}
              onFocus={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)';
                e.target.style.borderColor = '#a5b4fc';
              }}
              onBlur={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.12)';
                e.target.style.borderColor = 'rgba(255,255,255,0.2)';
              }}
            />
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loginMutation.isPending}
            style={{
              width: '100%',
              padding: '1rem 1.25rem',
              background: loginMutation.isPending
                ? 'linear-gradient(135deg, #9ca3af, #6b7280)'
                : 'linear-gradient(135deg, #4ade80, #16a34a)',
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              cursor: loginMutation.isPending ? 'not-allowed' : 'pointer',
              fontSize: '1.1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(16,185,129,0.3)',
              opacity: loginMutation.isPending ? 0.7 : 1,
            }}
            onMouseOver={(e) => {
              if (!loginMutation.isPending) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(16,185,129,0.4)';
              }
            }}
            onMouseOut={(e) => {
              if (!loginMutation.isPending) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(16,185,129,0.3)';
              }
            }}
          >
            {loginMutation.isPending ? 'Signing In...' : 'Sign In'}
          </button>

          {/* Register Link */}
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p style={{ color: '#e0e7ff', fontSize: '0.95rem', margin: 0 }}>
              Don't have an account?{' '}
              <Link
                to="/register"
                style={{
                  color: '#facc15',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.color = '#fbbf24';
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#facc15';
                }}
              >
                Register here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
