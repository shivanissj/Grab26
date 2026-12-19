import { useState } from 'react';
import { Ticket, PlusSquare } from 'lucide-react';

const INITIAL_TICKETS = [
  { id: 'TKT-301', subject: 'Payout delay for Order #GR26-10420', category: 'Payments', status: 'Open', date: 'Dec 17, 2026' },
  { id: 'TKT-302', subject: 'Unable to update product image', category: 'Technical', status: 'Resolved', date: 'Dec 14, 2026' },
];

export default function Tickets() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Orders');

  const handleRaiseTicket = (e) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setTickets([
      {
        id: `TKT-${300 + tickets.length + 1}`,
        subject,
        category,
        status: 'Open',
        date: 'Dec 17, 2026',
      },
      ...tickets,
    ]);
    setSubject('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Support Tickets</h1>
          <p>Raise issues and get help from the Grab26 Admin team.</p>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><PlusSquare size={18} /> Raise a New Ticket</div>
        </div>
        <form className="form-grid" onSubmit={handleRaiseTicket}>
          <div className="form-group">
            <label>Subject *</label>
            <input
              type="text"
              required
              placeholder="Describe your issue briefly"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Orders</option>
              <option>Payments</option>
              <option>Returns</option>
              <option>Technical</option>
              <option>Account</option>
            </select>
          </div>
          <div className="form-group full">
            <button type="submit" className="btn-primary">Submit Ticket</button>
          </div>
        </form>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><Ticket size={18} /> Your Tickets</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Subject</th>
              <th>Category</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td><strong>{t.id}</strong></td>
                <td>{t.subject}</td>
                <td>{t.category}</td>
                <td>
                  <span className={`status-badge status-${t.status.toLowerCase()}`}>
                    {t.status}
                  </span>
                </td>
                <td>{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}