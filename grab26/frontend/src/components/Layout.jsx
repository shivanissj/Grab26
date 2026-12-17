import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, Globe, LayoutGrid, Tag } from 'lucide-react';
import { api, useStore } from '../store';

const navLinks = [
  ['Home', '/'],
  ['Deals', '/products?discount=30'],
  ['New Arrivals', '/products?sort=newest'],
  ['Best Sellers', '/products?sort=selling'],
  ['Vendors', '/products'],
  ['Track Order', '/account/orders']
];

const iconProps = { width: 21, height: 21, viewBox: '0 0 24 24', 'aria-hidden': true };
const navIcons = {
  Home: (
    <svg {...iconProps} fill="currentColor">
      <path d="M11.3 2.7a1 1 0 0 1 1.4 0l8.5 7.7a1 1 0 0 1-.7 1.7H19v8a1.5 1.5 0 0 1-1.5 1.5H15v-5.5a3 3 0 0 0-6 0v5.5H6.5A1.5 1.5 0 0 1 5 20.1v-8H3.5a1 1 0 0 1-.7-1.7l8.5-7.7Z" />
    </svg>
  ),
  Deals: (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.6 2.6a2 2 0 0 1 1.4-.6h5a2 2 0 0 1 2 2v5a2 2 0 0 1-.6 1.4l-8.8 8.8a2 2 0 0 1-2.8 0l-4-4a2 2 0 0 1 0-2.8l8.8-8.8Z" />
      <circle cx="16.5" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  ),
  'New Arrivals': (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 2.5 14.3 9.7 21.5 12 14.3 14.3 12 21.5 9.7 14.3 2.5 12 9.7 9.7 12 2.5Z" />
    </svg>
  ),
  'Best Sellers': (
    <svg {...iconProps} fill="currentColor">
      <path d="M7 3h10v2h3a1 1 0 0 1 1 1v2.5A4.5 4.5 0 0 1 16.5 13h-.3A5 5 0 0 1 13 15.8V18h3a1 1 0 0 1 1 1v2H7v-2a1 1 0 0 1 1-1h3v-2.2A5 5 0 0 1 7.8 13h-.3A4.5 4.5 0 0 1 3 8.5V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1.5A2.5 2.5 0 0 0 7.5 11H7V7Zm10 0v4h-.5A2.5 2.5 0 0 0 19 8.5V7h-2Z" />
    </svg>
  ),
  Vendors: (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10v8.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V10" />
      <path d="M3 7.5 4.7 4h14.6L21 7.5a2.3 2.3 0 0 1-4.5 0 2.3 2.3 0 0 1-4.5 0 2.3 2.3 0 0 1-4.5 0 2.3 2.3 0 0 1-4.5 0Z" />
      <path d="M10 20v-4.5a2 2 0 0 1 4 0V20" />
    </svg>
  ),
  'Track Order': (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.8 4.2 7v8.2l7.8 4.3 2-.9" />
      <path d="M12 2.8 19.8 7v3.8" />
      <path d="M4.2 7 12 11.3 19.8 7" />
      <path d="M8.1 4.9 15.9 9.1" />
      <path d="M12 11.3v8.2" />
      <path fill="currentColor" stroke="none" d="M18.2 12a3.3 3.3 0 0 0-3.3 3.3c0 2.4 3.3 6.2 3.3 6.2s3.3-3.8 3.3-6.2A3.3 3.3 0 0 0 18.2 12Zm0 4.5a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z" />
    </svg>
  )
};

export default function Layout() {
  const { user, count, logout } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [cats, setCats] = useState([]);
  const [q, setQ] = useState('');
  const dropRef = useRef(null);

  useEffect(() => {
    api.get('/categories').then(r => setCats(r.data.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    const close = e => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setCatOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    setCatOpen(false);
    setOpen(false);
  }, [loc.pathname, loc.search]);

  const go = e => {
    e.preventDefault();
    nav('/products?q=' + encodeURIComponent(q));
    setOpen(false);
  };

  const isActive = href => {
    if (href === '/') return loc.pathname === '/';
    return loc.pathname + loc.search === href;
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      {/* Top Announcement Bar */}
      <div className="bg-burg-dark text-cream/95 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between gap-4">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-beige-warm/90">
            <Tag size={12} /> Grab26 Exclusive
          </span>
          <p className="mx-auto lg:mx-0 truncate font-normal tracking-wide">
            <span className="font-medium text-white">Up to 70% OFF</span> on Premium Brands
            <span className="mx-2 opacity-60">•</span>
            <span className="font-medium text-white">Free Shipping</span> on Orders Above ₹999
          </p>
          <div className="hidden sm:flex items-center gap-3 text-[11px] text-beige-warm/90 shrink-0">
            <Link to="/account/orders" className="hover:text-white transition">Track Order</Link>
            <span className="opacity-40">|</span>
            <a href="mailto:support@grab26.com" className="hover:text-white transition">Support</a>
            <span className="opacity-40">|</span>
            <span className="inline-flex items-center gap-1">
              <Globe size={12} /> EN <ChevronDown size={11} />
            </span>
          </div>
        </div>
      </div>

      {/* Main Light-Cream Sticky Header */}
      <header className={`bg-cream/95 backdrop-blur-md border-b border-line sticky top-0 ${catOpen ? 'z-50' : 'z-30'}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 md:flex-1 min-w-0">
            <button
              className="md:hidden p-1.5 -ml-1.5 text-burg"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>

            <Link to="/" className="flex items-center gap-2 shrink-0 group">
              <img
                src="/assets/home-page/logo1.png"
                alt="Grab26 logo"
                className="h-9 sm:h-10 w-auto object-contain"
              />
              <span className="font-serif text-xl sm:text-2xl font-bold text-burg tracking-tight">
                Grab26
              </span>
            </Link>
          </div>

          <form
            onSubmit={go}
            className="hidden md:flex w-full max-w-xl bg-white border border-line rounded-full items-center pl-5 pr-1.5 py-1 shadow-sm focus-within:border-burg/50 focus-within:ring-2 focus-within:ring-burg/10 transition"
          >
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search for products, brands and more..."
              className="flex-1 bg-transparent py-1.5 text-sm text-ink placeholder:text-muted/80 outline-none"
            />
            <button
              aria-label="Search"
              className="w-8 h-8 rounded-full bg-burg text-cream grid place-items-center hover:bg-burg-dark transition shrink-0"
            >
              <Search size={15} />
            </button>
          </form>

          <div className="md:flex-1 flex items-center justify-end gap-4 sm:gap-5 text-ink shrink-0">
            <Link
              to="/account/wishlist"
              aria-label="Wishlist"
              className="hover:text-burg transition p-1"
            >
              <Heart size={20} strokeWidth={1.75} />
            </Link>

            <Link
              to="/cart"
              className="relative hover:text-burg transition p-1"
              aria-label="Cart"
            >
              <ShoppingBag size={20} strokeWidth={1.75} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-1 bg-burg text-cream text-[10px] font-semibold rounded-full min-w-[17px] h-[17px] px-1 grid place-items-center shadow-sm">
                  {count}
                </span>
              )}
            </Link>

            {user ? (
              <Link
                to="/account"
                aria-label="Account"
                className="flex items-center gap-1.5 text-xs font-medium hover:text-burg transition"
              >
                <span className="w-7 h-7 rounded-full bg-beige-light border border-line grid place-items-center text-burg">
                  <User size={15} />
                </span>
                <span className="hidden sm:inline max-w-[90px] truncate">{user.name?.split(' ')[0]}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-1 text-xs sm:text-[13px] font-medium">
                <Link to="/login" className="hover:text-burg transition">Login</Link>
                <span className="text-muted hidden sm:inline">/</span>
                <Link to="/register" className="hover:text-burg transition hidden sm:inline">Register</Link>
              </div>
            )}
          </div>
        </div>

        {/* Sub-Navigation Bar */}
        <div className="hidden md:block border-t border-line/60 bg-cream/90">
          <div className="max-w-7xl mx-auto px-4 h-11 flex items-center justify-center gap-8 lg:gap-16 xl:gap-20 text-[13px] font-medium">
            <div className="relative" ref={dropRef}>
              <button
                type="button"
                onClick={() => setCatOpen(v => !v)}
                className="bg-burg text-cream rounded-full px-4 py-1.5 text-xs font-medium inline-flex items-center gap-2 hover:bg-burg-dark transition shadow-sm"
              >
                <LayoutGrid size={13} />
                <span>All Categories</span>
                <ChevronDown size={13} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
              </button>

              {catOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-line rounded-2xl shadow-card py-2 z-50">
                  <Link
                    to="/products"
                    className="block px-4 py-2 text-xs font-semibold text-burg hover:bg-beige-light transition"
                  >
                    All Products
                  </Link>
                  <div className="my-1 border-t border-line/60" />
                  {cats.map(c => (
                    <Link
                      key={c._id}
                      to={`/products?category=${c.slug}`}
                      className="block px-4 py-1.5 text-xs text-ink hover:bg-beige-light hover:text-burg transition"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <nav className="flex items-center gap-8 lg:gap-16 xl:gap-20">
              {navLinks.map(([name, href]) => {
                const active = isActive(href);
                return (
                  <Link
                    key={name}
                    to={href}
                    title={name}
                    aria-label={name}
                    className={`group relative inline-flex items-center justify-center py-1 border-b-2 transition ${
                      active
                        ? 'border-burg text-burg font-semibold'
                        : 'border-transparent text-ink/85 hover:text-burg'
                    }`}
                  >
                    <span
                      className={`transition-all duration-200 whitespace-nowrap ${
                        active ? 'opacity-0 scale-75' : 'group-hover:opacity-0 group-hover:scale-75'
                      }`}
                    >
                      {name}
                    </span>
                    <span
                      className={`absolute inset-0 grid place-items-center text-burg transition-all duration-200 ${
                        active
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100'
                      }`}
                    >
                      {navIcons[name]}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="md:hidden border-t border-line bg-cream px-4 py-4 space-y-3 text-sm">
            <form onSubmit={go} className="flex items-center bg-white border border-line rounded-full pl-3.5 pr-1.5 py-1">
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search products, brands…"
                className="flex-1 bg-transparent py-1 text-ink outline-none text-sm"
              />
              <button aria-label="Search" className="w-7 h-7 rounded-full bg-burg text-cream grid place-items-center">
                <Search size={14} />
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link to="/products" onClick={() => setOpen(false)} className="px-3 py-2 rounded-xl bg-burg text-cream text-xs font-medium text-center">
                All Categories
              </Link>
              {navLinks.map(([name, href]) => (
                <Link
                  key={name}
                  to={href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-xl bg-beige-light/80 text-ink text-xs font-medium text-center"
                >
                  {name}
                </Link>
              ))}
            </div>
            {user && (
              <button onClick={logout} className="text-xs text-burg underline pt-1">
                Logout
              </button>
            )}
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-burg-deep text-beige-light/85 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 text-sm text-center justify-items-center">
          <div className="flex flex-col items-center max-w-xs">
            <p className="font-serif text-2xl font-bold text-cream mb-4">Grab26</p>
            <p className="text-xs leading-relaxed text-beige-warm/80">
              Premium quality, curated essentials, best prices, and a trusted modern marketplace.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-cream font-semibold text-sm mb-4">Shop</p>
            <div className="flex flex-col items-center gap-3.5 text-xs">
              <Link to="/products" className="hover:text-white transition">All Categories</Link>
              <Link to="/products?discount=30" className="hover:text-white transition">Special Deals</Link>
              <Link to="/products?sort=newest" className="hover:text-white transition">New Arrivals</Link>
              <Link to="/products?sort=selling" className="hover:text-white transition">Best Sellers</Link>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-cream font-semibold text-sm mb-4">Support</p>
            <div className="flex flex-col items-center gap-3.5 text-xs">
              <p>Shipping Policy</p>
              <p>7-Day Easy Returns</p>
              <p>Privacy Policy</p>
              <p>Terms & Conditions</p>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-cream font-semibold text-sm mb-4">Contact</p>
            <div className="flex flex-col items-center gap-3.5 text-xs">
              <p>support@grab26.com</p>
              <p className="text-beige-warm/75">24/7 Customer Assistance</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-[11px] text-beige-warm/65">
          © {new Date().getFullYear()} Grab26. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
