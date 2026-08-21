import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';

export default function ProductCard({ product, onQuickView }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-amber-500/5 transition-all duration-300 overflow-hidden">
      {/* Image container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-slate-900/90 text-white dark:bg-amber-500 dark:text-slate-950 backdrop-blur-md shadow-sm">
              {product.badge}
            </span>
          </div>
        )}

        {/* Discount tag */}
        {product.discountPercent > 0 && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 rounded-lg text-[11px] font-extrabold bg-rose-500 text-white shadow-sm">
              -{product.discountPercent}%
            </span>
          </div>
        )}

        {/* Quick action overlay buttons */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 mr-2 flex items-center justify-center gap-1.5 py-2 px-3 bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 text-xs font-semibold rounded-xl shadow-lg backdrop-blur-sm transition-colors"
            >
              <Eye className="w-3.5 h-3.5" /> Quick View
            </button>
          )}

          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="Wishlist"
            className={`p-2 rounded-xl backdrop-blur-sm shadow-lg transition-all ${
              isWishlisted
                ? 'bg-rose-500 text-white hover:bg-rose-600'
                : 'bg-white/95 dark:bg-slate-900/95 text-slate-600 dark:text-slate-300 hover:text-rose-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider truncate">
            {product.categoryName}
          </span>
          <div className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-400 font-normal text-[11px]">({product.reviewCount})</span>
          </div>
        </div>

        <Link
          to={`/product/${product.slug || product.id}`}
          className="font-bold text-slate-900 dark:text-white text-sm sm:text-base line-clamp-2 hover:text-amber-600 dark:hover:text-amber-400 transition-colors mb-2 leading-snug"
        >
          {product.name}
        </Link>

        {/* Pricing & Add to Cart button */}
        <div className="mt-auto pt-3 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              In Stock ({product.stock} left)
            </span>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            aria-label="Add to cart"
            className="p-2.5 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 dark:hover:bg-amber-500 text-white transition-all shadow-md active:scale-90"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
