import React, { useState } from 'react';

export default function ForgotPassword({ setPage }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('processing');
    setErrorMsg('');
    
    // Simulating API request for password reset
    setTimeout(() => {
        if (email) {
            setStatus('success');
        } else {
            setStatus('idle');
            setErrorMsg('Please enter a valid email.');
        }
    }, 1500);
  }

  return (
    <div className="container" style={{paddingTop: '80px', paddingBottom: '120px', display: 'flex', justifyContent: 'center'}}>
       <div className="glass-card" style={{width: '100%', maxWidth: '440px'}}>
           <div style={{textAlign: 'center', marginBottom: '24px'}}>
               <div style={{fontSize: '40px', marginBottom: '16px'}}>🔐</div>
               <h2 style={{fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px'}}>Reset Password</h2>
               <p style={{color: 'var(--text-muted)'}}>Enter your registered email to receive a secure reset link.</p>
           </div>
           
           {errorMsg && <div style={{background: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem', fontWeight: '500', textAlign: 'center'}}>{errorMsg}</div>}

           {status !== 'success' ? (
             <form onSubmit={handleSubmit}>
                 <div style={{marginBottom: '24px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Email Address</label>
                     <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="donor@example.com"
                        style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                        }} 
                     />
                 </div>
                 
                 <button 
                    type="submit" 
                    disabled={status === 'processing' || !email} 
                    className="btn btn-primary" 
                    style={{width: '100%', padding: '14px', display: 'flex', justifyContent: 'center', marginBottom: '16px'}}
                 >
                    {status === 'processing' ? 'Sending Link...' : 'Send Reset Link'}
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
                <div style={{fontSize: '48px', marginBottom: '16px'}}>📧</div>
                <h3 style={{color: 'var(--text-primary)'}}>Reset Link Sent!</h3>
                <p style={{color: 'var(--text-muted)', marginTop: '8px'}}>Check your inbox for the secure link to reset your password.</p>
                <button 
                   onClick={() => setPage('login')}
                   className="btn btn-outline" 
                   style={{marginTop: '24px', width: '100%', padding: '12px', display: 'flex', justifyContent: 'center'}}
                >
                   Return to Login
                </button>
             </div>
           )}
       </div>
    </div>
  );
}
