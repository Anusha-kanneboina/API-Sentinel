import './Login.css';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../features/auth/authThunk';
import { Link } from 'react-router-dom';

function Login() {
  const dispatch = useDispatch();

  const { isLoading, error, isAuthenticated } = useSelector(
  (state) => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      loginUser({
        username,
        password,
      })
    );
  };

  
return (
  <div className="login-page">
    <div className="login-card">

      <div className="login-brand">
        <h1>API Sentinel</h1>
        <p>Monitor your APIs. Stay ahead of failures.</p>
      </div>

      <h2>Welcome Back</h2>
      {isAuthenticated && (
      <p style={{ color: 'green' }}>
        Login successful! Django connection working.
      </p>
        )}

      <form className="login-form" onSubmit={handleSubmit}>

        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        {error && (
          <p className="login-error">{error}</p>
        )}

        <button
          className="login-button"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Sign In'}
        </button>

      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
        Don't have an account? <Link to="/register">Create Account</Link>
      </p>

      <div className="login-footer">
        © 2026 API Sentinel. All rights reserved.
      </div>

    </div>
  </div>
);
}

export default Login;
