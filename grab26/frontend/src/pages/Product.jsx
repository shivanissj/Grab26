import { useEffect, useState } from 'react'; import { useParams, useNavigate } from 'react-router-dom'; import { Star, Heart } from 'lucide-react'; import { api, useStore } from '../store'; import ProductCard, { off } from '../components/ProductCard';
export default function Product() {
  const { id } = useParams(), nav = useNavigate(), { add, user, say } = useStore(), [d, setD] = useState(null), [img, setImg] = useState(0), [color, setColor] = useState(), [size, setSize] = useState(), [qty, setQty] = useState(1), [err, setErr] = useState(false);
  useEffect(() => { setD(null); api.get('/products/' + id).then(r => { setD(r.data); setColor(r.data.data.colors[0]); setSize(r.data.data.sizes[0]); setImg(0); setQty(1); }).catch(() => setErr(true)); window.scrollTo(0, 0); }, [id]);
  if (err) return <p className="p-10 text-center">Product not found.</p>; if (!d) return <p className="p-10 text-center">Loading…</p>;
  const p = d.data;
  return <div className="max-w-7xl mx-auto px-4 py-8"><div className="grid md:grid-cols-2 gap-8">
    <div><img src={p.images[img]?.url} alt={p.name} className="card w-full aspect-square object-cover" /><div className="flex gap-2 mt-3">{p.images.map((im, i) => <img key={i} src={im.url} alt="" onClick={() => setImg(i)} className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 ${i === img ? 'border-burg' : 'border-line'}`} />)}</div></div>
    <div className="space-y-4"><p className="text-sm text-muted">{p.brand} · {p.category?.name}</p><h1 className="font-serif text-3xl text-burg">{p.name}</h1>
      <div className="flex items-center gap-1 text-sm"><Star size={16} className="fill-amber-500 text-amber-500" />{p.rating} <span className="text-muted">({p.numReviews.toLocaleString()} reviews)</span></div>
      <div className="flex items-baseline gap-3"><b className="text-3xl text-burg">₹{p.price.toLocaleString('en-IN')}</b>{off(p) > 0 && <><s className="text-muted">₹{p.originalPrice.toLocaleString('en-IN')}</s><span className="bg-ok text-white text-xs px-2 py-0.5 rounded">{off(p)}% OFF</span></>}</div>
      <p className="text-sm text-muted">{p.description}</p>
      {p.colors.length > 0 && <div><p className="text-sm font-medium mb-2">Color: {color}</p><div className="flex gap-2 flex-wrap">{p.colors.map(c => <button key={c} onClick={() => setColor(c)} className={c === color ? 'btn !py-1.5' : 'btn-o !py-1.5'}>{c}</button>)}</div></div>}
      {p.sizes.length > 0 && <div><p className="text-sm font-medium mb-2">Size</p><div className="flex gap-2 flex-wrap">{p.sizes.map(c => <button key={c} onClick={() => setSize(c)} className={c === size ? 'btn !py-1.5' : 'btn-o !py-1.5'}>{c}</button>)}</div></div>}
      <p className={`text-sm ${p.stock > 0 ? 'text-ok' : 'text-sale'}`}>{p.stock > 5 ? 'In stock' : p.stock > 0 ? `Only ${p.stock} left` : 'Out of stock'}</p>
      <div className="flex items-center gap-3"><div className="flex items-center border border-line rounded-lg bg-white"><button className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span className="w-8 text-center">{qty}</span><button className="px-3 py-2" onClick={() => setQty(Math.min(p.stock, qty + 1))}>+</button></div>
        <button disabled={!p.stock} className="btn-o" onClick={() => add(p, qty, color, size)}>Add to Cart</button><button disabled={!p.stock} className="btn" onClick={() => { add(p, qty, color, size); nav('/checkout'); }}>Buy Now</button>
        <button aria-label="Wishlist" onClick={async () => { if (!user) return say('Log in to save products'); await api.post('/me/wishlist', { productId: p._id }); say('Saved to wishlist'); }}><Heart className="text-burg" /></button></div></div></div>
    {d.related.length > 0 && <section className="mt-14"><h2 className="font-serif text-2xl text-burg mb-4">Related Products</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{d.related.map(r => <ProductCard key={r._id} p={r} />)}</div></section>}</div>;
}
