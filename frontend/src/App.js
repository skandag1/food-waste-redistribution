import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RoleSelection from './pages/RoleSelection';
import DonorPage from './pages/DonorPage';
import ReceiverPage from './pages/ReceiverPage';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/donor" element={<DonorPage />} />
        <Route path="/receiver" element={<ReceiverPage />} />
      </Routes>
    </Router>
  );
}

export default App;
