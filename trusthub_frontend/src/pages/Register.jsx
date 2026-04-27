import React, { useState } from 'react';

export default function Register({ setPage }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'Donor' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatus('processing');
    setErrorMsg('');
    
    if (formData.password !== formData.confirmPassword) {
       setStatus('idle');
       setErrorMsg('Passwords do not match. Please crosscheck your password.');
       return;
    }
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/users/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          username: formData.email, 
          email: formData.email, 
          password: formData.password, 
          role: formData.role 
        }),
      });

      if (response.ok) {
        setStatus('success');
        setTimeout(() => {
            setPage('login'); 
        }, 2000);
      } else {
        const data = await response.json();
        setStatus('idle');
        setErrorMsg(data.detail || 'Registration failed. User may already exist.');
      }
    } catch (err) {
      setStatus('idle');
      setErrorMsg('Network error. Is backend running?');
    }
  }

  return (
    <div className="container" style={{paddingTop: '60px', paddingBottom: '120px', display: 'flex', justifyContent: 'center'}}>
       <div className="glass-card" style={{width: '100%', maxWidth: '480px'}}>
           <div style={{textAlign: 'center', marginBottom: '32px'}}>
               <div style={{fontSize: '40px', marginBottom: '16px'}}>👤</div>
               <h2 style={{fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px'}}>Create Account</h2>
               <p style={{color: 'var(--text-muted)'}}>Join the transparent charity network</p>
           </div>
           
           {errorMsg && <div style={{background: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem', fontWeight: '500', textAlign: 'center'}}>{errorMsg}</div>}

           {status !== 'success' ? (
             <form onSubmit={handleRegister}>
                 <div style={{marginBottom: '20px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Full Name</label>
                     <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                        }} 
                     />
                 </div>
                 
                 <div style={{marginBottom: '20px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Email Address</label>
                     <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="donor@example.com"
                        style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                        }} 
                     />
                 </div>
                 
                 <div style={{marginBottom: '24px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Account Type</label>
                     <select name="role" value={formData.role} onChange={handleChange} style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                     }}>
                        <option value="Donor">Individual Donor</option>
                        <option value="Trust">NGO / Trust Representative</option>
                     </select>
                 </div>
                 
                 <div style={{marginBottom: '32px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Secure Password</label>
                     <input 
                        type="password" 
                        name="password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                         placeholder="••••••••"
                        style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                        }} 
                     />
                 </div>
                 
                 <div style={{marginBottom: '32px'}}>
                     <label style={{display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px'}}>Confirm Secure Password</label>
                     <input 
                        type="password" 
                        name="confirmPassword"
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        style={{
                           width: '100%', padding: '12px 16px', borderRadius: '8px', 
                           background: '#f8fafc', border: '1px solid var(--border-color)', 
                           color: 'var(--text-primary)', outline: 'none'
                        }} 
                     />
                 </div>
                 
                 <button 
                    type="submit" 
                    disabled={status === 'processing' || !formData.email || !formData.password || !formData.confirmPassword} 
                    className="btn btn-primary" 
                    style={{width: '100%', padding: '14px', display: 'flex', justifyContent: 'center'}}
                 >
                    {status === 'processing' ? 'Encrypting Data...' : 'Complete Registration'}
                 </button>
             </form>
           ) : (
             <div style={{textAlign: 'center', padding: '20px 0'}}>
                <div style={{fontSize: '48px', marginBottom: '16px'}}>✅</div>
                <h3 style={{color: 'var(--text-primary)'}}>Registration Successful</h3>
                <p style={{color: 'var(--text-muted)', marginTop: '8px'}}>Your profile is securely generated. Routing you to Login...</p>
             </div>
           )}
           
           {status !== 'success' && (
              <p style={{textAlign: 'center', marginTop: '24px', fontSize: '0.875rem', color: 'var(--text-muted)'}}>
                  Already have an account? <span style={{color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 600}} onClick={() => setPage('login')}>Sign in here</span>
              </p>
           )}
       </div>
    </div>
  );
}
