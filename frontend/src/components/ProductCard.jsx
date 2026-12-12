import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function ProductCard({ product, showHighlights = false }) {
  const { wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.shortTitle || product.title);
  };

  return (
    <article className="relative group bg-light-surface rounded border border-light-outline-variant p-3.5 hover:shadow-md transition-all duration-state-change flex flex-col justify-between h-full">
      {!product.inStock ? (
        <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-sm bg-light-outline text-white font-label text-label-sm font-bold tracking-wide uppercase">
          Out of Stock
        </span>
      ) : (
        product.badge && (
          <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-sm bg-emerald-green text-white font-label text-label-sm font-bold tracking-wide uppercase">
            {product.badge}
          </span>
        )
      )}

      <button
        type="button"
        onClick={handleWishlistClick}
        aria-label={isWishlisted ? `Remove ${product.shortTitle} from wishlist` : `Add ${product.shortTitle} to wishlist`}
        className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 flex items-center justify-center transition-colors duration-state-change ${
          isWishlisted ? 'text-error' : 'text-light-on-surface-variant hover:text-error'
        }`}
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
      </button>

      <Link to={`/product/${product.id}`} className="flex flex-col gap-2.5 flex-1 justify-between">
        <div className="flex flex-col gap-2.5">
          <div className="aspect-square w-full bg-light-surface rounded overflow-hidden flex items-center justify-center p-2">
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-state-change"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
              {product.brand}
            </span>
            <h3 className="font-title text-title-sm text-light-on-surface group-hover:text-royal-blue line-clamp-2 min-h-[40px]">
              {showHighlights ? product.title : product.shortTitle || product.title}
            </h3>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-green text-white font-label text-label-md font-bold tabular-nums">
                <span>{product.rating.toFixed(1)}</span>
                <Star className="w-3 h-3 fill-current" aria-hidden="true" />
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                ({product.ratingsCount.toLocaleString('en-IN')})
              </span>
            </div>
            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-royal-blue bg-blue-tint px-1.5 py-0.5 rounded-sm shrink-0">
              <ShieldCheck className="w-3 h-3" />
              Assured
            </span>
          </div>

          {showHighlights && product.highlights?.length > 0 && (
            <ul className="flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant list-disc pl-4">
              {product.highlights.slice(0, 3).map((hl, i) => (
                <li key={i} className="line-clamp-1">
                  {hl}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          className={`flex flex-col gap-1 tabular-nums ${
            showHighlights ? 'pt-3 mt-3 border-t border-light-outline-variant' : 'pt-2'
          }`}
        >
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-title text-title-md font-bold text-light-on-surface">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <>
                <span className="font-body text-body-sm text-light-on-surface-variant line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="font-label text-label-md text-emerald-text font-bold">
                  {product.discountPercent}% off
                </span>
              </>
            )}
          </div>
          <span className="font-label text-label-sm text-emerald-text font-semibold">
            Free Delivery
          </span>
        </div>
      </Link>
    </article>
  );
}
