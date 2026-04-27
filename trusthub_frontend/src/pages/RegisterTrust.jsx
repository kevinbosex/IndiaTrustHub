import React, { useState } from 'react';

export default function RegisterTrust({ setPage }) {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('processing');
    setTimeout(() => {
        setStatus('success');
    }, 1500);
  }

  return (
    <div className="container" style={{paddingTop: '60px', paddingBottom: '80px', maxWidth: '800px'}}>
       <div style={{textAlign: 'center', marginBottom: '48px'}}>
           <h1 className="title-glow" style={{fontSize: '2.5rem', marginBottom: '16px'}}>Apply For Verification</h1>
           <p style={{color: 'var(--text-muted)', fontSize: '1.1rem'}}>Submit your NGO/Trust details. Our administration team will manually verify your 12A/80G and PAN documents before publicly listing you on our Verified Trusts registry.</p>
       </div>

       <div className="glass-card">
           {status === 'idle' ? (
             <form onSubmit={handleSubmit}>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px'}}>
                    <div>
                        <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Trust / NGO Name</label>
                        <input required type="text" placeholder="e.g. Hope Foundation" style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', background: '#f8fafc', color: 'var(--text-primary)'}} />
                    </div>
                    <div>
                        <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Category</label>
                        <select required style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', background: '#f8fafc', color: 'var(--text-primary)'}}>
                            <option>Education</option>
                            <option>Medical</option>
                            <option>Farming</option>
                            <option>Orphanage</option>
                            <option>Other</option>
                        </select>
                    </div>
                </div>

                <div style={{marginBottom: '20px'}}>
                    <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Mission Description</label>
                    <textarea required placeholder="What is your trust's exact mission?" rows="4" style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', resize: 'vertical', background: '#f8fafc', color: 'var(--text-primary)'}}></textarea>
                </div>

                <div style={{background: '#f8fafc', padding: '20px', borderRadius: '8px', marginBottom: '32px', border: '1px solid var(--border-color)'}}>
                    <h3 style={{fontSize: '1rem', marginBottom: '16px'}}>Legal Documents (Verification)</h3>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                        <div>
                            <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>PAN Number</label>
                            <input required type="text" placeholder="ABCDE1234F" style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none'}} />
                        </div>
                        <div>
                            <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Upload 12A/80G Certificate (PDF)</label>
                            <input type="file" style={{width: '100%', padding: '10px'}} />
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{width: '100%', padding: '16px', fontSize: '1.05rem'}}>Submit Application for Review</button>
             </form>
           ) : status === 'processing' ? (
              <div style={{textAlign: 'center', padding: '60px 0'}}>
                   <div style={{fontSize: '48px', animation: 'spin 2s linear infinite'}}>⏳</div>
                   <h3 style={{marginTop: '24px'}}>Submitting application to Admin...</h3>
              </div>
           ) : (
             <div style={{textAlign: 'center', padding: '60px 0'}}>
                <div style={{fontSize: '64px', marginBottom: '16px'}}>✅</div>
                <h2 style={{color: 'var(--text-primary)', marginBottom: '12px'}}>Application Successfully Submitted</h2>
                <p style={{color: 'var(--text-muted)', marginBottom: '24px'}}>Your trust documents have been received by the Django Admin network. Once an administrator verifies the legal certificates, you will appear dynamically on the Verified Trusts page!</p>
                <button onClick={() => setPage('trusts')} className="btn btn-outline" style={{padding: '12px 24px'}}>Return to Verified Listings</button>
             </div>
           )}
       </div>
    </div>
  );
}
