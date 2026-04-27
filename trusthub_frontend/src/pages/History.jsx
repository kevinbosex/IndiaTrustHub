import React from 'react';

export default function History({ setPage }) {
  // Mock history data
  const historyData = [
    { id: 1, recipient: 'Red Cross Relief', amount: '$50.00', date: '2026-03-15', status: 'Completed' },
    { id: 2, recipient: 'Global Ed Fund', amount: '$120.00', date: '2026-03-22', status: 'Completed' },
    { id: 3, recipient: 'Local Shelter', amount: '$30.00', date: '2026-04-01', status: 'Completed' },
  ];

  return (
    <div className="container" style={{paddingTop: '80px', paddingBottom: '120px'}}>
      <div style={{marginBottom: '40px'}}>
        <h1 style={{fontSize: '2.5rem', color: 'var(--text-primary)', marginBottom: '16px'}}>Payment History</h1>
        <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px'}}>
          Review your past contributions. See exactly whom you paid, how much, and when.
        </p>
      </div>

      <div className="glass-card" style={{padding: '0', overflow: 'hidden'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
          <thead>
            <tr style={{background: 'rgba(56, 189, 248, 0.1)', borderBottom: '1px solid var(--border-color)'}}>
              <th style={{padding: '16px 24px', color: 'var(--text-primary)', fontWeight: 600}}>Recipient</th>
              <th style={{padding: '16px 24px', color: 'var(--text-primary)', fontWeight: 600}}>Amount</th>
              <th style={{padding: '16px 24px', color: 'var(--text-primary)', fontWeight: 600}}>Date</th>
              <th style={{padding: '16px 24px', color: 'var(--text-primary)', fontWeight: 600}}>Status</th>
              <th style={{padding: '16px 24px', color: 'var(--text-primary)', fontWeight: 600}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((item, index) => (
              <tr key={item.id} style={{borderBottom: index === historyData.length - 1 ? 'none' : '1px solid var(--border-color)'}}>
                <td style={{padding: '16px 24px', color: 'var(--text-primary)', fontWeight: 500}}>{item.recipient}</td>
                <td style={{padding: '16px 24px', color: '#10b981', fontWeight: 600}}>{item.amount}</td>
                <td style={{padding: '16px 24px', color: 'var(--text-muted)'}}>{item.date}</td>
                <td style={{padding: '16px 24px'}}>
                  <span style={{
                    background: 'rgba(16, 185, 129, 0.1)', 
                    color: '#10b981', 
                    padding: '4px 12px', 
                    borderRadius: '999px',
                    fontSize: '0.875rem',
                    fontWeight: 600
                  }}>
                    {item.status}
                  </span>
                </td>
                <td style={{padding: '16px 24px'}}>
                  <button style={{
                    background: 'transparent',
                    border: '1px solid var(--primary-color)',
                    color: 'var(--primary-color)',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }} onClick={() => alert(`Generating PDF Receipt for ${item.recipient} / ${item.amount}`)}>
                    ⬇ Receipt
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
