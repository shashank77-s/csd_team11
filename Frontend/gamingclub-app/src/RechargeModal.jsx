import React, { useState } from 'react';
import './RechargeModal.css';

const RechargeModal = ({ isOpen, onClose, onRecharge, currentBalance }) => {
  const [amount, setAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const quickAmounts = [10, 25, 50, 100, 200, 500];

  const handleAmountSelect = (value) => {
    setSelectedAmount(value);
    setAmount(value.toString());
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    setSelectedAmount(null);
  };

  const handleRecharge = async (e) => {
    e.preventDefault();
    const rechargeAmount = parseFloat(amount);
    
    if (!rechargeAmount || rechargeAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (rechargeAmount > 1000) {
      alert('Maximum recharge amount is $1000');
      return;
    }

    setIsProcessing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Call the parent component's recharge function
      onRecharge(rechargeAmount);
      
      // Reset form
      setAmount('');
      setSelectedAmount(null);
      onClose();
    } catch (error) {
      alert('Recharge failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    if (!isProcessing) {
      setAmount('');
      setSelectedAmount(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="recharge-modal-overlay" onClick={handleClose}>
      <div className="recharge-modal" onClick={(e) => e.stopPropagation()}>
        <div className="recharge-header">
          <h2>💳 Recharge Balance</h2>
          <button 
            className="close-btn"
            onClick={handleClose}
            disabled={isProcessing}
          >
            ×
          </button>
        </div>

        <div className="recharge-content">
          <div className="current-balance">
            <span className="balance-label">Current Balance:</span>
            <span className="balance-amount">${currentBalance.toFixed(2)}</span>
          </div>

          <form onSubmit={handleRecharge} className="recharge-form">
            <div className="amount-section">
              <label className="amount-label">Select or Enter Amount</label>
              
              <div className="quick-amounts">
                {quickAmounts.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`quick-amount-btn ${selectedAmount === value ? 'selected' : ''}`}
                    onClick={() => handleAmountSelect(value)}
                    disabled={isProcessing}
                  >
                    ${value}
                  </button>
                ))}
              </div>

              <div className="custom-amount">
                <input
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder="Enter custom amount"
                  min="1"
                  max="1000"
                  step="0.01"
                  disabled={isProcessing}
                  required
                />
                <span className="currency">USD</span>
              </div>
            </div>

            <div className="recharge-summary">
              <div className="summary-row">
                <span>Current Balance:</span>
                <span>${currentBalance.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Recharge Amount:</span>
                <span>${amount ? parseFloat(amount).toFixed(2) : '0.00'}</span>
              </div>
              <div className="summary-row total">
                <span>New Balance:</span>
                <span>${(currentBalance + (amount ? parseFloat(amount) : 0)).toFixed(2)}</span>
              </div>
            </div>

            <div className="recharge-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={handleClose}
                disabled={isProcessing}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="recharge-btn"
                disabled={isProcessing || !amount || parseFloat(amount) <= 0}
              >
                {isProcessing ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    💳 Recharge ${amount || '0.00'}
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="recharge-info">
            <p>💡 Recharge your balance to play games instantly!</p>
            <p>🔒 All transactions are secure and encrypted.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RechargeModal;

