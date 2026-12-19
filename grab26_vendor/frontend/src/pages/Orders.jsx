import { useState } from 'react';
import { ShoppingBag, Search } from 'lucide-react';

const INITIAL_ORDERS = [
  { id: '#GR26-10428', customer: 'Priya Sharma', product: 'Silk Cotton Kurti (M)', qty: 1, amount: '₹1,299', payment: 'Paid', status: 'Delivered', date: 'Dec 17, 2026' },
  { id: '#GR26-10427', customer: 'Rahul Verma', product: 'Leather Sling Bag', qty: 2, amount: '₹1,798', payment: 'Paid', status: 'Processing', date: 'Dec 16, 2026' },
  { id: '#GR26-10426', customer: 'Sneha Patel', product: 'Handloom Dupatta', qty: 1, amount: '₹649', payment: 'COD', status: 'Shipped', date: 'Dec 15, 2026' },
  { id: '#GR26-10425', customer: 'Amit Kumar', product: 'Cotton Saree', qty: 1, amount: '₹1,450', payment: 'Paid', status: 'Pending', date: 'Dec 14, 2026' },
];

export default function Orders() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const handleStatusChange = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
  };

  const filtered = orders.filter((o) => {
    const matchTab = filter === 'All' || o.status === filter;
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Orders</h1>
          <p>Manage incoming orders, track payments, and update shipping status.</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}>
        {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              border: '1px solid #D6C4AE',
              background: filter === tab ? '#641C32' : '#fff',
              color: filter === tab ? '#fff' : '#6B5359',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><ShoppingBag size={18} /> Orders ({filtered.length})</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fcf9f5', border: '1px solid #D6C4AE', borderRadius: 10, padding: '7px 12px' }}>
            <Search size={15} color="#6B5359" />
            <input
              type="text"
              placeholder="Search order ID or customer"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '0.85rem' }}
            />
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id}>
                <td><strong>{o.id}</strong></td>
                <td>{o.customer}</td>
                <td>{o.product}</td>
                <td>{o.qty}</td>
                <td><strong>{o.amount}</strong></td>
                <td>{o.payment}</td>
                <td>
                  <span className={`status-badge status-${o.status.toLowerCase()}`}>
                    {o.status}
                  </span>
                </td>
                <td>
                  <select
                    value={o.status}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    style={{
                      padding: '5px 8px',
                      borderRadius: 8,
                      border: '1px solid #D6C4AE',
                      background: '#fcf9f5',
                      fontSize: '0.8rem',
                    }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}