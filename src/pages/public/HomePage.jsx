import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import ProductCard from '../../components/ecommerce/ProductCard';
import Modal from '../../components/common/Modal';
import ProductGallery from '../../components/ecommerce/ProductGallery';
import { formatPKR } from '../../utils/formatters';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  TrendingUp,
  Percent,
  CheckCircle2,
  ChevronRight,
  ShoppingBag,
  Star
} from 'lucide-react';

export default function HomePage() {
  const { products, categories, addToCart } = useApp();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  const featuredProducts = products.filter(p => p.featured);
  const newArrivals = products.slice(0, 8);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center bg-slate-950 text-white rounded-b-[2.5rem] sm:rounded-b-[3.5rem] overflow-hidden border-b border-slate-800 shadow-2xl">
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" /> Discover Luxury. Shop Better. Earn Together.
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-display">
                Premium Lifestyle Essentials, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                  Shared Wealth Platform.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Explore handcrafted raw silk pret, automatic sapphire timepieces, organic Himalayan Shilajit, and fast GaN tech while earning cascading 5-level referral commissions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/shop"
                  className="px-7 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition-all shadow-xl hover:shadow-amber-500/20 active:scale-95 flex items-center gap-2"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/become-affiliate"
                  className="px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 transition-all active:scale-95 flex items-center gap-2"
                >
                  <Percent className="w-4 h-4 text-amber-400" />
                  <span>Join Affiliate Program (10%)</span>
                </Link>
              </div>

              {/* Trust markers */}
              <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="text-xl font-extrabold text-white font-display">10,000+</div>
                  <div className="text-slate-400 text-[11px]">Happy Customers</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-amber-400 font-display">Rs. 45M+</div>
                  <div className="text-slate-400 text-[11px]">Affiliate Payouts</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-emerald-400 font-display">100%</div>
                  <div className="text-slate-400 text-[11px]">Authentic Products</div>
                </div>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm sm:max-w-md aspect-[4/5] rounded-3xl overflow-hidden border-2 border-slate-800 shadow-2xl bg-slate-900 group">
                <img
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop"
                  alt="Aethelgard Watch"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />

                {/* Overlay Card */}
                <div className="absolute bottom-6 inset-x-6 bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-400">Featured Collection</span>
                    <h4 className="text-xs font-bold text-white">Aethelgard Royal Sapphire</h4>
                    <span className="text-xs font-extrabold text-white">{formatPKR(18500)}</span>
                  </div>
                  <Link
                    to="/product/aethelgard-chronograph-royal-sapphire"
                    className="p-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Propositions Ticker */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: Truck, title: 'Express Delivery', desc: 'Across 150+ cities in Pakistan' },
            { icon: ShieldCheck, title: '100% Guaranteed', desc: 'Lab-tested & certified purity' },
            { icon: RotateCcw, title: '7-Day Easy Returns', desc: 'Hassle-free direct refunds' },
            { icon: Headphones, title: '24/7 Dedicated Support', desc: 'Phone, WhatsApp & Live Chat' }
          ].map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{feat.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Category Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Curated Collections
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display mt-1">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-slate-900"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              <div className="absolute bottom-6 inset-x-6 space-y-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 text-white backdrop-blur-md">
                  {cat.count} Products
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Products Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Handpicked Luxury
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display mt-1">
              Featured Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>See Full Store</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onQuickView={(p) => { setQuickViewProduct(p); setQuickViewQty(1); }}
            />
          ))}
        </div>
      </section>

      {/* 5. Affiliate Program Banner with 5-Level Commission Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" /> High Yield Referral Program
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">
                Earn Sustained Passive Income Across <span className="text-amber-400">5 Downline Tiers</span>
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Unlike simple one-time affiliate programs, NEXUS pays commissions down to 5 referral depths. When your direct invites share with their network, you continue earning automatically.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { title: 'Zero Joining Fee', desc: '100% Free registration' },
                  { title: 'Instant Attribution', desc: 'Cookie + URL lock' },
                  { title: 'Weekly Payouts', desc: 'JazzCash / IBFT' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <span className="font-bold text-white block">{item.title}</span>
                      <span className="text-[10px] text-slate-400">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/become-affiliate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition-all shadow-xl active:scale-95"
                >
                  <span>Become an Affiliate Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Rate Matrix Card */}
            <div className="lg:col-span-5 bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-3">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                Standard Commission Structure
              </div>

              {[
                { level: 'Level 1', title: 'Direct Referrals', rate: '10%', desc: 'Your direct shared link signups' },
                { level: 'Level 2', title: 'Sub-Referrals', rate: '5%', desc: 'Invited by your Level 1 members' },
                { level: 'Level 3', title: 'Tier 3 Network', rate: '3%', desc: 'Downstream network volume' },
                { level: 'Level 4', title: 'Tier 4 Network', rate: '2%', desc: 'Downstream network volume' },
                { level: 'Level 5', title: 'Tier 5 Network', rate: '1%', desc: 'Deep network volume' }
              ].map((tier, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-700/50"
                >
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-amber-500/20 text-amber-400 text-[10px] font-extrabold flex items-center justify-center">
                        {tier.level.slice(-1)}
                      </span>
                      <span>{tier.title}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 pl-7">{tier.desc}</span>
                  </div>
                  <span className="text-base font-extrabold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20">
                    {tier.rate}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Partner Institutional Capital Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-950 via-slate-950 to-slate-950 rounded-3xl p-8 sm:p-10 border border-emerald-900/50 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Institutional Growth Program
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Become a Commercial Growth Partner
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Participate directly in platform inventory pooling and logistics expansions with transparent, audited weekly return allocations.
            </p>
          </div>

          <Link
            to="/become-partner"
            className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-all shadow-lg shrink-0 active:scale-95"
          >
            Review Investment Terms &rarr;
          </Link>
        </div>
      </section>

      {/* Quick View Modal */}
      <Modal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        title={quickViewProduct?.name || 'Quick View'}
        maxWidth="max-w-3xl"
      >
        {quickViewProduct && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProductGallery images={quickViewProduct.images} />
            <div className="space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                  {quickViewProduct.categoryName}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  {quickViewProduct.name}
                </h3>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold my-2">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{quickViewProduct.rating} ({quickViewProduct.reviewCount} verified reviews)</span>
                </div>
                <div className="flex items-baseline gap-3 my-3">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {formatPKR(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPKR(quickViewProduct.originalPrice)}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {quickViewProduct.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                      className="px-3 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 py-2 text-xs font-bold text-slate-900 dark:text-white">{quickViewQty}</span>
                    <button
                      onClick={() => setQuickViewQty(quickViewQty + 1)}
                      className="px-3 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(quickViewProduct, quickViewQty);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart ({formatPKR(quickViewProduct.price * quickViewQty)})</span>
                  </button>
                </div>

                <Link
                  to={`/product/${quickViewProduct.slug || quickViewProduct.id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="block text-center text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                >
                  View Full Product Details & Specifications &rarr;
                </Link>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
