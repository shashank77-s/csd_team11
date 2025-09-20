import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ setIsLoggedIn, userType }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn();
    navigate('/');
  };

  const isAdmin = userType === 'admin';
  const isMember = userType === 'member';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>🎮 Gaming Club</h1>
        <span className="user-type">
          {isAdmin ? 'Admin Panel' : isMember ? 'Member Portal' : ''}
        </span>
      </div>
      <div className="navbar-links">
        <Link to="/dashboard" className="nav-link">
          🏠 Dashboard
        </Link>
        {isAdmin && (
          <>
            <Link to="/members" className="nav-link">
              👥 Members
            </Link>
            <Link to="/games" className="nav-link">
              🎮 Games
            </Link>
            <Link to="/transactions" className="nav-link">
              💰 Transactions
            </Link>
          </>
        )}
        {isMember && (
          <>
            <Link to="/games" className="nav-link">
              🎮 Play Games
            </Link>
            <Link to="/transactions" className="nav-link">
              📊 My History
            </Link>
          </>
        )}
        <button onClick={handleLogout} className="logout-btn">
          🚪 Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;