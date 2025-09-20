import React, { useState, useEffect } from 'react';
import apiClient from './apiClient';
import './TransactionsPage.css';

const TransactionsPage = ({ userType }) => {
  const [memberId, setMemberId] = useState('');
  const [gameId, setGameId] = useState('');
  const [updateMemberId, setUpdateMemberId] = useState('');
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [transactionHistory, setTransactionHistory] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [games, setGames] = useState([]);
  const [members, setMembers] = useState([]);

  const isAdmin = userType === 'admin';

  const fetchUserTransactionHistory = async () => {
    try {
      // Simulate fetching user's transaction history
      const mockHistory = [
        { 
          id: '1', 
          game: 'PUBG Mobile', 
          amount: 5.00, 
          date: '2024-01-15', 
          type: 'game',
          status: 'completed'
        },
        { 
          id: '2', 
          game: 'Free Fire', 
          amount: 3.50, 
          date: '2024-01-14', 
          type: 'game',
          status: 'completed'
        },
        { 
          id: '3', 
          game: 'Balance Recharge', 
          amount: 50.00, 
          date: '2024-01-13', 
          type: 'recharge',
          status: 'completed'
        },
        { 
          id: '4', 
          game: 'Call of Duty', 
          amount: 7.00, 
          date: '2024-01-12', 
          type: 'game',
          status: 'completed'
        }
      ];
      setTransactionHistory(mockHistory);
    } catch (error) {
      console.error('Error fetching transaction history:', error);
      alert('Failed to fetch transaction history.');
    }
  };

  const fetchAllTransactions = async () => {
    try {
      // Simulate fetching all transactions for admin
      const mockAllTransactions = [
        { 
          id: '1', 
          memberName: 'John Doe', 
          memberPhone: '1234567890',
          game: 'PUBG Mobile', 
          amount: 5.00, 
          date: '2024-01-15', 
          type: 'game',
          status: 'completed'
        },
        { 
          id: '2', 
          memberName: 'Jane Smith', 
          memberPhone: '0987654321',
          game: 'Free Fire', 
          amount: 3.50, 
          date: '2024-01-14', 
          type: 'game',
          status: 'completed'
        },
        { 
          id: '3', 
          memberName: 'John Doe', 
          memberPhone: '1234567890',
          game: 'Balance Recharge', 
          amount: 50.00, 
          date: '2024-01-13', 
          type: 'recharge',
          status: 'completed'
        }
      ];
      setAllTransactions(mockAllTransactions);
    } catch (error) {
      console.error('Error fetching all transactions:', error);
      alert('Failed to fetch all transactions.');
    }
  };

  const fetchGames = async () => {
    try {
      const response = await apiClient.get('/games');
      setGames(response.data);
    } catch (error) {
      console.error('Error fetching games:', error);
    }
  };

  const fetchMembers = async () => {
    try {
      const response = await apiClient.get('/members');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAllTransactions();
      fetchGames();
      fetchMembers();
    } else {
      fetchUserTransactionHistory();
    }
  }, [isAdmin]);

  const handleRecordGamePlay = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/transactions', null, {
        params: { memberId, gameId },
      });
      alert('Game play recorded successfully!');
      setMemberId('');
      setGameId('');
      fetchAllTransactions(); // Refresh the list
    } catch (error) {
      console.error('Error recording game play:', error);
      alert('Failed to record game play. Check IDs or balance.');
    }
  };

  const handleUpdateBalance = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put(
        `/members/${updateMemberId}/update-balance`,
        parseFloat(rechargeAmount),
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );
      alert('Balance updated successfully!');
      setUpdateMemberId('');
      setRechargeAmount('');
      fetchAllTransactions(); // Refresh the list
    } catch (error) {
      console.error('Error updating balance:', error);
      alert('Failed to update balance. Check ID.');
    }
  };

  return (
    <div className="transactions-page">
      <div className="transactions-container">
        {isAdmin ? (
          <>
            <div className="page-header">
              <h1>💰 Transactions Management</h1>
              <p>Manage and monitor all system transactions</p>
            </div>

            <div className="admin-sections">
              <div className="section">
                <h2>🎮 Record Game Play</h2>
                <form onSubmit={handleRecordGamePlay} className="transaction-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>👤 Select Member</label>
                      <select
                        value={memberId}
                        onChange={(e) => setMemberId(e.target.value)}
                        required
                      >
                        <option value="">Choose a member</option>
                        {members.map((member) => (
                          <option key={member.id} value={member.id}>
                            {member.name} - {member.phone}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>🎮 Select Game</label>
                      <select
                        value={gameId}
                        onChange={(e) => setGameId(e.target.value)}
                        required
                      >
                        <option value="">Choose a game</option>
                        {games.map((game) => (
                          <option key={game.id} value={game.id}>
                            {game.name} - ${game.price}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="submit-btn">
                    ✅ Record Game Play
                  </button>
                </form>
              </div>

              <div className="section">
                <h2>💳 Update Member Balance</h2>
                <form onSubmit={handleUpdateBalance} className="transaction-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>👤 Select Member</label>
                      <select
                        value={updateMemberId}
                        onChange={(e) => setUpdateMemberId(e.target.value)}
                        required
                      >
                        <option value="">Choose a member</option>
                        {members.map((member) => (
                          <option key={member.id} value={member.id}>
                            {member.name} - {member.phone}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>💰 Recharge Amount</label>
                      <input
                        type="number"
                        placeholder="Enter recharge amount"
                        value={rechargeAmount}
                        onChange={(e) => setRechargeAmount(e.target.value)}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>
                  <button type="submit" className="submit-btn recharge">
                    💳 Update Balance
                  </button>
                </form>
              </div>

              <div className="section">
                <h2>📊 All Transactions ({allTransactions.length})</h2>
                <div className="transactions-table">
                  <div className="table-header">
                    <div>Member</div>
                    <div>Game/Type</div>
                    <div>Amount</div>
                    <div>Date</div>
                    <div>Status</div>
                  </div>
                  {allTransactions.map((transaction) => (
                    <div key={transaction.id} className="table-row">
                      <div className="member-info">
                        <div className="member-name">{transaction.memberName}</div>
                        <div className="member-phone">{transaction.memberPhone}</div>
                      </div>
                      <div className="game-info">
                        <span className={`game-type ${transaction.type}`}>
                          {transaction.type === 'recharge' ? '💳' : '🎮'}
                        </span>
                        {transaction.game}
                      </div>
                      <div className={`amount ${transaction.type}`}>
                        {transaction.type === 'recharge' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </div>
                      <div className="date">{transaction.date}</div>
                      <div className="status">
                        <span className={`status-badge ${transaction.status}`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="page-header">
              <h1>📊 My Transaction History</h1>
              <p>View your gaming and recharge history</p>
            </div>

            <div className="member-sections">
              <div className="section">
                <h2>🎮 Game Transactions</h2>
                <div className="transactions-list">
                  {transactionHistory.filter(t => t.type === 'game').map((transaction) => (
                    <div key={transaction.id} className="transaction-item game">
                      <div className="transaction-info">
                        <span className="game-name">{transaction.game}</span>
                        <span className="date">{transaction.date}</span>
                      </div>
                      <div className="transaction-amount">
                        -${transaction.amount.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section">
                <h2>💳 Recharge Transactions</h2>
                <div className="transactions-list">
                  {transactionHistory.filter(t => t.type === 'recharge').map((transaction) => (
                    <div key={transaction.id} className="transaction-item recharge">
                      <div className="transaction-info">
                        <span className="game-name">{transaction.game}</span>
                        <span className="date">{transaction.date}</span>
                      </div>
                      <div className="transaction-amount">
                        +${transaction.amount.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section">
                <h2>📈 Transaction Summary</h2>
                <div className="summary-cards">
                  <div className="summary-card">
                    <h3>Total Spent</h3>
                    <p className="amount spent">
                      ${transactionHistory.filter(t => t.type === 'game').reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="summary-card">
                    <h3>Total Recharged</h3>
                    <p className="amount recharged">
                      ${transactionHistory.filter(t => t.type === 'recharge').reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="summary-card">
                    <h3>Games Played</h3>
                    <p className="count">
                      {transactionHistory.filter(t => t.type === 'game').length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TransactionsPage;