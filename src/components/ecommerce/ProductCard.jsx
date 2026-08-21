import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';

export default function ProductCard({ product, onQuickView }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative flex flex-col bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/90 dark:border-zinc-800/90 shadow-subtle hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Image container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800/60">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-102 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Minimal Badge */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-tight uppercase bg-zinc-900/90 text-white dark:bg-zinc-100 dark:text-zinc-950 backdrop-blur-sm shadow-sm">
              {product.badge}
            </span>
          </div>
        )}

        {/* Discount tag */}
        {product.discountPercent > 0 && (
          <div className="absolute top-2.5 right-2.5">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500 text-white shadow-sm">
              -{product.discountPercent}%
            </span>
          </div>
        )}

        {/* Quick action overlay buttons */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-1 group-hover:translate-y-0">
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 mr-2 flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium rounded-lg shadow-sm border border-zinc-200/80 dark:border-zinc-700 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-zinc-500" /> Quick View
            </button>
          )}

          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="Wishlist"
            className={`p-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-700 shadow-sm transition-all ${
              isWishlisted
                ? 'bg-rose-500 text-white border-rose-500 hover:bg-rose-600'
                : 'bg-white/95 dark:bg-zinc-900/95 text-zinc-600 dark:text-zinc-300 hover:text-rose-500 hover:bg-zinc-50 dark:hover:bg-zinc-800'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider truncate">
            {product.categoryName}
          </span>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 shrink-0">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-zinc-400 font-normal text-[10px]">({product.reviewCount})</span>
          </div>
        </div>

        <Link
          to={`/product/${product.slug || product.id}`}
          className="font-medium text-zinc-900 dark:text-zinc-100 text-sm line-clamp-2 hover:text-medusa-600 dark:hover:text-medusa-400 transition-colors mb-2 leading-snug"
        >
          {product.name}
        </Link>

        {/* Pricing & Add to Cart button */}
        <div className="mt-auto pt-2.5 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-[11px] text-zinc-400 line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              In Stock ({product.stock})
            </span>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            aria-label="Add to cart"
            className="p-2 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all shadow-sm active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
