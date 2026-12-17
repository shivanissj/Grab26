import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, RotateCcw, ShieldCheck, Headphones, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { api } from '../store';
import ProductCard from '../components/ProductCard';

const slides = [
  {
    eyebrow: 'PREMIUM E-COMMERCE MARKETPLACE',
    title: ['Shop Smarter.', 'Live Better.'],
    subtitle: 'Premium Quality • Best Prices • Trusted Marketplace',
    cta: 'Shop Now',
    link: '/products',
    badgeTop: 'UP TO',
    badgeMain: '70%',
    badgeBottom: 'OFF'
  },
  {
    eyebrow: 'CURATED LUXURY COLLECTION',
    title: ['Timeless Style.', 'Everyday Value.'],
    subtitle: 'Handpicked Designers • Authentic Craft • Fast Delivery',
    cta: 'Explore Arrivals',
    link: '/products?sort=newest',
    badgeTop: 'NEW',
    badgeMain: '2026',
    badgeBottom: 'EDIT'
  },
  {
    eyebrow: 'SPECIAL WEEKEND DEALS',
    title: ['Big Savings.', 'Bold Choices.'],
    subtitle: 'Limited-Time Offers • Use Code GRAB10 at Checkout',
    cta: 'View Deals',
    link: '/products?discount=30',
    badgeTop: 'EXTRA',
    badgeMain: '10%',
    badgeBottom: 'GRAB10'
  }
];

const Row = ({ title, params, viewAll = '/products' }) => {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    api.get('/products', { params: { limit: 4, page, ...params } }).then(r => {
      setData(r.data.data || []);
      setPages(r.data.pages || 1);
    });
  }, [page]);

  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="font-serif text-2xl sm:text-[28px] font-bold text-burg-dark">{title}</h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={`Previous ${title}`}
              disabled={page <= 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className="w-8 h-8 rounded-full border border-line bg-white text-ink grid place-items-center hover:border-burg hover:text-burg disabled:opacity-40 transition"
            >
              <ArrowLeft size={14} />
            </button>
            <button
              type="button"
              aria-label={`Next ${title}`}
              disabled={page >= pages}
              onClick={() => setPage(p => Math.min(pages, p + 1))}
              className="w-8 h-8 rounded-full border border-line bg-white text-ink grid place-items-center hover:border-burg hover:text-burg disabled:opacity-40 transition"
            >
              <ArrowRight size={14} />
            </button>
          </div>
          <Link to={viewAll} className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-burg hover:underline">
            View all <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {data
          ? data.map(p => <ProductCard key={p._id} p={p} />)
          : [...Array(4)].map((_, i) => <div key={i} className="aspect-[3/4] bg-beige-light animate-pulse rounded-2xl" />)}
      </div>
    </section>
  );
};

export default function Home() {
  const [cats, setCats] = useState([]);
  const [slide, setSlide] = useState(0);
  const [bannerSrc, setBannerSrc] = useState('/assets/home-page/banner1.png');
  const [bannerFailed, setBannerFailed] = useState(false);

  useEffect(() => {
    api.get('/categories').then(r => setCats(r.data.data || []));
  }, []);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = slides[slide];

  const handleBannerError = () => {
    if (bannerSrc.endsWith('banner1.png')) {
      setBannerSrc('/assets/home-page/image.png');
    } else {
      setBannerFailed(true);
    }
  };

  return (
    <>
      {/* Full-Width Hero Banner with small side gap and rounded corners */}
      <section className="relative w-full px-2 sm:px-3 z-30 pointer-events-none">
        {/* Desktop & Tablet Wide Banner */}
        <div className="hidden md:block relative w-full md:-mt-[58px] lg:-mt-[68px] xl:-mt-[74px] md:h-[340px] lg:h-[390px] xl:h-[420px] rounded-b-2xl overflow-hidden pointer-events-none">
          {!bannerFailed ? (
            <img
              src={bannerSrc}
              onError={handleBannerError}
              alt="Grab26 Featured Collection"
              className="w-full h-full object-cover object-top block select-none pointer-events-none"
            />
          ) : (
            <div
              className="w-full h-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 72% 48%, rgba(138, 22, 46, 0.72) 0%, rgba(74, 13, 24, 0.96) 52%, #2B050D 100%)'
              }}
            />
          )}

          {/* Text & CTA Overlay centered inside the burgundy area */}
          <div className="absolute inset-x-0 top-[25%] bottom-0 z-20 flex items-center pointer-events-none">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full flex items-center justify-between gap-6">
              <div className="max-w-md lg:max-w-lg text-cream">
                <div className="flex items-center gap-3 text-[10px] lg:text-[11px] tracking-[0.2em] uppercase text-beige-warm/90 font-medium">
                  <span>{current.eyebrow}</span>
                  <span className="w-10 h-px bg-beige-warm/50" />
                </div>

                <h1 className="font-serif text-3xl lg:text-[44px] xl:text-[50px] font-bold leading-[1.06] mt-2 text-white">
                  {current.title[0]}
                  <br />
                  {current.title[1]}
                </h1>

                <p className="mt-2 lg:mt-2.5 text-xs lg:text-sm text-beige-warm/90 font-normal">
                  {current.subtitle}
                </p>

                <div className="mt-3.5 lg:mt-4 pointer-events-auto w-fit">
                  <Link
                    to={current.link}
                    className="bg-cream text-burg font-semibold text-xs lg:text-sm rounded-full px-5 lg:px-6 py-2 lg:py-2.5 inline-flex items-center gap-2 hover:bg-white transition shadow-md"
                  >
                    {current.cta} <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="mt-3.5 lg:mt-4 flex items-center gap-2 pointer-events-auto w-fit">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Slide ${i + 1}`}
                      onClick={() => setSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === slide ? 'w-6 bg-cream' : 'w-2 bg-cream/35 hover:bg-cream/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right Promo Medallion */}
              <div className="hidden lg:flex w-28 h-28 xl:w-32 xl:h-32 mr-2 xl:mr-4 rounded-full border border-beige-warm/25 bg-burg-deep/55 backdrop-blur-sm flex-col items-center justify-center text-center text-cream shadow-lg shrink-0 relative">
                <Sparkles size={13} className="text-beige-warm absolute top-3.5 right-5" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-beige-warm/80">{current.badgeTop}</span>
                <span className="font-serif text-3xl xl:text-4xl font-bold leading-none my-0.5">{current.badgeMain}</span>
                <span className="text-[11px] tracking-[0.18em] uppercase text-beige-warm/90">{current.badgeBottom}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div
          className="md:hidden mx-3 mt-3 rounded-2xl p-6 text-cream shadow-card pointer-events-auto"
          style={{
            background:
              'radial-gradient(circle at 78% 35%, rgba(138, 22, 46, 0.75) 0%, rgba(74, 13, 24, 0.98) 58%, #2B050D 100%)'
          }}
        >
          <p className="text-[10px] tracking-[0.18em] uppercase text-beige-warm/90 font-medium">{current.eyebrow}</p>
          <h1 className="font-serif text-3xl font-bold leading-tight mt-2 text-white">
            {current.title[0]}<br />{current.title[1]}
          </h1>
          <p className="mt-2.5 text-xs text-beige-warm/90">{current.subtitle}</p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <Link
              to={current.link}
              className="bg-cream text-burg font-semibold text-xs rounded-full px-5 py-2 inline-flex items-center gap-1.5"
            >
              {current.cta} <ArrowRight size={14} />
            </Link>
            <div className="flex items-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-5 bg-cream' : 'w-1.5 bg-cream/35'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Divided Trust Strip */}
      <section className="w-full px-2 sm:px-3 mt-3 relative z-20">
        <div className="bg-beige-light border border-line rounded-xl px-4 py-4 md:py-4.5 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x md:divide-beige-warm">
          {[
            [Truck, 'Free Shipping', 'On orders above ₹999'],
            [RotateCcw, 'Easy Returns', 'Within 7 days'],
            [ShieldCheck, 'Secure Payments', '100% secure'],
            [Headphones, '24/7 Support', 'Always here']
          ].map(([Icon, title, sub]) => (
            <div key={title} className="flex items-center md:justify-center gap-3 md:px-4">
              <div className="w-9 h-9 rounded-full bg-cream border border-line/80 grid place-items-center text-burg shrink-0">
                <Icon size={18} strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-ink leading-tight">{title}</p>
                <p className="text-[11px] text-muted mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-2xl sm:text-[28px] font-bold text-burg-dark">Shop by Category</h2>
          <Link to="/products" className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-burg transition">
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {cats.map(c => (
            <Link
              key={c._id}
              to={`/products?category=${c.slug}`}
              className="group bg-beige-card border border-line/70 rounded-2xl p-3 text-center hover:border-burg/40 hover:shadow-soft hover:-translate-y-0.5 transition-all"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-white/70 mb-2.5">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="block text-xs font-semibold text-ink group-hover:text-burg transition truncate">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3-Card Promo Bento Row */}
      <section className="max-w-7xl mx-auto px-4 mt-10 grid md:grid-cols-3 gap-4">
        <Link
          to="/products?discount=30"
          className="relative overflow-hidden rounded-2xl p-6 min-h-[168px] flex flex-col justify-between text-cream shadow-soft group"
          style={{ background: 'linear-gradient(125deg, #320610 0%, #641021 100%)' }}
        >
          <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-300" />
          <div className="relative z-10">
            <p className="text-xs font-medium text-beige-warm">Up to</p>
            <p className="font-serif text-4xl font-bold leading-tight text-white">70% OFF</p>
            <p className="text-xs text-beige-warm/90 mt-1">On Fashion Essentials</p>
          </div>
          <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 w-fit bg-beige-warm text-burg-dark text-xs font-semibold px-4 py-1.5 rounded-full group-hover:bg-cream transition">
            Shop the Deal <ArrowRight size={13} />
          </span>
        </Link>

        <Link
          to="/products?sort=newest"
          className="relative overflow-hidden rounded-2xl p-6 min-h-[168px] flex flex-col justify-between border border-line bg-gradient-to-br from-[#FBF4EC] via-[#F2E3D3] to-[#E6CEBA] shadow-soft group"
        >
          <div className="pointer-events-none absolute -right-8 top-0 w-36 h-full bg-gradient-to-l from-burg/25 to-transparent" />
          <div className="relative z-10">
            <p className="font-serif text-3xl font-bold text-burg-dark leading-none">Luxury</p>
            <p className="font-serif text-xl font-semibold text-ink mt-1">in Every Detail</p>
            <p className="text-xs text-muted mt-1.5">Discover Premium Collection</p>
          </div>
          <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 w-fit bg-burg text-cream text-xs font-semibold px-4 py-1.5 rounded-full group-hover:bg-burg-dark transition">
            Explore Now <ArrowRight size={13} />
          </span>
        </Link>

        <Link
          to="/products?sort=selling"
          className="relative overflow-hidden rounded-2xl p-6 min-h-[168px] flex flex-col justify-between text-cream shadow-soft group"
          style={{ background: 'linear-gradient(125deg, #470A16 0%, #731326 100%)' }}
        >
          <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-300" />
          <div className="relative z-10">
            <p className="font-serif text-2xl font-bold text-white leading-snug">Special Weekend Deals</p>
            <p className="text-xs text-beige-warm/90 mt-1">Grab the Best Offers!</p>
          </div>
          <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 w-fit bg-cream text-burg-dark text-xs font-semibold px-4 py-1.5 rounded-full group-hover:bg-white transition">
            Shop Now <ArrowRight size={13} />
          </span>
        </Link>
      </section>

      <Row title="Featured Products" params={{ featured: true }} viewAll="/products?featured=true" />
      <Row title="Best Sellers" params={{ sort: 'selling' }} viewAll="/products?sort=selling" />
      <Row title="New Arrivals" params={{ sort: 'newest' }} viewAll="/products?sort=newest" />
    </>
  );
}
