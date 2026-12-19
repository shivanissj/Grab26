import { useState } from 'react';
import { UserCog, Save } from 'lucide-react';

export default function ProfileSettings() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Profile Settings</h1>
          <p>Complete your store, tax, and bank details (provided during first-time login).</p>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div className="panel-title"><UserCog size={18} /> Store & Payout Information</div>
          {saved && (
            <span className="status-badge status-delivered">Saved successfully</span>
          )}
        </div>

        <form className="form-grid" onSubmit={handleSave}>
          <div className="form-group">
            <label>Store Name *</label>
            <input type="text" required defaultValue="Zara Kraft" />
          </div>
          <div className="form-group">
            <label>Owner Full Name *</label>
            <input type="text" required placeholder="Enter owner name" />
          </div>
          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" required defaultValue="vendor@grab26.com" />
          </div>
          <div className="form-group">
            <label>Phone Number *</label>
            <input type="tel" required placeholder="Enter phone number" />
          </div>
          <div className="form-group">
            <label>GST Number</label>
            <input type="text" placeholder="Enter GST number" />
          </div>
          <div className="form-group">
            <label>PAN Number</label>
            <input type="text" placeholder="Enter PAN number" />
          </div>
          <div className="form-group">
            <label>Bank Account Number</label>
            <input type="text" placeholder="Enter bank account number" />
          </div>
          <div className="form-group">
            <label>IFSC Code</label>
            <input type="text" placeholder="Enter IFSC code" />
          </div>
          <div className="form-group full">
            <label>Pickup / Store Address *</label>
            <textarea rows="3" required placeholder="Enter full store pickup address with pincode" />
          </div>
          <div className="form-group full">
            <button type="submit" className="btn-primary">
              <Save size={16} /> Save Profile Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}