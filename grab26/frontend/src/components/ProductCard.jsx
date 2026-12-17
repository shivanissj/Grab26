import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { api, useStore } from '../store';

export const off = p => (p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0);

export default function ProductCard({ p }) {
  const { add, user, say } = useStore();
  const discount = off(p);

  const wish = async () => {
    if (!user) return say('Log in to save products');
    await api.post('/me/wishlist', { productId: p._id });
    say('Saved to wishlist');
  };

  return (
    <div className="card overflow-hidden flex flex-col group hover:shadow-card hover:-translate-y-0.5 transition-all duration-200">
      <div className="relative aspect-square bg-beige-card overflow-hidden">
        <Link to={`/products/${p.slug}`} className="block w-full h-full">
          <img
            src={p.images[0]?.url}
            alt={p.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        <button
          onClick={wish}
          aria-label="Wishlist"
          className="absolute top-2.5 right-2.5 bg-white/95 text-burg rounded-full p-2 shadow-sm hover:bg-burg hover:text-cream transition"
        >
          <Heart size={15} />
        </button>
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-burg text-cream text-[11px] font-medium px-2.5 py-0.5 rounded-full shadow-sm">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        {p.brand && <span className="text-[11px] uppercase tracking-wider text-muted font-medium">{p.brand}</span>}
        <Link to={`/products/${p.slug}`} className="text-sm font-semibold text-ink hover:text-burg transition line-clamp-2 leading-snug">
          {p.name}
        </Link>
        <div className="flex items-center gap-1 text-xs text-muted">
          <Star size={12} className="fill-amber-500 text-amber-500" />
          <span className="font-medium text-ink">{p.rating}</span>
          <span>({p.numReviews})</span>
        </div>
        <div className="flex items-baseline gap-2 pt-0.5">
          <b className="text-base font-bold text-burg">₹{p.price.toLocaleString('en-IN')}</b>
          {discount > 0 && (
            <s className="text-xs text-muted">₹{p.originalPrice.toLocaleString('en-IN')}</s>
          )}
        </div>
        <button
          disabled={p.stock < 1}
          onClick={() => add(p, 1, p.colors[0], p.sizes[0])}
          className="btn w-full mt-auto pt-2 !py-2 text-xs"
        >
          <ShoppingBag size={14} />
          {p.stock < 1 ? 'Out of stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
