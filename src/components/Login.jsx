import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }
    // simple client-side 'auth' for demo
    if (email === 'sravanikurella3@gmail.com' && password === 'sravani') {
      onLogin({ redirect: 'home' });
    } else {
      setError('Invalid credentials. Try user@example.com / password');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-sub">Sign in to book your appointments</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />
          {error && <div className="login-error">{error}</div>}
          <button className="login-btn" type="submit">Sign In</button>
        </form>
        <div className="login-note">Use <b>sravanikurella3@gmail.com</b> / <b>sravani</b></div>
      </div>
    </div>
  );
};

export default Login;
