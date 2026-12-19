
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './Login.css';

const API_URL = 'https://vervue.onrender.com';
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim(),
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed.');
      }

      localStorage.setItem('vervueToken', data.token);
      localStorage.setItem('vervueUser', JSON.stringify(data.user));

      navigate('/dashboard');
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to server. Please try again.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-brand">
        <Link to="/" className="login-logo">
          <img src={vervueMark} alt="VERVUE logo" />
          <span>VERVUE</span>
        </Link>
        <p>
          Know Your Skills. Ace Your Interview.<br />
          Shape Your Career.
        </p>
      </div>

      <div className="login-container">

        <div className="login-heading">
          <span className="login-tag">WELCOME BACK</span>
          <h1>Welcome <span>Back!</span></h1>
          <p>Continue your journey towards career success.</p>
        </div>

        <form onSubmit={handleLogin}>

          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="login-options">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#forgot">Forgot Password?</a>
          </div>

          {error && (
            <p className="auth-error" role="alert">{error}</p>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? 'Logging In...' : 'Log In'}
            {!loading && <span>→</span>}
          </button>

        </form>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <p className="register-prompt">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>

      </div>

      <p className="login-footer">
        © 2026 VERVUE. All rights reserved.
      </p>

    </div>
  );
}

export default Login;
