import { useState } from 'react';
import { Package, PlusSquare, Trash2, Edit3 } from 'lucide-react';
import './Products.css';

export default function Products({ products, onAddNewClick, onDeleteProduct }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Products</h1>
          <p>View, filter, and manage all your onboarded Grab26 products.</p>
        </div>
        <button className="btn-primary" onClick={onAddNewClick}>
          <PlusSquare size={17} /> Add New Product
        </button>
      </div>

      <div className="panel-card">
        <div className="products-toolbar">
          <div className="panel-title">
            <Package size={18} /> All Products ({filteredProducts.length})
          </div>

          <div className="products-filters">
            <input
              type="text"
              className="filter-input"
              placeholder="Search by product name or ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Clothing">Clothing</option>
              <option value="Footwear">Footwear</option>
              <option value="Electronics">Electronics</option>
              <option value="Accessories">Accessories</option>
              <option value="Beauty">Beauty</option>
              <option value="Home">Home</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">No matching products found.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Sizes</th>
                <th>MRP</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.id}</strong></td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{p.sizes || '-'}</td>
                  <td>{p.mrp || '-'}</td>
                  <td><strong>{p.price}</strong></td>
                  <td>{p.stock}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        p.stock < 10 ? 'status-pending' : 'status-delivered'
                      }`}
                    >
                      {p.stock < 10 ? 'Low Stock' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="action-icons">
                      <button className="icon-btn" title="Edit">
                        <Edit3 size={15} />
                      </button>
                      <button
                        className="icon-btn delete"
                        title="Delete"
                        onClick={() => onDeleteProduct && onDeleteProduct(p.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}