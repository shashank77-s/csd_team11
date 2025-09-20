import React, { useState, useEffect } from 'react';
import apiClient from './apiClient';
import RechargeModal from './RechargeModal';
import './GamesPage.css';

const GamesPage = ({ userType }) => {
  const [games, setGames] = useState([]);
  const [newGame, setNewGame] = useState({
    name: '',
    price: '',
    description: '',
  });
  const [memberBalance, setMemberBalance] = useState(150.50);
  const [showAddGameForm, setShowAddGameForm] = useState(false);
  const [showRechargeModal, setShowRechargeModal] = useState(false);

  const isAdmin = userType === 'admin';
  const isMember = userType === 'member';

  const fetchGames = async () => {
    try {
      const response = await apiClient.get('/games');
      setGames(response.data);
    } catch (error) {
      console.error('Error fetching games:', error);
      alert('Failed to fetch games. Please log in again.');
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewGame({ ...newGame, [name]: value });
  };

  const handleAddGame = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/games', newGame);
      alert('Game added successfully!');
      setNewGame({ name: '', price: '', description: '' });
      setShowAddGameForm(false);
      fetchGames(); // Refresh the list
    } catch (error) {
      console.error('Error adding game:', error);
      alert('Failed to add game.');
    }
  };

  const handlePlayGame = (game) => {
    if (memberBalance >= game.price) {
      const confirmPlay = window.confirm(
        `Play "${game.name}" for $${game.price}?\n\nYour current balance: $${memberBalance.toFixed(2)}`
      );
      if (confirmPlay) {
        // Simulate game play
        setMemberBalance(prev => prev - game.price);
        alert(`🎮 Starting ${game.name}!\nEnjoy your game!`);
      }
    } else {
      const recharge = window.confirm(
        `Insufficient balance! You need $${game.price} to play this game.\nYour current balance: $${memberBalance.toFixed(2)}\n\nWould you like to recharge your balance?`
      );
      if (recharge) {
        setShowRechargeModal(true);
      }
    }
  };

  const handleRecharge = (amount) => {
    setMemberBalance(prev => prev + amount);
    alert(`✅ Recharge successful! $${amount.toFixed(2)} added to your balance.`);
  };

  return (
    <div className="games-page">
      <div className="games-container">
        <div className="games-header">
          <h1>
            {isAdmin ? '🎮 Games Management' : '🎮 Play Games'}
          </h1>
          <p>
            {isAdmin 
              ? 'Manage your gaming center\'s game library' 
              : (
                <span>
                  Your balance: ${memberBalance.toFixed(2)} 
                  <button 
                    className="quick-recharge-btn"
                    onClick={() => setShowRechargeModal(true)}
                  >
                    💳 Recharge
                  </button>
                </span>
              )
            }
          </p>
        </div>

        {isAdmin && (
          <div className="admin-section">
            <div className="section-header">
              <h2>Add New Game</h2>
              <button 
                className="toggle-btn"
                onClick={() => setShowAddGameForm(!showAddGameForm)}
              >
                {showAddGameForm ? '❌ Cancel' : '➕ Add Game'}
              </button>
            </div>

            {showAddGameForm && (
              <form onSubmit={handleAddGame} className="add-game-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>🎮 Game Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter game name"
                      value={newGame.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>💰 Price</label>
                    <input
                      type="number"
                      name="price"
                      placeholder="Enter price"
                      value={newGame.price}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>📝 Description</label>
                  <textarea
                    name="description"
                    placeholder="Enter game description"
                    value={newGame.description}
                    onChange={handleInputChange}
                    required
                    rows="3"
                  />
                </div>
                <button type="submit" className="submit-btn">
                  ✅ Add Game
                </button>
              </form>
            )}
          </div>
        )}

        <div className="games-section">
          <h2>
            {isAdmin ? '📚 All Games' : '🎯 Available Games'}
          </h2>
          
          {games.length === 0 ? (
            <div className="no-games">
              <p>No games available yet.</p>
              {isAdmin && (
                <button 
                  className="add-first-game-btn"
                  onClick={() => setShowAddGameForm(true)}
                >
                  ➕ Add Your First Game
                </button>
              )}
            </div>
          ) : (
            <div className="games-grid">
              {games.map((game) => (
                <div key={game.id} className="game-card">
                  <div className="game-header">
                    <h3>{game.name}</h3>
                    <span className="game-price">${game.price}</span>
                  </div>
                  <p className="game-description">{game.description}</p>
                  <div className="game-actions">
                    {isAdmin ? (
                      <div className="admin-actions">
                        <span className="game-id">ID: {game.id}</span>
                      </div>
                    ) : (
                      <button 
                        className={`play-btn ${memberBalance >= game.price ? 'enabled' : 'disabled'}`}
                        onClick={() => handlePlayGame(game)}
                        disabled={memberBalance < game.price}
                      >
                        {memberBalance >= game.price ? '🎮 Play Now' : '💰 Insufficient Balance'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recharge Modal for Members */}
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

export default GamesPage;