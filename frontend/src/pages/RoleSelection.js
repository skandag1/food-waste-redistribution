import React from 'react';
import { Link } from 'react-router-dom';

function RoleSelection() {
  return (
    <>
      <div className="bg-animated" />

      <nav className="navbar">
        <div className="navbar-brand"><span>🍱</span> FoodShare</div>
        <Link to="/">← Home</Link>
      </nav>

      <div className="page-wrapper">
        <div style={{ textAlign: 'center', paddingTop: '30px' }}>
          <p className="hero-tag" style={{ display: 'inline-block' }}>Step 1 of 1</p>
          <h1 className="page-heading" style={{ fontSize: '2.2rem', marginBottom: '10px', WebkitTextFillColor: 'unset', background: 'none', color: '#e8f5e9' }}>
            Who are you?
          </h1>
          <p style={{ color: '#546e7a', fontSize: '1rem', marginBottom: '0' }}>
            Select your role to continue
          </p>
        </div>

        <div className="role-grid">
          <Link to="/donor" className="role-card">
            <div className="r-icon">🍽️</div>
            <h3>I am a Donor</h3>
            <p>I have surplus food from a hotel, restaurant, or home and want to donate it to those in need.</p>
            <div className="arrow">→</div>
          </Link>

          <Link to="/receiver" className="role-card">
            <div className="r-icon">
              <img src="/receiver_icon.png" alt="Receiver" style={{ width: '44px', height: '44px', objectFit: 'contain' }} />
            </div>
            <h3>I am a Receiver</h3>
            <p>I am looking for available food donations and would like to place a request.</p>
            <div className="arrow">→</div>
          </Link>
        </div>
      </div>

      <footer className="footer">
        FoodShare — Food Waste Redistribution System © {new Date().getFullYear()} | MCA Academic Project
      </footer>
    </>
  );
}

export default RoleSelection;
