import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import ProductGallery from '../../components/ecommerce/ProductGallery';
import ProductCard from '../../components/ecommerce/ProductCard';
import { formatPKR } from '../../utils/formatters';
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Share2,
  ChevronRight
} from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, addToCart, wishlist, toggleWishlist, addToast } = useApp();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Find product by slug or id
  const product = products.find(p => p.slug === id || p.id === id) || products[0];
  const isWishlisted = wishlist.includes(product?.id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Product Not Found</h2>
        <Link to="/shop" className="mt-4 inline-block text-amber-500 font-bold">Return to Shop &rarr;</Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast({ title: 'Product Link Copied', message: 'Share link copied to clipboard!', type: 'success' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 overflow-x-auto no-scrollbar">
        <Link to="/" className="hover:text-slate-900 dark:hover:text-white">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-slate-900 dark:hover:text-white">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${product.category}`} className="hover:text-slate-900 dark:hover:text-white">{product.categoryName}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-white truncate">{product.name}</span>
      </nav>

      {/* Main Product Details Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} />
        </div>

        {/* Right: Purchase Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">
                {product.categoryName}
              </span>
              <button
                onClick={handleShare}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Share Product"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviewCount} customer reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-base text-slate-400 line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
              {product.discountPercent > 0 && (
                <span className="px-2 py-0.5 rounded-md text-xs font-extrabold bg-rose-500 text-white">
                  Save {product.discountPercent}%
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>In Stock & Ready for Dispatched via Express Courier</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {product.shortDesc}
          </p>

          {/* Quantity & Buy Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-2xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold"
                >
                  -
                </button>
                <span className="px-3 py-2 text-xs font-extrabold text-slate-900 dark:text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart ({formatPKR(product.price * quantity)})</span>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-2xl border transition-colors ${
                  isWishlisted
                    ? 'border-rose-500 bg-rose-500/10 text-rose-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-500'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>Instant Buy Now</span>
            </button>
          </div>

          {/* Value props */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50">
              <Truck className="w-4 h-4 text-amber-500 mb-1" />
              <span>Free Delivery &gt; 5k</span>
            </div>
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50">
              <ShieldCheck className="w-4 h-4 text-emerald-500 mb-1" />
              <span>100% Genuine</span>
            </div>
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50">
              <RotateCcw className="w-4 h-4 text-blue-500 mb-1" />
              <span>7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Tabs */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'description', label: 'Detailed Description' },
            { id: 'specs', label: 'Technical Specifications' },
            { id: 'reviews', label: `Reviews (${product.reviewCount})` },
            { id: 'shipping', label: 'Shipping & Returns' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
          {activeTab === 'description' && (
            <div className="space-y-4">
              <p>{product.description}</p>
              <p>All items undergo rigorous quality assurance testing in our central Lahore inspection hub before seal application and courier dispatch.</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.specifications && Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="flex justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">{key}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{val}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs">
                <Star className="w-6 h-6 fill-amber-400 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">{product.rating} Out of 5.0 Rating</div>
                  <span className="text-slate-500">Based on {product.reviewCount} verified Pakistani customer reviews</span>
                </div>
              </div>
              <div className="space-y-3 pt-2">
                {[
                  { name: 'Dr. Tariq M.', rating: 5, date: 'Feb 15, 2025', comment: 'Exceptional craftsmanship. The build quality exceeds expectations and delivery to Islamabad was completed in under 24 hours.' },
                  { name: 'Sara Khan', rating: 5, date: 'Feb 08, 2025', comment: 'Authentic item in sealed original packing. Completely satisfied with the luxury finishing.' }
                ].map((rev, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900 dark:text-white text-xs">{rev.name}</span>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                    <div className="flex items-center text-amber-400 pb-1">
                      {[...Array(rev.rating)].map((_, idx) => <Star key={idx} className="w-3 h-3 fill-current" />)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Delivery Guidelines</h4>
              <p>Orders are dispatched via TCS, Leopards Courier, and Trax with end-to-end SMS tracking. Standard delivery time is 2-3 business days across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, and Peshawar.</p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm pt-2">7-Day Return Policy</h4>
              <p>If you are not 100% satisfied with your purchase, you can file a return request directly through your Customer Dashboard within 7 days of package delivery for a full refund or exchange.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Carousel/Grid */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              You May Also Like
            </h3>
            <Link to={`/category/${product.category}`} className="text-xs font-bold text-amber-500 hover:underline">
              View More &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
