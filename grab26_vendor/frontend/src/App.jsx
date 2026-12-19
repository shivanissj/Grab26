import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import OnboardProduct from './pages/OnboardProduct';
import Products from './pages/Products';
import Returns from './pages/Returns';
import Orders from './pages/Orders';
import Inventory from './pages/Inventory';
import Revenue from './pages/Revenue';
import Tickets from './pages/Tickets';
import Notifications from './pages/Notifications';
import Reports from './pages/Reports';
import ProfileSettings from './pages/ProfileSettings';
import './index.css';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const [products, setProducts] = useState([
    {
      id: 'P-101',
      name: 'Silk Cotton Kurti',
      category: 'Clothing',
      price: '₹1,299',
      mrp: '₹1,999',
      stock: 42,
      sizes: 'M, L, XL',
      status: 'Active',
    },
    {
      id: 'P-102',
      name: 'Leather Sling Bag',
      category: 'Accessories',
      price: '₹899',
      mrp: '₹1,499',
      stock: 18,
      sizes: '-',
      status: 'Active',
    },
  ]);

  const orders = [
    { id: '#GR26-10428', customer: 'Priya Sharma', amount: '₹2,450', status: 'Delivered', date: 'Dec 17, 2026' },
    { id: '#GR26-10427', customer: 'Rahul Verma', amount: '₹1,799', status: 'Processing', date: 'Dec 16, 2026' },
    { id: '#GR26-10426', customer: 'Sneha Patel', amount: '₹3,299', status: 'Shipped', date: 'Dec 15, 2026' },
  ];

  const handleAddProduct = (newItem) => {
    setProducts([newItem, ...products]);
    setActivePage('products');
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="main-area">
        <Topbar
          notifCount={2}
          onNotifClick={() => setActivePage('notifications')}
        />

        <div className="content-body">
          {activePage === 'dashboard' && (
            <Dashboard
              productCount={products.length}
              ticketCount={2}
              orders={orders}
              onViewOrders={() => setActivePage('orders')}
            />
          )}
          {activePage === 'tickets' && <Tickets />}
          {activePage === 'orders' && <Orders />}
          {activePage === 'notifications' && <Notifications />}
          {activePage === 'profile' && <ProfileSettings />}
          {activePage === 'reports' && <Reports />}
          {activePage === 'inventory' && <Inventory />}
          {activePage === 'revenue' && <Revenue />}
          {activePage === 'onboard' && (
            <OnboardProduct onAddProduct={handleAddProduct} />
          )}
          {activePage === 'products' && (
            <Products
              products={products}
              onAddNewClick={() => setActivePage('onboard')}
              onDeleteProduct={handleDeleteProduct}
            />
          )}
          {activePage === 'returns' && <Returns />}
        </div>
      </div>
    </div>
  );
}