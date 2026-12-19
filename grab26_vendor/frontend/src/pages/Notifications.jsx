import { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';

const INITIAL_NOTIFS = [
  { id: 1, title: 'New Order Received', msg: 'Order #GR26-10428 placed by Priya Sharma.', time: '10 mins ago', unread: true },
  { id: 2, title: 'Admin Announcement', msg: 'Festive sale banner goes live this Friday. Please ensure stock is updated.', time: '2 hours ago', unread: true },
  { id: 3, title: 'Low Stock Alert', msg: 'Handloom Dupatta has only 5 units left in inventory.', time: 'Yesterday', unread: false },
];

export default function Notifications() {
  const [notifs, setNotifs] = useState(INITIAL_NOTIFS);

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Notifications</h1>
          <p>Custom messages from Grab26 Admin, order alerts, and stock updates.</p>
        </div>
        <button className="btn-primary" onClick={markAllRead}>
          <CheckCheck size={17} /> Mark all as read
        </button>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><Bell size={18} /> Recent Alerts</div>
        </div>
        {notifs.map((n) => (
          <div
            key={n.id}
            style={{
              padding: '14px 16px',
              borderRadius: 12,
              marginBottom: 10,
              background: n.unread ? '#faf4ec' : '#fff',
              border: `1px solid ${n.unread ? '#641C32' : '#f0e6da'}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <strong>{n.title}</strong>
              <span style={{ fontSize: '0.78rem', color: '#6B5359' }}>{n.time}</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#6B5359' }}>{n.msg}</p>
          </div>
        ))}
      </div>
    </div>
  );
}