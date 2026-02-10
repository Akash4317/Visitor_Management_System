/**
 * Visitor Pass Component
 * 
 * This component displays the digital visitor pass after approval.
 * Shows visitor details and allows checkout.
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VisitorAPI from '../services/api';
import './VisitorPass.css';

function VisitorPass() {
  const { id } = useParams(); // Get visitor ID from URL
  const navigate = useNavigate();

  const [visitor, setVisitor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Load visitor details when component mounts
   */
  useEffect(() => {
    loadVisitorDetails();
  }, [id]);

  /**
   * Load visitor details from API
   */
  const loadVisitorDetails = async () => {
    try {
      setLoading(true);
      const response = await VisitorAPI.getVisitor(id);
      
      if (response.success) {
        setVisitor(response.data);
        
        // If not approved, redirect to error page
        if (response.data.status !== 'Approved' && response.data.status !== 'Checked Out') {
          setError('This visitor pass is not yet approved');
        }
      } else {
        setError('Visitor not found');
      }
    } catch (err) {
      setError('Error loading visitor details');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle checkout
   */
  const handleCheckout = async () => {
    if (!window.confirm('Are you sure you want to check out?')) {
      return;
    }

    try {
      const response = await VisitorAPI.checkout(id);
      
      if (response.success) {
        alert('Checked out successfully!');
        loadVisitorDetails(); // Reload to show updated status
      } else {
        alert('Failed to checkout');
      }
    } catch (err) {
      alert('Error: ' + (err.message || 'Failed to checkout'));
    }
  };

  /**
   * Calculate visit validity end time
   */
  const getValidityEndTime = () => {
    if (!visitor || !visitor.entry_time) return 'N/A';
    
    const entryTime = new Date(visitor.entry_time);
    const validityEnd = new Date(entryTime.getTime() + visitor.expected_duration * 60 * 60 * 1000);
    
    return validityEnd.toLocaleString();
  };

  /**
   * Format date and time
   */
  const formatDateTime = (dateTime) => {
    if (!dateTime) return 'N/A';
    return new Date(dateTime).toLocaleString();
  };

  if (loading) {
    return (
      <div className="pass-container">
        <div className="loading">Loading visitor pass...</div>
      </div>
    );
  }

  if (error || !visitor) {
    return (
      <div className="pass-container">
        <div className="error-card">
          <h2>Error</h2>
          <p>{error || 'Visitor not found'}</p>
          <button onClick={() => navigate('/admin/visitors')} className="btn-back">
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pass-container">
      <div className="visitor-pass">
        {/* Header */}
        <div className="pass-header">
          <h1>VISITOR PASS</h1>
          <div className={`status-indicator ${visitor.status === 'Approved' ? 'active' : 'inactive'}`}>
            {visitor.status}
          </div>
        </div>

        {/* Visitor Details */}
        <div className="pass-body">
          <div className="pass-section">
            <div className="detail-row">
              <span className="detail-label">Pass ID:</span>
              <span className="detail-value">#{visitor.id}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Visitor Name:</span>
              <span className="detail-value">{visitor.full_name}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Mobile:</span>
              <span className="detail-value">{visitor.mobile}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Room Number:</span>
              <span className="detail-value">{visitor.room_number}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Visiting Guest:</span>
              <span className="detail-value">{visitor.visiting_guest_name}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Purpose:</span>
              <span className="detail-value">{visitor.purpose}</span>
            </div>
          </div>

          <div className="pass-section">
            <h3>Visit Information</h3>
            
            <div className="detail-row">
              <span className="detail-label">Entry Time:</span>
              <span className="detail-value">{formatDateTime(visitor.entry_time)}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Expected Duration:</span>
              <span className="detail-value">{visitor.expected_duration} hours</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Valid Until:</span>
              <span className="detail-value">{getValidityEndTime()}</span>
            </div>

            {visitor.exit_time && (
              <div className="detail-row">
                <span className="detail-label">Exit Time:</span>
                <span className="detail-value">{formatDateTime(visitor.exit_time)}</span>
              </div>
            )}
          </div>

          {/* Important Notice */}
          <div className="pass-notice">
            <strong>Note:</strong> This pass must be carried at all times during your visit. 
            Please check out before leaving the premises.
          </div>
        </div>

        {/* Footer with Actions */}
        <div className="pass-footer">
          {visitor.status === 'Approved' && (
            <button onClick={handleCheckout} className="btn-checkout">
              Check Out
            </button>
          )}
          
          {visitor.status === 'Checked Out' && (
            <div className="checked-out-message">
              ✓ Visitor has been checked out
            </div>
          )}

          <button onClick={() => navigate('/admin/visitors')} className="btn-back">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default VisitorPass;
