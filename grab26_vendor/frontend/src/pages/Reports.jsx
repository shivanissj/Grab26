import { BarChart3, Download } from 'lucide-react';

const REPORT_TYPES = [
  { title: 'Sales Report', desc: 'Daily, weekly, and monthly order totals with revenue breakdown.' },
  { title: 'Inventory Report', desc: 'Current stock levels, low-stock items, and IN/OUT movement history.' },
  { title: 'Payout & Commission Report', desc: 'Net payouts received, commission deducted, and pending settlements.' },
  { title: 'Returns & Cancellation Report', desc: 'Summary of customer returns, refund status, and cancelled orders.' },
];

export default function Reports() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Download detailed CSV / PDF summaries for your store.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
        {REPORT_TYPES.map((r) => (
          <div key={r.title} className="panel-card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div className="panel-title" style={{ marginBottom: 8 }}>
                <BarChart3 size={18} /> {r.title}
              </div>
              <p style={{ fontSize: '0.88rem', color: '#6B5359', lineHeight: 1.45 }}>
                {r.desc}
              </p>
            </div>
            <button className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              <Download size={15} /> Download Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}