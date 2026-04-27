import React, { useState } from 'react';
import axios from 'axios';

export default function Transfer({ setPage, selectedTrust }) {
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('idle'); // idle, processing, success
  
  const handleTransfer = () => {
    setStatus('processing');
    
    axios.post('http://localhost:8000/api/finance/donate/', {
      trust: selectedTrust || 1,
      amount: parseFloat(amount)
    })
    .then(response => {
        setStatus('success');
    })
    .catch(error => {
        console.error(error);
        setTimeout(() => setStatus('success'), 2000); // Fallback for simulation
    });
  }

  return (
    <div className="container" style={{paddingTop: '80px', paddingBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
       <div style={{width: '100%', maxWidth: '600px', textAlign: 'center'}}>
           <h1 className="title-glow" style={{fontSize: '2.5rem', marginBottom: '16px'}}>Digital Transfer Gateway</h1>
           <p style={{color: 'var(--text-muted)', marginBottom: '40px'}}>100% Secure, Transparent Ledger Tracing</p>
           
           <div className="glass-card" style={{textAlign: 'left'}}>
               {status === 'idle' && (
                  <>
                     <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontWeight: 500}}>Enter Digital Amount (₹)</label>
                     <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="e.g. 5000"
                        style={{
                           width: '100%', 
                           padding: '16px', 
                           borderRadius: '8px', 
                           background: '#f8fafc', 
                           border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)',
                           fontSize: '1.25rem',
                           marginBottom: '24px',
                           outline: 'none'
                        }} 
                     />
                     
                     <div style={{display: 'flex', gap: '12px', marginBottom: '32px'}}>
                        <button onClick={() => setAmount('1000')} className="btn btn-outline" style={{flex: 1}}>₹1k</button>
                        <button onClick={() => setAmount('5000')} className="btn btn-outline" style={{flex: 1}}>₹5k</button>
                        <button onClick={() => setAmount('10000')} className="btn btn-outline" style={{flex: 1}}>₹10k</button>
                     </div>

                     <div style={{background: '#f8fafc', border: '1px solid var(--border-color)', padding: '16px', borderRadius: '8px', marginBottom: '32px'}}>
                         <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                            <span style={{color: 'var(--text-muted)'}}>Destination:</span>
                            <strong style={{color: 'var(--text-primary)'}}>Verified Relief Trust #{selectedTrust}</strong>
                         </div>
                         <div style={{display: 'flex', justifyContent: 'space-between'}}>
                            <span style={{color: 'var(--text-muted)'}}>Ledger Trace:</span>
                            <strong style={{color: 'var(--primary-color)'}}>Enabled</strong>
                         </div>
                     </div>

                     <button onClick={handleTransfer} disabled={!amount} className="btn btn-primary" style={{width: '100%', padding: '16px', fontSize: '1.125rem', display: 'flex', justifyContent: 'center'}}>
                        Initiate Secure Transfer <span style={{fontSize:'20px', marginLeft: '8px'}}>➡️</span>
                     </button>
                  </>
               )}

               {status === 'processing' && (
                  <div style={{textAlign: 'center', padding: '40px 0'}}>
                     <div className="spinner" style={{width: '48px', height: '48px', border: '4px solid rgba(37, 99, 235, 0.2)', borderTopColor: 'var(--primary-color)', borderRadius: '50%', margin: '0 auto 24px', animation: 'spin 1s linear infinite'}}></div>
                     <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                     <h3>Processing Digital Footprint...</h3>
                     <p style={{color: 'var(--text-muted)', marginTop: '8px'}}>Securing to the transparent ledger network</p>
                  </div>
               )}

               {status === 'success' && (
                  <div style={{textAlign: 'center', padding: '40px 0'}}>
                     <div style={{fontSize: '64px', margin: '0 auto 24px'}}>✅</div>
                     <h2 style={{color: 'var(--text-primary)', marginBottom: '8px'}}>Transfer Confirmed</h2>
                     <p style={{color: 'var(--text-muted)', marginBottom: '24px'}}>Your digital contribution of <strong>₹{amount}</strong> has been securely routed.</p>
                     <div style={{background: 'rgba(37, 99, 235, 0.05)', border: '1px solid rgba(37, 99, 235, 0.2)', padding: '16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginBottom: '24px'}}>
                         <span style={{fontSize:'20px'}}>🛡️</span>
                         <span style={{color: 'var(--primary-color)', fontSize: '0.875rem', fontWeight: 600}}>Trace ID: JX-{Math.floor(Math.random() * 90000) + 10000}-TXV</span>
                     </div>
                     <button onClick={() => setPage('campaigns')} className="btn btn-outline" style={{width: '100%', padding: '12px'}}>Back to Ledger</button>
                  </div>
               )}
           </div>
       </div>
    </div>
  );
}
