import { Search, Bell } from 'lucide-react';
import './Topbar.css';

export default function Topbar({ notifCount, onNotifClick }) {
  return (
    <header className="topbar">
      <div className="search-box">
        <Search size={17} color="#6B5359" />
        <input type="text" placeholder="Search orders, products, tickets..." />
      </div>

      <div className="topbar-right">
        <button className="notif-icon" onClick={onNotifClick}>
          <Bell size={21} />
          <span className="notif-badge">{notifCount}</span>
        </button>

        <div className="profile-chip">
          <div className="avatar">V</div>
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Zara Kraft</span>
        </div>
      </div>
    </header>
  );
}