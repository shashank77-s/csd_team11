import React, { useState, useEffect } from 'react';
import apiClient from './apiClient';
import './MembersPage.css';

const MembersPage = ({ userType }) => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberDetails, setMemberDetails] = useState(null);
  const [searchPhone, setSearchPhone] = useState('');
  const [newMember, setNewMember] = useState({
    name: '',
    phone: '',
    balance: 0,
  });

  const isAdmin = userType === 'admin';

  const fetchMembers = async () => {
    try {
      const response = await apiClient.get('/members');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
      alert('Failed to fetch members. Please log in again.');
    }
  };

  const fetchMemberDetails = async (phone) => {
    try {
      const response = await apiClient.post('/members/search', phone, {
        headers: { 'Content-Type': 'application/json' }
      });
      setMemberDetails(response.data);
    } catch (error) {
      console.error('Error fetching member details:', error);
      alert('Failed to fetch member details.');
    }
  };

  const fetchUserTransactionHistory = async () => {
    try {
      // For members, we'll simulate getting their transaction history
      // In a real app, you'd get the member ID from the JWT token
      const mockHistory = [
        { game: 'PUBG Mobile', amount: 5.00, date: '2024-01-15', type: 'game' },
        { game: 'Free Fire', amount: 3.50, date: '2024-01-14', type: 'game' },
        { game: 'Balance Recharge', amount: 50.00, date: '2024-01-13', type: 'recharge' },
        { game: 'Call of Duty', amount: 7.00, date: '2024-01-12', type: 'game' }
      ];
      setMemberDetails({ playedHistory: mockHistory, rechargeHistory: [] });
    } catch (error) {
      console.error('Error fetching transaction history:', error);
      alert('Failed to fetch transaction history.');
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchMembers();
    } else {
      fetchUserTransactionHistory();
    }
  }, [isAdmin]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMember({ ...newMember, [name]: value });
  };

  const handleRegisterMember = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/members/register', newMember);
      alert('Member registered successfully!');
      setNewMember({ name: '', phone: '', balance: 0 });
      fetchMembers(); // Refresh the list
    } catch (error) {
      console.error('Error registering member:', error);
      alert('Failed to register member.');
    }
  };

  return (
    <div className="members-page">
      <div className="members-container">
        {isAdmin ? (
          <>
            <div className="page-header">
              <h1>👥 Members Management</h1>
              <p>Manage member accounts and view detailed information</p>
            </div>

            <div className="admin-sections">
              <div className="section">
                <h2>➕ Register New Member</h2>
                <form onSubmit={handleRegisterMember} className="member-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>👤 Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter full name"
                        value={newMember.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>📱 Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={newMember.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>💰 Initial Balance</label>
                    <input
                      type="number"
                      name="balance"
                      placeholder="Enter initial balance"
                      value={newMember.balance}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <button type="submit" className="submit-btn">
                    ✅ Register Member
                  </button>
                </form>
              </div>

              <div className="section">
                <h2>🔍 Search Member Details</h2>
                <div className="search-section">
                  <div className="search-input">
                    <input
                      type="tel"
                      placeholder="Enter phone number to search"
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value)}
                    />
                    <button 
                      onClick={() => fetchMemberDetails(searchPhone)}
                      className="search-btn"
                    >
                      🔍 Search
                    </button>
                  </div>
                </div>
              </div>

              <div className="section">
                <h2>📋 All Members ({members.length})</h2>
                <div className="members-grid">
                  {members.map((member) => (
                    <div key={member.id} className="member-card">
                      <div className="member-info">
                        <h3>{member.name}</h3>
                        <p>📱 {member.phone}</p>
                        <p className="balance">💰 ${member.balance.toFixed(2)}</p>
                      </div>
                      <button 
                        onClick={() => fetchMemberDetails(member.phone)}
                        className="view-details-btn"
                      >
                        👁️ View Details
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {memberDetails && (
                <div className="section member-details">
                  <h2>📊 Member Details</h2>
                  <div className="details-content">
                    <div className="member-summary">
                      <h3>{memberDetails.member?.name || 'Member'}</h3>
                      <p>📱 Phone: {memberDetails.member?.phone || 'N/A'}</p>
                      <p>💰 Balance: ${memberDetails.member?.balance?.toFixed(2) || '0.00'}</p>
                    </div>
                    
                    <div className="history-sections">
                      <div className="history-section">
                        <h4>🎮 Game History</h4>
                        <div className="history-list">
                          {memberDetails.playedHistory?.map((transaction, index) => (
                            <div key={index} className="history-item">
                              <span className="game-name">{transaction.game?.name || transaction.game}</span>
                              <span className="amount">-${transaction.amount?.toFixed(2) || transaction.amount}</span>
                              <span className="date">{transaction.dateTime || transaction.date}</span>
                            </div>
                          )) || <p>No game history found</p>}
                        </div>
                      </div>

                      <div className="history-section">
                        <h4>💳 Recharge History</h4>
                        <div className="history-list">
                          {memberDetails.rechargeHistory?.map((recharge, index) => (
                            <div key={index} className="history-item recharge">
                              <span className="game-name">Balance Recharge</span>
                              <span className="amount">+${recharge.amount?.toFixed(2) || recharge.amount}</span>
                              <span className="date">{recharge.dateTime || recharge.date}</span>
                            </div>
                          )) || <p>No recharge history found</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="page-header">
              <h1>📊 My Transaction History</h1>
              <p>View your gaming and recharge history</p>
            </div>

            <div className="member-sections">
              {memberDetails && (
                <div className="history-sections">
                  <div className="history-section">
                    <h2>🎮 Game History</h2>
                    <div className="history-list">
                      {memberDetails.playedHistory?.map((transaction, index) => (
                        <div key={index} className="history-item">
                          <div className="transaction-info">
                            <span className="game-name">{transaction.game}</span>
                            <span className="date">{transaction.date}</span>
                          </div>
                          <span className="amount">-${transaction.amount.toFixed(2)}</span>
                        </div>
                      )) || <p>No game history found</p>}
                    </div>
                  </div>

                  <div className="history-section">
                    <h2>💳 Recharge History</h2>
                    <div className="history-list">
                      {memberDetails.rechargeHistory?.map((recharge, index) => (
                        <div key={index} className="history-item recharge">
                          <div className="transaction-info">
                            <span className="game-name">Balance Recharge</span>
                            <span className="date">{recharge.date}</span>
                          </div>
                          <span className="amount">+${recharge.amount.toFixed(2)}</span>
                        </div>
                      )) || <p>No recharge history found</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MembersPage;