import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Campaigns({ setPage, setSelectedTrust }) {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/charity/')
      .then(response => {
        setCampaigns(response.data);
      })
      .catch(error => {
        console.error('Error fetching campaigns:', error);
      });
  }, []);

  return (
    <div className="container" style={{paddingTop: '60px', paddingBottom: '80px'}}>
      <h1 className="title-glow" style={{fontSize: '3rem', textAlign: 'center', marginBottom: '16px'}}>Urgent Relief Campaigns</h1>
      <p style={{textAlign: 'center', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 60px', fontSize: '1.1rem'}}>
         Support independent collection efforts specifically dedicated to disaster recovery, war relief, and community hunger. Digital transferring ensures absolute transparency.
      </p>

      <div className="grid-3">
        {campaigns.length === 0 ? (
           <p style={{textAlign: 'center', gridColumn: 'span 3', padding: '40px', color: 'var(--text-muted)'}}>Loading live ledger records from backend...</p>
        ) : campaigns.map(cam => (
           <div key={cam.id} className="glass-card">
              <div className="campaign-image" style={{background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                 <span style={{fontSize: '48px'}}>
                    {cam.name.includes('Hunger') ? '🍽️' : cam.name.includes('Flood') ? '🌊' : '🚨'}
                 </span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
                 <span style={{background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary-color)', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 'bold'}}>VERIFIED ON-CHAIN</span>
                 <span style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>Live</span>
              </div>
              <h3 style={{marginBottom: '12px', fontSize: '1.25rem'}}>{cam.name}</h3>
              <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px'}}>
                 {cam.description}
              </p>
              <div className="progress-bar">
                 <div className="progress-fill" style={{width: '60%'}}></div>
              </div>
              <div className="stats-row">
                 <span><strong>₹ {Number(cam.total_received).toLocaleString('en-IN')}</strong> verified raised</span>
              </div>
              <button 
                onClick={() => { setSelectedTrust(cam.id); setPage('transfer'); }} 
                className="btn btn-primary" 
                style={{width: '100%', marginTop: '24px', display: 'flex', justifyContent: 'center'}}
              >
                Digitally Transfer Funds
              </button>
           </div>
        ))}
      </div>
    </div>
  );
}
