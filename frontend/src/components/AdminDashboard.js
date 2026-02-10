/**
 * Admin Dashboard Component
 * 
 * This component displays all visitors and allows admin to approve/reject them.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VisitorAPI from '../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();

  // State to store visitors list
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All'); // Filter by status

  /**
   * Load visitors when component mounts
   * useEffect runs after the component renders
   */
  useEffect(() => {
    loadVisitors();
  }, []); // Empty array means run once on mount

  /**
   * Load all visitors from API
   */
  const loadVisitors = async () => {
    try {
      setLoading(true);
      const response = await VisitorAPI.getAllVisitors();
      
      if (response.success) {
        setVisitors(response.data);
      } else {
        setError('Failed to load visitors');
      }
    } catch (err) {
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle approve action
   */
  const handleApprove = async (id) => {
    if (!window.confirm('Are you sure you want to approve this visitor?')) {
      return;
    }

    try {
      const response = await VisitorAPI.approve(id);
      
      if (response.success) {
        alert('Visitor approved successfully');
        loadVisitors(); // Reload the list
      } else {
        alert('Failed to approve visitor');
      }
    } catch (err) {
      alert('Error: ' + (err.message || 'Failed to approve'));
    }
  };

  /**
   * Handle reject action
   */
  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this visitor?')) {
      return;
    }

    try {
      const response = await VisitorAPI.reject(id);
      
      if (response.success) {
        alert('Visitor rejected');
        loadVisitors(); // Reload the list
      } else {
        alert('Failed to reject visitor');
      }
    } catch (err) {
      alert('Error: ' + (err.message || 'Failed to reject'));
    }
  };

  /**
   * Navigate to visitor pass
   */
  const viewPass = (id) => {
    navigate(`/visitor/pass/${id}`);
  };

  /**
   * Filter visitors based on selected status
   */
  const filteredVisitors = visitors.filter(visitor => {
    if (filter === 'All') return true;
    return visitor.status === filter;
  });

  /**
   * Get status badge color
   */
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'Approved':
        return 'status-approved';
      case 'Rejected':
        return 'status-rejected';
      case 'Checked Out':
        return 'status-checked-out';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading visitors...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Visitor Management Dashboard</h1>
        <p>Approve or reject visitor requests</p>
      </div>

      {/* Filter Buttons */}
      <div className="filter-section">
        <button
          className={filter === 'All' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('All')}
        >
          All ({visitors.length})
        </button>
        <button
          className={filter === 'Pending' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('Pending')}
        >
          Pending ({visitors.filter(v => v.status === 'Pending').length})
        </button>
        <button
          className={filter === 'Approved' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('Approved')}
        >
          Approved ({visitors.filter(v => v.status === 'Approved').length})
        </button>
        <button
          className={filter === 'Rejected' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('Rejected')}
        >
          Rejected ({visitors.filter(v => v.status === 'Rejected').length})
        </button>
        <button
          className={filter === 'Checked Out' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('Checked Out')}
        >
          Checked Out ({visitors.filter(v => v.status === 'Checked Out').length})
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Visitors Table */}
      <div className="visitors-table-container">
        {filteredVisitors.length === 0 ? (
          <div className="no-visitors">No visitors found</div>
        ) : (
          <table className="visitors-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Purpose</th>
                <th>Room</th>
                <th>Guest Name</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVisitors.map((visitor) => (
                <tr key={visitor.id}>
                  <td>{visitor.id}</td>
                  <td>{visitor.full_name}</td>
                  <td>{visitor.mobile}</td>
                  <td className="purpose-cell">{visitor.purpose}</td>
                  <td>{visitor.room_number}</td>
                  <td>{visitor.visiting_guest_name}</td>
                  <td>{visitor.expected_duration}h</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(visitor.status)}`}>
                      {visitor.status}
                    </span>
                  </td>
                  <td>{new Date(visitor.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      {visitor.status === 'Pending' && (
                        <>
                          <button
                            className="btn-approve"
                            onClick={() => handleApprove(visitor.id)}
                          >
                            Approve
                          </button>
                          <button
                            className="btn-reject"
                            onClick={() => handleReject(visitor.id)}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {visitor.status === 'Approved' && (
                        <button
                          className="btn-view"
                          onClick={() => viewPass(visitor.id)}
                        >
                          View Pass
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
