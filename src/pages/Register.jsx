
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './Register.css';

const API_URL = 'https://vervue.onrender.com';
function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed.');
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
    <div className="register-page">

      <div className="register-brand">
        <Link to="/" className="register-logo">
          <img src={vervueMark} alt="VERVUE logo" />
          <span>VERVUE</span>
        </Link>
        <p>
          Know Your Skills. Ace Your Interview.<br />
          Shape Your Career.
        </p>
      </div>

      <div className="register-container">

        <div className="register-heading">
          <span className="register-tag">START YOUR JOURNEY</span>
          <h1>Create Your <span>Account</span></h1>
          <p>Take the first step towards shaping your career.</p>
        </div>

        <form onSubmit={handleRegister}>

          <label htmlFor="fullname">Full Name</label>
          <input
            type="text"
            id="fullname"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="reg-email">Email Address</label>
          <input
            type="email"
            id="reg-email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="reg-password">Password</label>
          <input
            type="password"
            id="reg-password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength="8"
            required
          />

          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            type="password"
            id="confirm-password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            minLength="8"
            required
          />

          {error && (
            <p className="auth-error" role="alert">{error}</p>
          )}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <span>→</span>}
          </button>

        </form>

        <p className="register-login-prompt">
          Already have an account?
          <Link to="/login"> Log In</Link>
        </p>

      </div>

      <p className="register-footer">
        © 2026 VERVUE. All rights reserved.
      </p>

    </div>
  );
}

export default Register;
