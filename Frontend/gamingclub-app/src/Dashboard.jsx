import React, { useState, useEffect } from 'react';
import apiClient from './apiClient';
import RechargeModal from './RechargeModal';
import './Dashboard.css';

const Dashboard = ({ userType }) => {
  const [dailyCollection, setDailyCollection] = useState(0);
  const [memberBalance, setMemberBalance] = useState(0);
  const [memberInfo, setMemberInfo] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [showRechargeModal, setShowRechargeModal] = useState(false);

  const isAdmin = userType === 'admin';
  const isMember = userType === 'member';

  useEffect(() => {
    if (isAdmin) {
      fetchDailyCollections();
    } else if (isMember) {
      fetchMemberData();
    }
  }, [userType]);

  const fetchDailyCollections = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await apiClient.get(`/collections/${today}`);
      setDailyCollection(response.data.amount);
    } catch (error) {
      console.error('Error fetching daily collections:', error);
      setDailyCollection(0);
    }
  };

  const fetchMemberData = async () => {
    try {
      // Get member info from token or phone
      const token = localStorage.getItem('jwtToken');
      // For now, we'll simulate member data
      setMemberBalance(150.50);
      setMemberInfo({ name: 'John Doe', phone: '+1234567890' });
      setRecentTransactions([
        { game: 'PUBG Mobile', amount: 5.00, date: '2024-01-15' },
        { game: 'Free Fire', amount: 3.50, date: '2024-01-14' },
        { game: 'Call of Duty', amount: 7.00, date: '2024-01-13' }
      ]);
    } catch (error) {
      console.error('Error fetching member data:', error);
    }
  };

  const handleRecharge = (amount) => {
    // Simulate recharge processing
    setMemberBalance(prev => prev + amount);
    
    // Add to recent transactions
    const newTransaction = {
      game: 'Balance Recharge',
      amount: amount,
      date: new Date().toISOString().split('T')[0]
    };
    setRecentTransactions(prev => [newTransaction, ...prev.slice(0, 4)]);
    
    alert(`✅ Recharge successful! $${amount.toFixed(2)} added to your balance.`);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {isAdmin && (
          <>
            <div className="dashboard-header">
              <h1>🔧 Admin Dashboard</h1>
              <p>Welcome to your gaming center's management panel!</p>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-content">
                  <h3>Today's Collection</h3>
                  <p className="stat-value">${dailyCollection.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-content">
                  <h3>Total Members</h3>
                  <p className="stat-value">1,234</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">🎮</div>
                <div className="stat-content">
                  <h3>Active Games</h3>
                  <p className="stat-value">15</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>Monthly Revenue</h3>
                  <p className="stat-value">$12,450</p>
                </div>
              </div>
            </div>
          </>
        )}

        {isMember && (
          <>
            <div className="dashboard-header">
              <h1>🎮 Member Portal</h1>
              <p>Welcome back, {memberInfo?.name || 'Gamer'}!</p>
            </div>
            
            <div className="member-dashboard">
              <div className="balance-card">
                <div className="balance-info">
                  <h2>💰 Current Balance</h2>
                  <p className="balance-amount">${memberBalance.toFixed(2)}</p>
                  <button className="recharge-btn" onClick={() => setShowRechargeModal(true)}>
                    💳 Recharge Now
                  </button>
                </div>
              </div>
              
              <div className="recent-activity">
                <h3>📊 Recent Activity</h3>
                <div className="transactions-list">
                  {recentTransactions.map((transaction, index) => (
                    <div key={index} className="transaction-item">
                      <div className="transaction-info">
                        <span className="game-name">{transaction.game}</span>
                        <span className="transaction-date">{transaction.date}</span>
                      </div>
                      <span className="transaction-amount">-${transaction.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        <div className="quick-actions">
          <h3>🚀 Quick Actions</h3>
          <div className="actions-grid">
            {isAdmin ? (
              <>
                <button className="action-btn" onClick={() => window.location.href = '/members'}>
                  👥 Manage Members
                </button>
                <button className="action-btn" onClick={() => window.location.href = '/games'}>
                  🎮 Manage Games
                </button>
                <button className="action-btn" onClick={() => window.location.href = '/transactions'}>
                  💰 View Transactions
                </button>
              </>
            ) : (
              <>
                <button className="action-btn" onClick={() => window.location.href = '/games'}>
                  🎮 Play Games
                </button>
                <button className="action-btn" onClick={() => setShowRechargeModal(true)}>
                  💳 Recharge Balance
                </button>
                <button className="action-btn" onClick={() => window.location.href = '/transactions'}>
                  📊 View History
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Recharge Modal */}
      {isMember && (
        <RechargeModal
          isOpen={showRechargeModal}
          onClose={() => setShowRechargeModal(false)}
          onRecharge={handleRecharge}
          currentBalance={memberBalance}
        />
      )}
    </div>
  );
};

export default Dashboard;