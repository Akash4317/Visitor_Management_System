/**
 * Main App Component
 * 
 * This is the root component of the React application.
 * It sets up routing (navigation between different pages).
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import VisitorRegistration from './components/VisitorRegistration';
import AdminDashboard from './components/AdminDashboard';
import VisitorPass from './components/VisitorPass';
import QRCodePage from './components/QRCodePage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              🏨 Visitor Management
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  QR Code
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/visitor/register" className="nav-link">
                  Register
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/visitors" className="nav-link">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Routes - Different pages of the application */}
        <Routes>
          {/* Home page - QR Code */}
          <Route path="/" element={<QRCodePage />} />
          
          {/* Visitor registration form */}
          <Route path="/visitor/register" element={<VisitorRegistration />} />
          
          {/* Admin dashboard */}
          <Route path="/admin/visitors" element={<AdminDashboard />} />
          
          {/* Visitor pass - dynamic route with ID */}
          <Route path="/visitor/pass/:id" element={<VisitorPass />} />
          
          {/* Registration success page */}
          <Route path="/registration-success" element={<RegistrationSuccess />} />
          
          {/* 404 - Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

/**
 * Registration Success Component
 */
function RegistrationSuccess() {
  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Registration Successful!</h1>
        <p>Your registration has been submitted successfully.</p>
        <p>Please wait for approval from the hotel staff.</p>
        <Link to="/visitor/register" className="btn-new">
          Register Another Visitor
        </Link>
      </div>
    </div>
  );
}

/**
 * 404 Not Found Component
 */
function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-card">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-home">
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default App;
