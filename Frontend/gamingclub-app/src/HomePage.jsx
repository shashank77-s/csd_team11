import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = ({ setIsLoggedIn, setUserType }) => {
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [loginType, setLoginType] = useState('member'); // 'member' or 'admin'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    username: '',
    password: ''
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
        setIsLoggedIn(true);
        setUserType('member');
        navigate('/dashboard');
      } else {
        const errorText = await response.text();
        alert(`Login failed: ${errorText}`);
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please check if the backend server is running.');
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
        setIsLoggedIn(true);
        setUserType('admin');
        navigate('/dashboard');
      } else {
        const errorText = await response.text();
        alert(`Login failed: ${errorText}`);
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please check if the backend server is running.');
    }
  };

  const handleMemberSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/members/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone
        })
      });
      
      if (response.ok) {
        alert('Registration successful! You can now login.');
        setShowSignupModal(false);
        setFormData({ name: '', phone: '', username: '', password: '' });
      } else {
        alert('Registration failed. Phone number might already exist.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    }
  };

  const handleAdminSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/admin/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });
      
      if (response.ok) {
        alert('Admin registration successful! You can now login.');
        setShowSignupModal(false);
        setFormData({ name: '', phone: '', username: '', password: '' });
      } else {
        alert('Registration failed. Username might already exist.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Gaming Club</h1>
          <p className="hero-subtitle">Your ultimate destination for gaming entertainment</p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => {
                setLoginType('member');
                setShowLoginModal(true);
              }}
            >
              Member Login
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => {
                setLoginType('admin');
                setShowLoginModal(true);
              }}
            >
              Admin Login
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => setShowSignupModal(true)}
            >
              Sign Up
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="gaming-illustration">
            <div className="game-controller">🎮</div>
            <div className="floating-elements">
              <div className="element element-1">⚡</div>
              <div className="element element-2">🏆</div>
              <div className="element element-3">🎯</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Gaming Club?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3>Premium Games</h3>
              <p>Access to the latest and most popular games with high-quality graphics and gameplay.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Easy Recharge</h3>
              <p>Quick and secure balance recharge system for uninterrupted gaming sessions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Track Progress</h3>
              <p>Monitor your gaming history, transactions, and achievements in real-time.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Platform</h3>
              <p>Your data and transactions are protected with enterprise-grade security.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{loginType === 'member' ? 'Member Login' : 'Admin Login'}</h2>
              <button 
                className="close-btn"
                onClick={() => setShowLoginModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="test-credentials">
                <p><strong>Test Credentials:</strong></p>
                {loginType === 'member' ? (
                  <p>👤 Member: Phone - 1234567890</p>
                ) : (
                  <p>🔧 Admin: Username - admin, Password - admin123</p>
                )}
              </div>
              <form onSubmit={loginType === 'member' ? handleMemberLogin : handleAdminLogin}>
                {loginType === 'member' ? (
                  <div className="form-group">
                    <label>Phone Number</label>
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
                      <label>Username</label>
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
                      <label>Password</label>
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
                <button type="submit" className="btn btn-primary full-width">
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="modal-overlay" onClick={() => setShowSignupModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Sign Up</h2>
              <button 
                className="close-btn"
                onClick={() => setShowSignupModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="signup-tabs">
                <button 
                  className={`tab ${loginType === 'member' ? 'active' : ''}`}
                  onClick={() => setLoginType('member')}
                >
                  Member
                </button>
                <button 
                  className={`tab ${loginType === 'admin' ? 'active' : ''}`}
                  onClick={() => setLoginType('admin')}
                >
                  Admin
                </button>
              </div>
              <form onSubmit={loginType === 'member' ? handleMemberSignup : handleAdminSignup}>
                {loginType === 'member' ? (
                  <>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="form-group">
                      <label>Username</label>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Choose a username"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Password</label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Choose a password"
                        required
                      />
                    </div>
                  </>
                )}
                <button type="submit" className="btn btn-primary full-width">
                  Sign Up
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;

