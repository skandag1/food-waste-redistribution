import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ReceiverPage() {
  const [foods, setFoods] = useState([]);
  const [queue, setQueue] = useState([]);
  const [receiverNames, setReceiverNames] = useState({});
  const [requestQuantities, setRequestQuantities] = useState({});
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => { fetchFoods(); fetchQueue(); }, []);

  const fetchFoods = async () => {
    setLoadingFoods(true);
    try {
      const res = await fetch('/getFood');
      setFoods(await res.json());
    } catch { showMessage('error', 'Cannot connect to server.'); }
    finally { setLoadingFoods(false); }
  };

  const fetchQueue = async () => {
    try {
      const res = await fetch('/getRequests');
      setQueue(await res.json());
    } catch { }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  const handleReceiverNameChange = (foodId, value) =>
    setReceiverNames(prev => ({ ...prev, [foodId]: value }));

  const handleQuantityChange = (foodId, value) =>
    setRequestQuantities(prev => ({ ...prev, [foodId]: value }));

  const handleRequestFood = async (food) => {
    const receiverName = (receiverNames[food._id] || '').trim();
    const qty = Number(requestQuantities[food._id]) || 1;
    if (!receiverName) return showMessage('error', '⚠️ Please enter your name before requesting.');
    if (qty <= 0 || qty > food.quantity) return showMessage('error', `⚠️ Please enter a valid quantity (1 to ${food.quantity}).`);
    try {
      const res = await fetch('/requestFood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ foodId: food._id, foodName: food.foodName, receiverName, requestedQuantity: qty }),
      });
      const data = await res.json();
      if (res.ok) {
        showMessage('success', `✅ Request added for "${food.foodName}" by ${receiverName}.`);
        setReceiverNames(prev => ({ ...prev, [food._id]: '' }));
        fetchFoods(); fetchQueue();
      } else { showMessage('error', data.message || 'Failed to request food.'); }
    } catch { showMessage('error', 'Cannot connect to server.'); }
  };

  const handleServeFirst = async () => {
    if (queue.length === 0) return showMessage('info', 'The queue is empty.');

    const servedItem = queue[0];
    setQueue(prevQueue => prevQueue.slice(1));

    try {
      const res = await fetch('/serveFirst', { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        showMessage('success', `✅ Served "${data.served.foodName}" to ${data.served.receiverName}. Quantity updated.`);
        fetchFoods();
      } else {
        setQueue(prevQueue => [servedItem, ...prevQueue]);
        showMessage('error', data.message);
      }
    } catch {
      setQueue(prevQueue => [servedItem, ...prevQueue]);
      showMessage('error', 'Cannot connect to server.');
    }
  };

  const formatTime = (ts) => new Date(ts).toLocaleString();

  return (
    <>
      <div className="bg-animated" />
      <nav className="navbar">
        <div className="navbar-brand"><span>🍱</span> FoodShare</div>
        <Link to="/role">← Back to Roles</Link>
      </nav>

      <div className="page-wrapper">
        <Link to="/role" className="back-link">← Back to Role Selection</Link>

        {message && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : message.type === 'info' ? 'info' : 'error'}`}
            style={{ marginBottom: '22px' }}>
            {message.text}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <h2 className="section-title" style={{ margin: 0 }}>🍽️ Available Donations</h2>
          <button onClick={fetchFoods} className="btn btn-outline btn-sm">↻ Refresh</button>
        </div>

        {loadingFoods ? (
          <div className="loading"><div className="spinner" /><p>Loading food items...</p></div>
        ) : foods.length === 0 ? (
          <div className="alert alert-info" style={{ marginBottom: '32px' }}>
            No food items available right now. Check back later!
          </div>
        ) : (
          <div className="food-grid">
            {foods.map(food => (
              <div className="food-card" key={food._id}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3>{food.foodName}</h3>
                  <span className="badge badge-available">
                    {food.quantity} left
                  </span>
                </div>
                <div className="meta">📅 Expiry: <strong>{food.expiry}</strong></div>
                <div className="meta">👤 Donor: <strong>{food.donorName}</strong></div>
                <div className="food-card-footer" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input
                    className="request-input"
                    type="text"
                    placeholder="Your name..."
                    value={receiverNames[food._id] || ''}
                    onChange={e => handleReceiverNameChange(food._id, e.target.value)}
                    id={`receiver-input-${food._id}`}
                    style={{ flex: '2', minWidth: '120px' }}
                  />
                  <input
                    className="request-input"
                    type="number"
                    placeholder="Qty"
                    min="1"
                    max={food.quantity}
                    value={requestQuantities[food._id] || ''}
                    onChange={e => handleQuantityChange(food._id, e.target.value)}
                    style={{ flex: '1', minWidth: '60px' }}
                  />
                  <button className="btn btn-glow btn-sm"
                    onClick={() => handleRequestFood(food)}
                    id={`request-btn-${food._id}`}
                    style={{ flex: '1 1 100%', justifyContent: 'center' }}>
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="queue-box">
          <div className="queue-header">
            <h2 className="section-title" style={{ margin: 0 }}>
              📋 Request Queue (FIFO)
              <span className="queue-count">{queue.length} {queue.length === 1 ? 'request' : 'requests'}</span>
            </h2>
            <button className="btn btn-danger btn-sm" onClick={handleServeFirst}
              disabled={queue.length === 0} id="serve-first-btn">
              Serve First
            </button>
          </div>

          <p className="queue-desc">
            Requests are served in <strong style={{ color: '#69f0ae' }}>First-In First-Out (FIFO)</strong> order.
            Click <em>"Serve First"</em> to process the earliest request.
          </p>

          {queue.length === 0 ? (
            <div className="queue-empty">🎉 Queue is empty — no pending requests.</div>
          ) : (
            <div className="queue-list">
              {queue.map((item, index) => (
                <div className={`queue-item ${index === 0 ? 'first' : ''}`} key={item._id}>
                  <div className="queue-pos">{index + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div className="q-receiver">👤 {item.receiverName}</div>
                    <div className="q-food">🍽️ {item.foodName} <span style={{ color: '#a5d6a7', fontSize: '0.85em' }}>(Qty: {item.requestedQuantity})</span></div>
                    <div className="q-time">🕐 {formatTime(item.timestamp)}</div>
                  </div>
                  {index === 0 && <span className="next-tag">Next to Serve</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        FoodShare — Food Waste Redistribution System © {new Date().getFullYear()} | MCA Academic Project
      </footer>
    </>
  );
}

export default ReceiverPage;
