import React, { useState } from 'react';

export default function Login({ setPage, setIsLoggedIn }) {
  const [loginType, setLoginType] = useState('self'); // self, group, org
  
  // Self State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Group State
  const [groupName, setGroupName] = useState('');
  const [memberEmails, setMemberEmails] = useState('');
  
  // Org State
  const [orgName, setOrgName] = useState('');
  const [orgAdmin, setOrgAdmin] = useState('');

  const [status, setStatus] = useState('idle'); // idle, processing, success
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus('processing');
    setErrorMsg('');
    
    if (loginType === 'self') {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/users/token/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username: email, password: password }),
        });

        if (response.ok) {
          const data = await response.json();
          // Store tokens (skip actual localStorage for now unless requested)
          // localStorage.setItem('access_token', data.access);
          // localStorage.setItem('refresh_token', data.refresh);
          
          setStatus('success');
          setTimeout(() => {
              setIsLoggedIn(true);
              setPage('home'); 
          }, 1500);
        } else {
          setStatus('idle');
          setErrorMsg('Invalid Credentials or Server Error');
        }
      } catch (err) {
        setStatus('idle');
        setErrorMsg('Network error. Is backend running?');
      }
    } else {
      // Mock for group/org for now
      setTimeout(() => {
          setStatus('success');
          setTimeout(() => {
              setIsLoggedIn(true);
              setPage('home'); 
          }, 1500);
      }, 1500);
    }
  }

  return (
    <div className="container" style={{paddingTop: '80px', paddingBottom: '120px', display: 'flex', justifyContent: 'center'}}>
       <div className="glass-card" style={{width: '100%', maxWidth: '500px'}}>
           <div style={{textAlign: 'center', marginBottom: '24px'}}>
               <div style={{fontSize: '40px', marginBottom: '16px'}}>🛡️</div>
               <h2 style={{fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px'}}>Welcome Back</h2>
               <p style={{color: 'var(--text-muted)'}}>Sign in to access your donation ledger</p>
           </div>
           
           {status !== 'success' ? (
             <>
               <div style={{display: 'flex', gap: '8px', marginBottom: '32px', background: '#f1f5f9', padding: '6px', borderRadius: '14px'}}>
                 <button 
                   style={{flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: loginType === 'self' ? '#fff' : 'transparent', color: loginType === 'self' ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', boxShadow: loginType === 'self' ? '0 4px 6px rgba(0,0,0,0.05)' : 'none'}}
                   onClick={() => setLoginType('self')}
                 >
                   Self
                 </button>
                 <button 
                   style={{flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: loginType === 'group' ? '#fff' : 'transparent', color: loginType === 'group' ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', boxShadow: loginType === 'group' ? '0 4px 6px rgba(0,0,0,0.05)' : 'none'}}
                   onClick={() => setLoginType('group')}
                 >
                   Group
                 </button>
                 <button 
                   style={{flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: loginType === 'org' ? '#fff' : 'transparent', color: loginType === 'org' ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', boxShadow: loginType === 'org' ? '0 4px 6px rgba(0,0,0,0.05)' : 'none'}}
                   onClick={() => setLoginType('org')}
                 >
                   Organization
                 </button>
               </div>

               {errorMsg && <div style={{background: '#fee2e2', color: '#b91c1c', padding: '16px', borderRadius: '10px', marginBottom: '20px', fontSize: '0.875rem', fontWeight: '500', textAlign: 'center'}}>{errorMsg}</div>}

               <form onSubmit={handleLogin}>
                 {loginType === 'self' && (
                   <>
                     <div style={{marginBottom: '20px'}}>
                         <label className="form-label">Volunteer Email</label>
                         <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="donor@example.com"
                            className="form-input"
                         />
                     </div>
                     <div style={{marginBottom: '24px'}}>
                         <label className="form-label">Password</label>
                         <input 
                            type="password" 
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="form-input"
                         />
                     </div>
                   </>
                 )}

                 {loginType === 'group' && (
                   <>
                     <p style={{fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px'}}>Start a group session. Add members to contribute, split amounts, and chat together.</p>
                     <div style={{marginBottom: '20px'}}>
                         <label className="form-label">Group / Campaign Name</label>
                         <input 
                            type="text" 
                            required
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            placeholder="e.g., Weekend Relief Drive"
                            className="form-input"
                         />
                     </div>
                     <div style={{marginBottom: '24px'}}>
                         <label className="form-label">Invite Members (Emails)</label>
                         <textarea 
                            required
                            value={memberEmails}
                            onChange={(e) => setMemberEmails(e.target.value)}
                            placeholder="alice@mail.com, bob@mail.com..."
                            rows="3"
                            className="form-input"
                            style={{resize: 'none'}}
                         />
                     </div>
                   </>
                 )}

                 {loginType === 'org' && (
                   <>
                     <p style={{fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px'}}>Register / Login as an Organization to fund campaigns together under your brand.</p>
                     <div style={{marginBottom: '20px'}}>
                         <label className="form-label">Organization Name</label>
                         <input 
                            type="text" 
                            required
                            value={orgName}
                            onChange={(e) => setOrgName(e.target.value)}
                            placeholder="e.g., Global Care Foundation"
                            className="form-input"
                         />
                     </div>
                     <div style={{marginBottom: '24px'}}>
                         <label className="form-label">Admin Email</label>
                         <input 
                            type="email" 
                            required
                            value={orgAdmin}
                            onChange={(e) => setOrgAdmin(e.target.value)}
                            placeholder="admin@org.com"
                            className="form-input"
                         />
                     </div>
                   </>
                 )}
                 
                 {loginType === 'self' && (
                    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '-12px', marginBottom: '24px', fontSize: '0.85rem'}}>
                       <span style={{color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s'}} onClick={() => setPage('find-email')} onMouseEnter={(e) => e.target.style.color='var(--primary-color)'} onMouseLeave={(e) => e.target.style.color='var(--text-muted)'}>Forgot Email?</span>
                       <span style={{color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s'}} onClick={() => setPage('forgot-password')} onMouseEnter={(e) => e.target.style.color='var(--primary-color)'} onMouseLeave={(e) => e.target.style.color='var(--text-muted)'}>Forgot Password?</span>
                    </div>
                 )}
                 
                 <button 
                    type="submit" 
                    disabled={status === 'processing' || (loginType === 'self' && (!email || !password)) || (loginType === 'group' && (!groupName || !memberEmails)) || (loginType === 'org' && (!orgName || !orgAdmin))} 
                    className="btn btn-primary" 
                    style={{width: '100%', padding: '16px', display: 'flex', justifyContent: 'center', fontSize: '1.05rem', marginTop: '10px'}}
                 >
                    {status === 'processing' ? 'Authenticating...' : (loginType === 'self' ? 'Secure Sign In' : 'Initialize Session')}
                 </button>
               </form>
             </>
           ) : (
             <div style={{textAlign: 'center', padding: '20px 0'}}>
                <div style={{fontSize: '48px', marginBottom: '16px'}}>✅</div>
                <h3 style={{color: 'var(--text-primary)'}}>Authentication Successful</h3>
                <p style={{color: 'var(--text-muted)', marginTop: '8px'}}>Routing you to your dashboard stream...</p>
             </div>
           )}
           
           {status !== 'success' && loginType === 'self' && (
              <p style={{textAlign: 'center', marginTop: '24px', fontSize: '0.875rem', color: 'var(--text-muted)'}}>
                  Don't have an account? <span style={{color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 600}} onClick={() => setPage('register')}>Create one here</span>
              </p>
           )}
       </div>
    </div>
  );
}
