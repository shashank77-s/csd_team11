import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = ({ setIsLoggedIn, setUserType }) => {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState('member');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMemberLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/members/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `phone=${formData.phone}`
      });
      
      if (response.ok) {
        const token = await response.text();
        localStorage.setItem('jwtToken', token);
        localStorage.setItem('userType', 'member');
        setUserType('member');
        setIsLoggedIn(true);
        navigate('/dashboard');
      } else {
        alert('Member not found. Please register first.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `username=${formData.username}&password=${formData.password}`
      });
      
      if (response.ok) {
        const token = await response.text();
        localStorage.setItem('jwtToken', token);
        localStorage.setItem('userType', 'admin');
        setUserType('admin');
        setIsLoggedIn(true);
        navigate('/dashboard');
      } else {
        alert('Invalid admin credentials.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h2>🎮 Gaming Club Login</h2>
          <p>Welcome back! Please sign in to continue.</p>
        </div>
        
        <div className="login-tabs">
          <button 
            className={`tab ${loginType === 'member' ? 'active' : ''}`}
            onClick={() => setLoginType('member')}
          >
            👤 Member
          </button>
          <button 
            className={`tab ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => setLoginType('admin')}
          >
            🔧 Admin
          </button>
        </div>

        <form onSubmit={loginType === 'member' ? handleMemberLogin : handleAdminLogin} className="login-form">
          {loginType === 'member' ? (
            <div className="form-group">
              <label>📱 Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                required
              />
            </div>
          ) : (
            <>
              <div className="form-group">
                <label>👤 Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter username"
                  required
                />
              </div>
              <div className="form-group">
                <label>🔒 Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter password"
                  required
                />
              </div>
            </>
          )}
          <button type="submit" className="login-btn">
            {loginType === 'member' ? '🎮 Login as Member' : '🔧 Login as Admin'}
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <a href="/" className="signup-link">Sign up here</a></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;