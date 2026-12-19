import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';
import './Returns.css';

const INITIAL_RETURNS = [
  {
    id: 'RET-101',
    orderId: '#GR26-10412',
    customer: 'Ananya R',
    product: 'Silk Cotton Kurti (Size: M)',
    amount: '₹1,299',
    date: 'Dec 17, 2026',
    reason: 'Damaged product received',
    description: 'Received the kurti with a small tear near the sleeve stitching. Attached clear photos for verification.',
    images: [
      'https://placehold.co/300x300/E8D9C5/641C32?text=Tear+Photo+1',
      'https://placehold.co/300x300/E8D9C5/641C32?text=Sleeve+Close+Up',
    ],
    status: 'Pending',
  },
  {
    id: 'RET-102',
    orderId: '#GR26-10405',
    customer: 'Karthik S',
    product: 'Leather Sling Bag',
    amount: '₹899',
    date: 'Dec 15, 2026',
    reason: 'Wrong color delivered',
    description: 'Ordered dark brown but received tan color. Unused with original tags intact.',
    images: [
      'https://placehold.co/300x300/E8D9C5/641C32?text=Received+Color',
    ],
    status: 'Approved',
  },
  {
    id: 'RET-103',
    orderId: '#GR26-10398',
    customer: 'Meena V',
    product: 'Handloom Dupatta',
    amount: '₹649',
    date: 'Dec 13, 2026',
    reason: 'Order cancelled by customer',
    description: 'Customer cancelled the order before pickup.',
    images: [],
    status: 'Cancelled',
  },
];

export default function Returns() {
  const [returnsData, setReturnsData] = useState(INITIAL_RETURNS);
  const [filter, setFilter] = useState('All');
  const [previewImg, setPreviewImg] = useState(null);

  const handleStatusChange = (id, newStatus) => {
    setReturnsData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const filtered = returnsData.filter(
    (item) => filter === 'All' || item.status === filter
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Returns / Refunds / Cancellations</h1>
          <p>Review customer return proofs (images & description) for your products.</p>
        </div>
      </div>

      <div className="returns-tabs">
        {['All', 'Pending', 'Approved', 'Rejected', 'Cancelled'].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="panel-card" style={{ textAlign: 'center', color: '#6B5359' }}>
          <RotateCcw size={24} style={{ marginBottom: 8, opacity: 0.6 }} />
          <div>No requests under &quot;{filter}&quot;.</div>
        </div>
      ) : (
        <div className="return-cards-grid">
          {filtered.map((item) => (
            <div key={item.id} className="return-card">
              <div className="return-card-head">
                <div>
                  <div className="return-id">{item.id} · {item.orderId}</div>
                  <div className="return-meta">{item.customer} · {item.date}</div>
                </div>
                <span className={`status-badge status-${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>

              <div className="return-product-row">
                <span>{item.product}</span>
                <span>{item.amount}</span>
              </div>

              <div className="return-reason-box">
                <div className="return-reason-label">{item.reason}</div>
                <div className="return-desc">{item.description}</div>
              </div>

              {item.images.length > 0 && (
                <div>
                  <div className="return-images-label">Customer Uploaded Photos ({item.images.length})</div>
                  <div className="return-images-row">
                    {item.images.map((imgUrl, idx) => (
                      <img
                        key={idx}
                        src={imgUrl}
                        alt={`Proof ${idx + 1}`}
                        className="return-thumb"
                        onClick={() => setPreviewImg(imgUrl)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {item.status === 'Pending' && (
                <div className="return-actions">
                  <button
                    className="btn-approve"
                    onClick={() => handleStatusChange(item.id, 'Approved')}
                  >
                    <Check size={16} /> Approve Return
                  </button>
                  <button
                    className="btn-reject"
                    onClick={() => handleStatusChange(item.id, 'Rejected')}
                  >
                    <X size={16} /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {previewImg && (
        <div className="img-modal-overlay" onClick={() => setPreviewImg(null)}>
          <div className="img-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="img-modal-close" onClick={() => setPreviewImg(null)}>
              ×
            </button>
            <img src={previewImg} alt="Return proof preview" />
          </div>
        </div>
      )}
    </div>
  );
}