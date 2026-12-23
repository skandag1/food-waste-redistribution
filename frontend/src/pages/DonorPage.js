import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function DonorPage() {
  const [formData, setFormData] = useState({ foodName: '', quantity: '', expiry: '', donorName: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { foodName, quantity, expiry, donorName } = formData;
    if (!foodName || !quantity || !expiry || !donorName)
      return setMessage({ type: 'error', text: '⚠️ Please fill in all fields.' });
    if (Number(quantity) <= 0)
      return setMessage({ type: 'error', text: '⚠️ Quantity must be greater than 0.' });

    setLoading(true);
    try {
      const res = await fetch('/addFood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ foodName, quantity: Number(quantity), expiry, donorName }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: `✅ "${foodName}" added successfully!` });
        setFormData({ foodName: '', quantity: '', expiry: '', donorName: '' });
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to add food.' });
      }
    } catch {
      setMessage({ type: 'error', text: '❌ Cannot connect to server. Make sure the backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-animated" />
      <nav className="navbar">
        <div className="navbar-brand"><span>🍱</span> FoodShare</div>
        <Link to="/role">← Back to Roles</Link>
      </nav>

      <div className="page-wrapper">
        <Link to="/role" className="back-link">← Back to Role Selection</Link>

        <div className="form-glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '14px',
              background: 'rgba(0,200,83,0.15)', border: '1.5px solid rgba(0,200,83,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem'
            }}>🍽️</div>
            <div>
              <h2>Donate Food</h2>
              <p className="subtitle" style={{ margin: 0 }}>Fill in the details to list your food donation</p>
            </div>
          </div>

          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '24px 0' }} />

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="foodName">🍲 Food Name</label>
                <input id="foodName" name="foodName" type="text"
                  placeholder="e.g. Rice, Bread, Biryani..."
                  value={formData.foodName} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label htmlFor="quantity">🔢 Quantity (servings / kg)</label>
                <input id="quantity" name="quantity" type="number" min="1"
                  placeholder="e.g. 10"
                  value={formData.quantity} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label htmlFor="expiry">📅 Expiry / Best Before</label>
                <input id="expiry" name="expiry" type="date"
                  value={formData.expiry} onChange={handleChange} />
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="donorName">👤 Your Name / Organization</label>
                <input id="donorName" name="donorName" type="text"
                  placeholder="e.g. Raj Hotel, John Doe..."
                  value={formData.donorName} onChange={handleChange} />
              </div>
            </div>

            <button type="submit" className="btn btn-glow" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem', marginTop: '6px' }}>
              {loading ? '⏳ Adding...' : ' Add Food Donation'}
            </button>
          </form>

          {message && <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>{message.text}</div>}
        </div>
      </div>

      <footer className="footer">
        FoodShare — Food Waste Redistribution System © {new Date().getFullYear()} | MCA Academic Project
      </footer>
    </>
  );
}

export default DonorPage;
