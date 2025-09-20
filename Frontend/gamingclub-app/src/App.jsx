import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import Dashboard from './Dashboard';
import MembersPage from './MembersPage';
import GamesPage from './GamesPage';
import Navbar from './Navbar';
import TransactionsPage from './TransactionsPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    const type = localStorage.getItem('userType');
    if (token && type) {
      setIsLoggedIn(true);
      setUserType(type);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('userType');
    setIsLoggedIn(false);
    setUserType(null);
  };

  return (
    <Router>
      {isLoggedIn && <Navbar setIsLoggedIn={handleLogout} userType={userType} />}
      <Routes>
        <Route path="/" element={<HomePage setIsLoggedIn={setIsLoggedIn} setUserType={setUserType} />} />
        <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage setIsLoggedIn={setIsLoggedIn} setUserType={setUserType} />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard userType={userType} /> : <Navigate to="/" />} />
        <Route path="/members" element={isLoggedIn ? <MembersPage userType={userType} /> : <Navigate to="/" />} />
        <Route path="/games" element={isLoggedIn ? <GamesPage userType={userType} /> : <Navigate to="/" />} />
        <Route path="/transactions" element={isLoggedIn ? <TransactionsPage userType={userType} /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;