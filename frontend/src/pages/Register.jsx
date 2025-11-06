import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { authAPI } from '../utils/api';
import { setToken } from '../utils/auth';

function Register({ onLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: (userData) => authAPI.register(userData),
    onSuccess: () => {
      authAPI.login({ username, password })
        .then((data) => {
          setToken(data.data.access_token);
          onLogin();
          navigate('/dashboard');
        })
        .catch(() => {
          setError('Registration successful but login failed. Please try logging in.');
        });
    },
    onError: (error) => {
      setError(error.response?.data?.detail || 'Registration failed. Please try again.');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    registerMutation.mutate({ username, email, password });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          background: 'rgba(0, 0, 0, 0.35)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '3rem 2.5rem',
          width: '100%',
          maxWidth: '420px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem', color: '#fff' }}>🚀</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', margin: '0 0 0.5rem 0' }}>Join Us</h2>
          <p style={{ color: '#e0e7ff', fontSize: '1rem', margin: 0, opacity: 0.9 }}>Create your account</p>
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
          {[{ value: username, set: setUsername, placeholder: 'Username', type: 'text' },
            { value: email, set: setEmail, placeholder: 'Email address', type: 'email' },
            { value: password, set: setPassword, placeholder: 'Password', type: 'password' }].map((field, idx) => (
            <input
              key={idx}
              type={field.type}
              placeholder={field.placeholder}
              value={field.value}
              onChange={(e) => field.set(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '1rem 1.25rem',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '12px',
                outline: 'none',
                fontSize: '1rem',
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                transition: 'all 0.3s ease',
              }}
              onFocus={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)';
                e.target.style.borderColor = '#a5b4fc';
              }}
              onBlur={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.borderColor = 'rgba(255,255,255,0.3)';
              }}
            />
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={registerMutation.isPending}
            style={{
              width: '100%',
              padding: '1rem 1.25rem',
              background: registerMutation.isPending
                ? 'linear-gradient(135deg, #9ca3af, #6b7280)'
                : 'linear-gradient(135deg, #4ade80, #16a34a)',
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              cursor: registerMutation.isPending ? 'not-allowed' : 'pointer',
              fontSize: '1.1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(16,185,129,0.3)',
              opacity: registerMutation.isPending ? 0.7 : 1,
            }}
          >
            {registerMutation.isPending ? 'Creating Account...' : 'Register'}
          </button>

          {/* Login Link */}
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p style={{ color: '#e0e7ff', fontSize: '0.95rem', margin: 0 }}>
              Already have an account?{' '}
              <Link
                to="/login"
                style={{
                  color: '#facc15',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.color = '#fbbf24')}
                onMouseOut={(e) => (e.target.style.color = '#facc15')}
              >
                Sign in here
              </Link>
            </p>
          </div>
        </form>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default Register;
