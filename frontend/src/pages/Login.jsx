import { useState } from 'react';
import { auth } from '../services/api';
import SparkleEffect from '../components/SparkleEffect';

function Login({ setUser }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [signUpData, setSignUpData] = useState({ 
    username: '', 
    password: '', 
    confirmPassword: '', 
    warehouse_id: '' 
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await auth.login(credentials);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (signUpData.password !== signUpData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (signUpData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      const userData = {
        username: signUpData.username,
        password: signUpData.password,
        role: 'user', // Always create as user
        warehouse_id: signUpData.warehouse_id || null
      };
      
      await auth.register(userData);
      setSuccess('Account created successfully! You can now sign in.');
      setSignUpData({ username: '', password: '', confirmPassword: '', warehouse_id: '' });
      
      // Switch to login mode after successful registration
      setTimeout(() => {
        setIsSignUp(false);
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to create account');
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setSuccess('');
    setCredentials({ username: '', password: '' });
    setSignUpData({ username: '', password: '', confirmPassword: '', warehouse_id: '' });
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex',
      position: 'relative', 
      overflow: 'hidden',
      background: 'white'
    }}>
      <SparkleEffect />
      {/* Left Side - Illustration/Image */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 2
      }}>
        {/* Animated Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(30deg, rgba(255,255,255,0.05) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.05) 87.5%, rgba(255,255,255,0.05)),
            linear-gradient(150deg, rgba(255,255,255,0.05) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.05) 87.5%, rgba(255,255,255,0.05)),
            linear-gradient(30deg, rgba(255,255,255,0.05) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.05) 87.5%, rgba(255,255,255,0.05)),
            linear-gradient(150deg, rgba(255,255,255,0.05) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.05) 87.5%, rgba(255,255,255,0.05))
          `,
          backgroundSize: '80px 140px',
          backgroundPosition: '0 0, 0 0, 40px 70px, 40px 70px',
          opacity: 0.3,
          animation: 'moveBackground 20s linear infinite'
        }}></div>

        {/* Warehouse Illustration */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <svg width="400" height="400" viewBox="0 0 400 400" style={{ marginBottom: '2rem' }}>
            <defs>
              <linearGradient id="warehouseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 0.9 }} />
                <stop offset="100%" style={{ stopColor: '#e0f2fe', stopOpacity: 0.9 }} />
              </linearGradient>
              <filter id="shadow">
                <feDropShadow dx="0" dy="10" stdDeviation="10" floodOpacity="0.3"/>
              </filter>
            </defs>
            
            {/* Main Warehouse Building */}
            <path d="M200 80 L340 140 L340 320 L60 320 L60 140 Z" fill="url(#warehouseGrad)" filter="url(#shadow)" />
            
            {/* Roof */}
            <path d="M50 140 L200 70 L350 140 L340 145 L200 80 L60 145 Z" fill="#ffffff" opacity="0.95" />
            
            {/* Windows */}
            <rect x="100" y="180" width="50" height="50" fill="#3b82f6" opacity="0.6" rx="5" />
            <rect x="175" y="180" width="50" height="50" fill="#3b82f6" opacity="0.6" rx="5" />
            <rect x="250" y="180" width="50" height="50" fill="#3b82f6" opacity="0.6" rx="5" />
            
            {/* Door */}
            <rect x="170" y="250" width="60" height="70" fill="#1e40af" opacity="0.8" rx="5" />
            <circle cx="215" cy="285" r="3" fill="#ffffff" />
            
            {/* Boxes */}
            <g opacity="0.8">
              <rect x="80" y="270" width="35" height="35" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
              <rect x="280" y="270" width="35" height="35" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
              <rect x="90" y="240" width="30" height="30" fill="#60a5fa" stroke="#3b82f6" strokeWidth="2" />
            </g>
            
            {/* Forklift */}
            <g transform="translate(250, 280)">
              <rect x="0" y="20" width="40" height="25" fill="#ef4444" rx="3" />
              <rect x="35" y="10" width="8" height="35" fill="#dc2626" />
              <circle cx="10" cy="48" r="6" fill="#1f2937" />
              <circle cx="35" cy="48" r="6" fill="#1f2937" />
              <rect x="43" y="15" width="3" height="20" fill="#fbbf24" />
            </g>
            
            {/* Floating Icons */}
            <text x="320" y="100" fontSize="30" opacity="0.6">📊</text>
            <text x="70" y="110" fontSize="30" opacity="0.6">📦</text>
            <text x="180" y="50" fontSize="25" opacity="0.6">✓</text>
          </svg>
          
          <h1 style={{ 
            color: 'white', 
            fontSize: '3rem', 
            fontWeight: '700', 
            marginBottom: '1rem',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            TrackWMS
          </h1>
          <p style={{ 
            color: 'rgba(255,255,255,0.9)', 
            fontSize: '1.25rem',
            maxWidth: '400px',
            lineHeight: '1.6'
          }}>
            Streamline your warehouse operations with intelligent inventory tracking and real-time analytics
          </p>
          
          {/* Feature Pills */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            marginTop: '2rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}>📦 Real-time Tracking</div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}>📊 Analytics Dashboard</div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}>🚚 Order Management</div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign In/Sign Up Forms */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem',
        background: '#f9fafb',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '450px',
          background: 'white',
          padding: '2.5rem',
          borderRadius: '1rem',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h2 style={{ 
              fontSize: '1.875rem', 
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '0.5rem'
            }}>
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              {isSignUp ? 'Sign up to get started with TrackWMS' : 'Sign in to continue to TrackWMS'}
            </p>
          </div>

          {/* Toggle buttons */}
          <div style={{ 
            display: 'flex', 
            marginBottom: '1.5rem', 
            background: '#f3f4f6', 
            borderRadius: '0.5rem', 
            padding: '0.25rem',
            gap: '0.25rem'
          }}>
            <button
              type="button"
              onClick={() => isSignUp && toggleMode()}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                borderRadius: '0.375rem',
                background: !isSignUp ? '#2563eb' : 'transparent',
                color: !isSignUp ? 'white' : '#6b7280',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontSize: '0.875rem'
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => !isSignUp && toggleMode()}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                borderRadius: '0.375rem',
                background: isSignUp ? '#2563eb' : 'transparent',
                color: isSignUp ? 'white' : '#6b7280',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontSize: '0.875rem'
              }}
            >
              Sign Up
            </button>
          </div>

        {/* Login Form */}
        {!isSignUp && (
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              required
            />
            {error && <div className="alert alert-error">{error}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
              Sign In
            </button>
          </form>
        )}

        {/* Sign Up Form */}
        {isSignUp && (
          <form onSubmit={handleSignUp}>
            <input
              type="text"
              placeholder="Username (3-50 characters)"
              value={signUpData.username}
              onChange={(e) => setSignUpData({ ...signUpData, username: e.target.value })}
              required
              minLength={3}
              maxLength={50}
            />
            <input
              type="password"
              placeholder="Password (minimum 6 characters)"
              value={signUpData.password}
              onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
              required
              minLength={6}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={signUpData.confirmPassword}
              onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
              required
              minLength={6}
            />
            <input
              type="number"
              placeholder="Warehouse ID (optional)"
              value={signUpData.warehouse_id}
              onChange={(e) => setSignUpData({ ...signUpData, warehouse_id: e.target.value })}
              min="1"
            />
            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
              Create User Account
            </button>
          </form>
        )}

          {!isSignUp && (
            <div style={{ 
              marginTop: '1.5rem', 
              padding: '1rem', 
              background: '#eff6ff', 
              borderRadius: '0.5rem',
              border: '1px solid #dbeafe'
            }}>
              <p style={{ fontSize: '0.75rem', color: '#1e40af', marginBottom: '0.5rem', fontWeight: '600' }}>Demo Credentials:</p>
              <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#1e3a8a' }}>superadmin / admin123</p>
            </div>
          )}

          {isSignUp && (
            <div style={{ 
              marginTop: '1.5rem', 
              padding: '1rem', 
              background: '#eff6ff', 
              borderRadius: '0.5rem',
              border: '1px solid #dbeafe'
            }}>
              <p style={{ fontSize: '0.75rem', color: '#1e40af', marginBottom: '0.25rem', fontWeight: '600' }}>👤 User Account Registration</p>
              <p style={{ fontSize: '0.75rem', color: '#4b5563', lineHeight: '1.4' }}>
                New accounts are created with User permissions. Admin accounts must be created by administrators.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
