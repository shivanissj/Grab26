import {
  Home, Ticket, ShoppingBag, Bell, UserCog, BarChart3,
  Boxes, IndianRupee, PlusSquare, Package, RotateCcw,
  LogOut, ChevronRight,
} from 'lucide-react';
import logo from '../assets/logo.png';
import './Sidebar.css';

const menuItems = [
  { id: 'dashboard', label: 'V. Dashboard', icon: Home },
  { id: 'tickets', label: 'Tickets', icon: Ticket },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'profile', label: 'Profile Settings', icon: UserCog },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'inventory', label: 'Inventory (In / Out)', icon: Boxes },
  { id: 'revenue', label: 'Revenue', icon: IndianRupee },
  { id: 'onboard', label: 'Onboard Products', icon: PlusSquare },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'returns', label: 'Returns / Refunds', icon: RotateCcw },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand-box">
        <div
          className="brand-icon"
          style={{
            background: '#E8D9C5',
            overflow: 'hidden',
            padding: '2px',
          }}
        >
          <img
            src={logo}
            alt="Grab26 Logo"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              borderRadius: '8px',
            }}
          />
        </div>
        <div>
          <div className="brand-title">Grab26</div>
          <div className="brand-sub">Vendor Panel</div>
        </div>
      </div>

      <nav className="nav-list">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-btn-left">
                <Icon size={17} />
                {item.label}
              </span>
              <ChevronRight size={14} opacity={activePage === item.id ? 1 : 0.4} />
            </button>
          );
        })}
      </nav>

      <button className="logout-btn">
        <LogOut size={17} /> Logout
      </button>
    </aside>
  );
}