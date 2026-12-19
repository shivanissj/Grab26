import { useState } from 'react';
import {
  Calendar, Package, ShoppingBag, IndianRupee,
  Star, Ticket, BarChart3, ShoppingCart, Eye, PieChart,
} from 'lucide-react';
import './Dashboard.css';

export default function Dashboard({ productCount, ticketCount, orders, onViewOrders }) {
  const [range, setRange] = useState('30D');

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Welcome Back, Vendor!</h1>
          <p>Here&apos;s what&apos;s happening with your marketplace store today.</p>
        </div>
        <div className="date-pill">
          <Calendar size={15} /> Last 30 Days
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-icon-box"><Package size={20} /></div>
            <div>
              <div className="kpi-value">{productCount}</div>
              <div className="kpi-label">Active Products</div>
            </div>
          </div>
          <div className="kpi-trend trend-up">↑ 8% from last month</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-icon-box"><ShoppingBag size={20} /></div>
            <div>
              <div className="kpi-value">620</div>
              <div className="kpi-label">Total Orders</div>
            </div>
          </div>
          <div className="kpi-trend trend-up">↑ 15% from last month</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-icon-box"><IndianRupee size={20} /></div>
            <div>
              <div className="kpi-value">₹4.52L</div>
              <div className="kpi-label">Total Revenue</div>
            </div>
          </div>
          <div className="kpi-trend trend-up">↑ 20% from last month</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-icon-box"><Star size={20} /></div>
            <div>
              <div className="kpi-value">4.8</div>
              <div className="kpi-label">Avg Rating</div>
            </div>
          </div>
          <div className="kpi-trend trend-up">↑ 0.2 from last month</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-icon-box"><Ticket size={20} /></div>
            <div>
              <div className="kpi-value">{ticketCount}</div>
              <div className="kpi-label">Open Tickets</div>
            </div>
          </div>
          <div className="kpi-trend trend-down">↓ 5% from last month</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div className="panel-head">
            <div className="panel-title">
              <BarChart3 size={18} color="#641C32" /> Sales Overview
            </div>
            <div className="range-pills">
              {['7D', '30D', '3M', '1Y'].map((r) => (
                <button
                  key={r}
                  className={`range-pill ${range === r ? 'active' : ''}`}
                  onClick={() => setRange(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 600 190" style={{ width: '100%', height: '190px' }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#641C32" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#641C32" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[25, 70, 115, 160].map((y) => (
              <line key={y} x1="42" y1={y} x2="585" y2={y} stroke="#EFE5DA" strokeWidth="1" />
            ))}

            {/* Y-axis labels */}
            <text x="8" y="29" fontSize="11" fill="#7C6369">1.5L</text>
            <text x="16" y="74" fontSize="11" fill="#7C6369">1L</text>
            <text x="10" y="119" fontSize="11" fill="#7C6369">50K</text>
            <text x="22" y="164" fontSize="11" fill="#7C6369">0</text>

            {/* Area & Line */}
            <path
              d="M 50 115 Q 95 65, 145 92 T 245 78 T 350 68 T 465 55 T 575 28 L 575 160 L 50 160 Z"
              fill="url(#areaGrad)"
            />
            <path
              d="M 50 115 Q 95 65, 145 92 T 245 78 T 350 68 T 465 55 T 575 28"
              fill="none"
              stroke="#641C32"
              strokeWidth="2.5"
            />

            {/* Data dots */}
            {[
              [50, 115], [145, 92], [245, 78], [350, 68], [465, 55], [575, 28],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill="#641C32" stroke="#FFFFFF" strokeWidth="2" />
            ))}

            {/* X-axis labels */}
            <text x="38" y="180" fontSize="11" fill="#7C6369">Nov 1</text>
            <text x="132" y="180" fontSize="11" fill="#7C6369">Nov 7</text>
            <text x="230" y="180" fontSize="11" fill="#7C6369">Nov 14</text>
            <text x="335" y="180" fontSize="11" fill="#7C6369">Nov 21</text>
            <text x="548" y="180" fontSize="11" fill="#7C6369">Nov 30</text>
          </svg>
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div className="panel-head">
            <div className="panel-title">
              <PieChart size={18} color="#641C32" /> Order Status
            </div>
          </div>
          <div className="donut-wrap">
            <div className="donut-circle">
              <div className="donut-hole">
                <strong>620</strong>
                <span>Total Orders</span>
              </div>
            </div>
            <div className="legend-list">
              <div className="legend-item"><span><i className="dot" style={{ background: '#641C32' }} />Delivered</span><strong>65%</strong></div>
              <div className="legend-item"><span><i className="dot" style={{ background: '#E3C9A8' }} />Processing</span><strong>15%</strong></div>
              <div className="legend-item"><span><i className="dot" style={{ background: '#CE8991' }} />Shipped</span><strong>10%</strong></div>
              <div className="legend-item"><span><i className="dot" style={{ background: '#F2E6D8' }} />Cancelled</span><strong>10%</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title">
            <ShoppingCart size={18} color="#641C32" /> Recent Orders
          </div>
          <button className="view-all-link" onClick={onViewOrders}>
            View All →
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td><strong>{o.id}</strong></td>
                <td>{o.customer}</td>
                <td>{o.amount}</td>
                <td><span className={`status-badge status-${o.status.toLowerCase()}`}>{o.status}</span></td>
                <td>{o.date}</td>
                <td>
                  <button className="eye-pill-btn" onClick={onViewOrders} title="View order">
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}