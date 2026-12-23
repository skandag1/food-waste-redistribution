import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <div className="bg-animated" />

      <nav className="navbar">
        <div className="navbar-brand">
          <span>🍱</span> FoodShare
        </div>
        <Link to="/role">Get Started →</Link>
      </nav>

      <div className="page-wrapper">
        <div className="hero">
          <div className="hero-tag">🌿 Zero Hunger Initiative</div>
          <h1>
            Reduce Waste.<br />
            <span className="grad">Feed Someone Today.</span>
          </h1>
          <p>
            A smart platform connecting food donors — hotels, restaurants, and
            individuals — with people who need food. Together, we eliminate
            waste and fight hunger.
          </p>
          <Link to="/role" className="btn btn-glow" style={{ fontSize: '1rem', padding: '14px 36px' }}>
            Get Started →
          </Link>
        </div>

        <div className="features-grid">
          <div className="feature-card" style={{ animationDelay: '0.1s' }}>
            <div className="f-icon">🍽️</div>
            <h3>Donate Food</h3>
            <p>List surplus food from hotels, restaurants, or your home for those in need.</p>
          </div>
          <div className="feature-card" style={{ animationDelay: '0.2s' }}>
            <div className="f-icon">
              <img src="/receiver_icon.png" alt="Request Food" style={{ width: '52px', height: '52px', objectFit: 'contain' }} />
            </div>
            <h3>Request Food</h3>
            <p>Browse available donations and submit a request with a single click.</p>
          </div>
          <div className="feature-card" style={{ animationDelay: '0.3s' }}>
            <div className="f-icon">📋</div>
            <h3>FIFO Queue</h3>
            <p>Requests are managed fairly using a First-In First-Out queue system.</p>
          </div>
        </div>

        <div className="how-card">
          <h2>How It Works</h2>
          <p className="subtitle">Three simple steps to get started</p>
          <div className="how-steps">
            <div className="how-step">
              <div className="step-num">1</div>
              <div className="step-text">
                <strong>Select Your Role</strong>
                <span>Are you a Donor or a Receiver?</span>
              </div>
            </div>
            <div className="how-step">
              <div className="step-num">2</div>
              <div className="step-text">
                <strong>Donors Add Food</strong>
                <span>Fill in food name, quantity, and expiry date.</span>
              </div>
            </div>
            <div className="how-step">
              <div className="step-num">3</div>
              <div className="step-text">
                <strong>Receivers Request</strong>
                <span>Browse the list and place a request — managed by FIFO queue.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        FoodShare — Food Waste Redistribution System © {new Date().getFullYear()} | MCA Academic Project
      </footer>
    </>
  );
}

export default Home;
