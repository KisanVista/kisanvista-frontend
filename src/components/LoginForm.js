import React, { useState } from 'react';
import axios from 'axios';

// 1. Accept onLoginSuccess as a prop
const LoginForm = (props) => {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedInput, setFocusedInput] = useState('');

  // Define common styles for consistency with RegistrationForm
  const fieldBaseStyle = {
    width: '100%',
    padding: '12px 10px',
    border: '1px solid #bbb',
    borderRadius: '6px',
    fontSize: '1em',
    outlineColor: '#257341',
    boxSizing: 'border-box',
    marginBottom: '18px',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const baseGreen = '#257341';
  const darkerGreen = '#1e5c2c';
  const disabledColor = '#9ccc9c';

  const spinnerStyle = {
    display: 'inline-block',
    width: '16px',
    height: '16px',
    border: '2px solid #fff',
    borderTop: '2px solid transparent',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginLeft: '8px',
    verticalAlign: 'middle',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    if (!/^\d{10}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        mobile,
        password,
      });
      // If login is successful, response.data.token and response.data.user exist
      const { token, user } = response.data;

      // Store token & user in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // 4. Call the onLoginSuccess handler passed as a prop
      if (props.onLoginSuccess) {
        props.onLoginSuccess(user);
      }

      setError('');
      // Optionally reset form
      setMobile('');
      setPassword('');

    } catch (err) {
      setError(
        err.response?.data?.error || 'Login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex', flexDirection: 'column',
      minWidth: 280, // Keep minWidth for the form itself
    }}>
      <label style={{ fontWeight: 500, color: '#444' }}>Mobile Number:</label>
      <input
        type="text"
        value={mobile}
        maxLength={10}
        onChange={(e) => setMobile(e.target.value.replace(/\D/, ''))}
        onFocus={() => setFocusedInput('mobile')}
        onBlur={() => setFocusedInput('')}
        placeholder="Enter 10 digit mobile number"
        style={{
          ...fieldBaseStyle,
          borderColor: focusedInput === 'mobile' ? baseGreen : '#bbb',
          boxShadow: focusedInput === 'mobile' ? '0 0 5px rgba(37, 115, 65, 0.6)' : 'none',
        }}
      />

      <label style={{ fontWeight: 500, color: '#444' }}>Password:</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onFocus={() => setFocusedInput('password')}
        onBlur={() => setFocusedInput('')}
        placeholder="Enter your password"
        style={{
          ...fieldBaseStyle,
          borderColor: focusedInput === 'password' ? baseGreen : '#bbb',
          boxShadow: focusedInput === 'password' ? '0 0 5px rgba(37, 115, 65, 0.6)' : 'none',
        }}
      />

      <button
        type="submit"
        disabled={loading}
        style={{
          backgroundColor: loading ? disabledColor : baseGreen,
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          padding: '12px',
          fontSize: '1em',
          fontWeight: 600,
          letterSpacing: 1,
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'background-color 0.3s ease',
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            e.currentTarget.style.backgroundColor = darkerGreen;
          }
        }}
        onMouseLeave={(e) => {
          if (!loading) {
            e.currentTarget.style.backgroundColor = baseGreen;
          }
        }}
      >
        {loading ? (
          <>
            Logging in...
            <div style={spinnerStyle}></div>
          </>
        ) : 'Login'}
      </button>
      {error && <div style={{ color: 'red', marginTop: 14, textAlign: 'center', fontWeight: 500 }}>{error}</div>}
    </form>
  );
};

export default LoginForm;