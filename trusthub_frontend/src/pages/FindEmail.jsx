import React, { useState } from 'react';

export default function FindEmail({ setPage }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [foundEmail, setFoundEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('processing');
    setErrorMsg('');
    
    // Simulating API request to find email
    setTimeout(() => {
        if (phoneNumber.length >= 10) {
            setFoundEmail('k******4@gmail.com');
            setStatus('success');
        } else {
            setStatus('idle');
            setErrorMsg('No account found for that phone number.');
        }
    }, 1500);
  }

  return (
    <div className="container" style={{paddingTop: '80px', paddingBottom: '120px', display: 'flex', justifyContent: 'center'}}>
       <div className="glass-card" style={{width: '100%', maxWidth: '440px'}}>
           <div style={{textAlign: 'center', marginBottom: '24px'}}>
               <div style={{fontSize: '40px', marginBottom: '16px'}}>🔍</div>
               <h2 style={{fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px'}}>Find Your Email</h2>
               <p style={{color: 'var(--text-muted)'}}>Enter the phone number associated with your account.</p>
           </div>
           
           {errorMsg && <div style={{background: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem', fontWeight: '500', textAlign: 'center'}}>{errorMsg}</div>}

           {status !== 'success' ? (
             <form onSubmit={handleSubmit}>
                 <div style={{marginBottom: '24px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Phone Number</label>
                     <input 
                        type="text" 
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. +91 9876543210"
                        style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                        }} 
                     />
                 </div>
                 
                 <button 
                    type="submit" 
                    disabled={status === 'processing' || !phoneNumber} 
                    className="btn btn-primary" 
                    style={{width: '100%', padding: '14px', display: 'flex', justifyContent: 'center', marginBottom: '16px'}}
                 >
                    {status === 'processing' ? 'Searching...' : 'Search Account'}
                 </button>
                 
                 <button 
                    type="button" 
                    onClick={() => setPage('login')}
                    className="btn btn-outline" 
                    style={{width: '100%', padding: '14px', display: 'flex', justifyContent: 'center', border: 'none', background: 'transparent', color: 'var(--text-muted)'}}
                 >
                    Back to Login
                 </button>
             </form>
           ) : (
             <div style={{textAlign: 'center', padding: '20px 0'}}>
                <div style={{fontSize: '48px', marginBottom: '16px'}}>✨</div>
                <h3 style={{color: 'var(--text-primary)'}}>Account Found</h3>
                <p style={{color: 'var(--text-muted)', marginTop: '8px', marginBottom: '16px'}}>A partial match for your email address is:</p>
                <div style={{background: '#f1f5f9', padding: '12px', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--primary-color)', marginBottom: '24px'}}>
                   {foundEmail}
                </div>
                <button 
                   onClick={() => setPage('login')}
                   className="btn btn-primary" 
                   style={{width: '100%', padding: '12px', display: 'flex', justifyContent: 'center'}}
                >
                   Go to Login
                </button>
             </div>
           )}
       </div>
    </div>
  );
}
