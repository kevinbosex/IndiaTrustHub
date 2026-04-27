import React from 'react';

export default function VerifiedTrusts({ setPage, setSelectedTrust }) {
  const trusts = [
    { id: 101, name: "Global Education Initiative", category: "Education", location: "Mumbai", impact: "Helped 10k+ kids", raised: "12,50,000", icon: "📚", color: "#3b82f6" },
    { id: 102, name: "Farmer Support Network", category: "Farming", location: "Punjab", impact: "Saved 400 farms", raised: "45,00,000", icon: "🌾", color: "#f59e0b" },
    { id: 103, name: "Rural Medical Outreach", category: "Medical", location: "Kerala", impact: "Treated 50k patients", raised: "22,00,000", icon: "⚕️", color: "#10b981" }
  ];

  return (
    <div className="container" style={{paddingTop: '60px', paddingBottom: '80px'}}>
      <h1 className="title-glow" style={{fontSize: '3rem', textAlign: 'center', marginBottom: '16px'}}>Officially Verified Trusts</h1>
      <p style={{textAlign: 'center', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 60px', fontSize: '1.1rem'}}>
         Unlike independent self-campaigns, these listed organizations are fully registered NGOs. Our administration has securely verified their 12A/80G tax exemptions and PAN registrations.
      </p>

      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
         <h2 style={{fontSize: '1.5rem'}}>Verified NGO Registry</h2>
         <span style={{background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary-color)', padding: '6px 16px', borderRadius: '50px', fontSize: '0.875rem', fontWeight: 600}}>
            <span style={{marginRight: '8px'}}>🛡️</span> Admin Verified
         </span>
      </div>

      <div className="grid-3">
        {trusts.map(trust => (
           <div key={trust.id} className="glass-card" style={{display: 'flex', flexDirection: 'column'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px'}}>
                 <div style={{width: '60px', height: '60px', borderRadius: '12px', background: `${trust.color}20`, color: trust.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px'}}>
                    {trust.icon}
                 </div>
                 <div>
                    <h3 style={{fontSize: '1.1rem', marginBottom: '4px'}}>{trust.name}</h3>
                    <span style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>{trust.location} • {trust.category}</span>
                 </div>
              </div>
              <div style={{background: '#f8fafc', padding: '16px', borderRadius: '8px', marginBottom: '24px', flex: 1, border: '1px solid var(--border-color)'}}>
                 <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                    <span style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Verified Status:</span>
                    <strong style={{color: '#10b981', fontSize: '0.9rem'}}>Active ✅</strong>
                 </div>
                 <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                    <span style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Total Raised:</span>
                    <strong style={{color: 'var(--text-primary)', fontSize: '0.9rem'}}>₹ {trust.raised}</strong>
                 </div>
                 <div style={{display: 'flex', justifyContent: 'space-between'}}>
                    <span style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Recorded Impact:</span>
                    <strong style={{color: 'var(--text-primary)', fontSize: '0.9rem'}}>{trust.impact}</strong>
                 </div>
              </div>
              <button 
                onClick={() => { setSelectedTrust(trust.id); setPage('transfer'); }} 
                className="btn btn-outline" 
                style={{width: '100%'}}
              >
                Donate Directly
              </button>
           </div>
        ))}
      </div>
    </div>
  );
}
