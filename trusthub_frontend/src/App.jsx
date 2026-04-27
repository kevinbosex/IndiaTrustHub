import React, { useState } from 'react';
import Home from './pages/Home';
import Campaigns from './pages/Campaigns';
import Transfer from './pages/Transfer';
import Login from './pages/Login';
import VerifiedTrusts from './pages/VerifiedTrusts';
import RegisterTrust from './pages/RegisterTrust';
import Register from './pages/Register';
import History from './pages/History';
import ForgotPassword from './pages/ForgotPassword';
import FindEmail from './pages/FindEmail';

function App() {
  const [page, setPage] = useState('home');
  const [selectedTrust, setSelectedTrust] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      <div className="container">
        <nav className="navbar">
          <div onClick={() => setPage('home')} className="logo" style={{cursor: 'pointer'}}>
            <span style={{fontSize: '32px'}}>🛡️</span>
            JoinCare<span>Chain</span>
          </div>
          <div className="nav-links">
            <span style={{cursor: 'pointer', transition: 'color 0.2s', color: page === 'home' ? 'var(--primary-color)' : 'var(--text-muted)'}} onClick={() => setPage('home')}>Home</span>
            <span style={{cursor: 'pointer', transition: 'color 0.2s', color: page === 'campaigns' ? 'var(--primary-color)' : 'var(--text-muted)'}} onClick={() => setPage('campaigns')}>Self Campaigns</span>
            <span style={{cursor: 'pointer', transition: 'color 0.2s', color: page === 'trusts' ? 'var(--primary-color)' : 'var(--text-muted)'}} onClick={() => setPage('trusts')}>Verified Trusts</span>
            {isLoggedIn && (
               <span style={{cursor: 'pointer', transition: 'color 0.2s', color: page === 'history' ? 'var(--primary-color)' : 'var(--text-muted)'}} onClick={() => setPage('history')}>History</span>
            )}
          </div>
          <div style={{display: 'flex', gap: '16px'}}>
             <button className="btn btn-outline" style={{border: 'none', paddingLeft: 0}} onClick={() => setPage('register-trust')}>+ Apply as Trust</button>
             {!isLoggedIn ? (
               <button className="btn btn-outline" onClick={() => setPage('login')}>Log in</button>
             ) : (
               <button className="btn btn-outline" onClick={() => { setIsLoggedIn(false); setPage('home'); }}>Log out</button>
             )}
          </div>
        </nav>
      </div>

      {page === 'home' && <Home setPage={setPage} />}
      {page === 'campaigns' && <Campaigns setPage={setPage} setSelectedTrust={setSelectedTrust} />}
      {page === 'trusts' && <VerifiedTrusts setPage={setPage} setSelectedTrust={setSelectedTrust} />}
      {page === 'transfer' && <Transfer setPage={setPage} selectedTrust={selectedTrust} />}
      {page === 'history' && <History setPage={setPage} />}
      {page === 'login' && <Login setPage={setPage} setIsLoggedIn={setIsLoggedIn} />}
      {page === 'forgot-password' && <ForgotPassword setPage={setPage} />}
      {page === 'find-email' && <FindEmail setPage={setPage} />}
      {page === 'register-trust' && <RegisterTrust setPage={setPage} />}
      {page === 'register' && <Register setPage={setPage} />}
    </>
  );
}

export default App;
