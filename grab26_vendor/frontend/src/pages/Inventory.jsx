import { useState } from 'react';
import { Boxes, PlusCircle } from 'lucide-react';

const INITIAL_LOGS = [
  { id: 'INV-101', product: 'Silk Cotton Kurti', type: 'IN', qty: 25, date: 'Dec 17, 2026', note: 'Restocked from supplier' },
  { id: 'INV-102', product: 'Leather Sling Bag', type: 'OUT', qty: 6, date: 'Dec 16, 2026', note: 'Customer orders' },
  { id: 'INV-103', product: 'Handloom Dupatta', type: 'OUT', qty: 4, date: 'Dec 15, 2026', note: 'Customer orders' },
];

export default function Inventory() {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [entry, setEntry] = useState({ product: '', type: 'IN', qty: '', note: '' });

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!entry.product || !entry.qty) return;
    setLogs([
      {
        id: `INV-${100 + logs.length + 1}`,
        product: entry.product,
        type: entry.type,
        qty: Number(entry.qty),
        date: 'Dec 17, 2026',
        note: entry.note || '-',
      },
      ...logs,
    ]);
    setEntry({ product: '', type: 'IN', qty: '', note: '' });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Inventory Management (In / Out)</h1>
          <p>Track incoming stock and outgoing order deductions.</p>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><PlusCircle size={18} /> Quick Stock Entry</div>
        </div>
        <form className="form-grid" onSubmit={handleAddLog}>
          <div className="form-group">
            <label>Product Name *</label>
            <input
              type="text"
              required
              placeholder="Enter product name"
              value={entry.product}
              onChange={(e) => setEntry({ ...entry, product: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Stock Type *</label>
            <select
              value={entry.type}
              onChange={(e) => setEntry({ ...entry, type: e.target.value })}
            >
              <option value="IN">IN (Stock Added)</option>
              <option value="OUT">OUT (Stock Removed / Sold)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Quantity *</label>
            <input
              type="number"
              required
              placeholder="Enter quantity"
              value={entry.qty}
              onChange={(e) => setEntry({ ...entry, qty: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Note / Reason</label>
            <input
              type="text"
              placeholder="Supplier restock or order dispatch"
              value={entry.note}
              onChange={(e) => setEntry({ ...entry, note: e.target.value })}
            />
          </div>
          <div className="form-group full">
            <button type="submit" className="btn-primary">Update Inventory Log</button>
          </div>
        </form>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><Boxes size={18} /> Stock Movement Logs</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Log ID</th>
              <th>Product</th>
              <th>Type</th>
              <th>Qty</th>
              <th>Date</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}>
                <td><strong>{l.id}</strong></td>
                <td>{l.product}</td>
                <td>
                  <span className={`status-badge ${l.type === 'IN' ? 'status-in' : 'status-out'}`}>
                    {l.type}
                  </span>
                </td>
                <td>{l.type === 'IN' ? `+${l.qty}` : `-${l.qty}`}</td>
                <td>{l.date}</td>
                <td>{l.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}