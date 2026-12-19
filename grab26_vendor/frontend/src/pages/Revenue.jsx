import { IndianRupee, Wallet, TrendingUp, Clock } from 'lucide-react';

const PAYOUTS = [
  { id: 'PAY-501', period: 'Dec 01 – Dec 10, 2026', gross: '₹1,40,000', commission: '₹14,000', net: '₹1,26,000', status: 'Approved', date: 'Dec 12, 2026' },
  { id: 'PAY-502', period: 'Nov 21 – Nov 30, 2026', gross: '₹1,62,000', commission: '₹16,200', net: '₹1,45,800', status: 'Approved', date: 'Dec 02, 2026' },
  { id: 'PAY-503', period: 'Dec 11 – Dec 17, 2026', gross: '₹1,50,000', commission: '₹15,000', net: '₹1,35,000', status: 'Pending', date: 'Scheduled Dec 20' },
];

export default function Revenue() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Revenue & Payouts</h1>
          <p>View your total sales, Grab26 commission deductions, and net earnings.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16, marginBottom: 22 }}>
        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#641C32', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IndianRupee size={20} /></div>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#6B5359' }}>Gross Sales</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>₹4,52,000</div>
            </div>
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#641C32', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><TrendingUp size={20} /></div>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#6B5359' }}>Commission (10%)</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>₹45,200</div>
            </div>
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#16a34a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Wallet size={20} /></div>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#6B5359' }}>Net Earnings</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#16a34a' }}>₹4,06,800</div>
            </div>
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#d97706', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Clock size={20} /></div>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#6B5359' }}>Pending Payout</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#d97706' }}>₹1,35,000</div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><Wallet size={18} /> Payout History</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Payout ID</th>
              <th>Period</th>
              <th>Gross Sales</th>
              <th>Commission</th>
              <th>Net Amount</th>
              <th>Status</th>
              <th>Payout Date</th>
            </tr>
          </thead>
          <tbody>
            {PAYOUTS.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.id}</strong></td>
                <td>{p.period}</td>
                <td>{p.gross}</td>
                <td>{p.commission}</td>
                <td><strong>{p.net}</strong></td>
                <td>
                  <span className={`status-badge status-${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>
                <td>{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}