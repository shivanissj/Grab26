import { useEffect, useState } from 'react'; import { useSearchParams } from 'react-router-dom'; import { api } from '../store'; import ProductCard from '../components/ProductCard';
export default function Products() {
  const [sp, setSp] = useSearchParams(), [res, setRes] = useState(null), [cats, setCats] = useState([]), [brands, setBrands] = useState([]), [show, setShow] = useState(false), [loading, setLoading] = useState(true);
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); n.delete('page'); setSp(n); };
  useEffect(() => { api.get('/categories').then(r => setCats(r.data.data)); api.get('/brands').then(r => setBrands(r.data.data)); }, []);
  useEffect(() => { setLoading(true); const t = setTimeout(() => api.get('/products', { params: Object.fromEntries(sp) }).then(r => setRes(r.data)).finally(() => setLoading(false)), 250); return () => clearTimeout(t); }, [sp]);
  const page = +sp.get('page') || 1;
  const F = <div className="space-y-5 text-sm">
    <div><p className="font-medium mb-2">Category</p>{cats.map(c => <label key={c._id} className="flex gap-2 py-0.5"><input type="radio" checked={sp.get('category') === c.slug} onChange={() => set('category', c.slug)} />{c.name}</label>)}</div>
    <div><p className="font-medium mb-2">Brand</p><select className="inp" value={sp.get('brand') || ''} onChange={e => set('brand', e.target.value)}><option value="">All</option>{brands.map(b => <option key={b}>{b}</option>)}</select></div>
    <div><p className="font-medium mb-2">Price (₹)</p><div className="flex gap-2"><input className="inp" type="number" placeholder="Min" defaultValue={sp.get('minPrice') || ''} onBlur={e => set('minPrice', e.target.value)} /><input className="inp" type="number" placeholder="Max" defaultValue={sp.get('maxPrice') || ''} onBlur={e => set('maxPrice', e.target.value)} /></div></div>
    <div><p className="font-medium mb-2">Rating</p><select className="inp" value={sp.get('rating') || ''} onChange={e => set('rating', e.target.value)}><option value="">Any</option><option value="4">4★ & up</option><option value="3">3★ & up</option></select></div>
    <div><p className="font-medium mb-2">Discount</p><select className="inp" value={sp.get('discount') || ''} onChange={e => set('discount', e.target.value)}><option value="">Any</option><option value="10">10%+</option><option value="30">30%+</option><option value="50">50%+</option></select></div>
    <label className="flex gap-2"><input type="checkbox" checked={sp.get('inStock') === 'true'} onChange={e => set('inStock', e.target.checked ? 'true' : '')} />In stock only</label>
    <button className="btn-o w-full" onClick={() => setSp({})}>Clear all filters</button></div>;
  return <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-[240px_1fr] gap-8">
    <aside className="hidden lg:block card p-5 h-fit">{F}</aside>
    {show && <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setShow(false)}><div className="bg-cream w-80 max-w-[85%] h-full p-5 overflow-auto" onClick={e => e.stopPropagation()}>{F}<button className="btn w-full mt-4" onClick={() => setShow(false)}>Show results</button></div></div>}
    <div><div className="flex flex-wrap items-center justify-between gap-3 mb-4"><p className="text-sm text-muted">{res?.total ?? '…'} products{sp.get('q') && ` for “${sp.get('q')}”`}</p>
      <div className="flex gap-2"><button className="btn-o lg:hidden" onClick={() => setShow(true)}>Filters</button>
        <select className="inp !w-auto" value={sp.get('sort') || ''} onChange={e => set('sort', e.target.value)}><option value="">Sort by</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="newest">Newest First</option><option value="selling">Best Selling</option><option value="rating">Highest Rated</option><option value="popular">Popularity</option></select></div></div>
      {loading && !res ? <p>Loading…</p> : res?.data.length === 0 ? <div className="card p-10 text-center"><p className="font-medium">No products match</p><p className="text-sm text-muted mt-1">Try different keywords or clear your filters.</p></div>
        : <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 transition ${loading ? 'opacity-50' : ''}`}>{res?.data.map(p => <ProductCard key={p._id} p={p} />)}</div>}
      {res?.pages > 1 && <div className="flex justify-center gap-2 mt-8">{[...Array(res.pages)].map((_, i) => <button key={i} onClick={() => { const n = new URLSearchParams(sp); n.set('page', i + 1); setSp(n); window.scrollTo(0, 0); }} className={page === i + 1 ? 'btn !px-3' : 'btn-o !px-3'}>{i + 1}</button>)}</div>}</div></div>;
}
