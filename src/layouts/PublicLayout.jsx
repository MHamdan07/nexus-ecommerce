import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { formatPKR } from '../utils/formatters';
import CartDrawer from '../components/ecommerce/CartDrawer';
import QuickDemoBar from '../components/common/QuickDemoBar';
import ToastContainer from '../components/common/ToastContainer';
import {
  ShoppingBag,
  Heart,
  Search,
  User,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  ShieldCheck,
  TrendingUp,
  Award,
  Layers,
  ArrowRight,
  Sun,
  Moon,
  LogOut
} from 'lucide-react';

export default function PublicLayout() {
  const { cart, wishlist, currentUser, logout, darkMode, toggleDarkMode, products } = useApp();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const searchResults = searchQuery.trim().length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop All', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Become Affiliate', path: '/become-affiliate', highlight: true },
    { name: 'Become Partner', path: '/become-partner' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact & FAQ', path: '/contact' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 selection:bg-amber-500 selection:text-white">
      {/* Top Banner Ticker */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase">
              Limited Offer
            </span>
            <span className="hidden sm:inline">Free Express Delivery across Pakistan on orders above Rs. 5,000</span>
            <span className="sm:hidden">Free Delivery above Rs. 5,000</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <Link to="/become-affiliate" className="hover:text-amber-400 transition-colors font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> Earn up to 10% Affiliate Commission
            </Link>
            <div className="hidden md:flex items-center gap-2 border-l border-slate-700 pl-4">
              <span>Helpline: +92 (042) 3588-9900</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-slate-950 via-slate-900 to-amber-600 dark:from-amber-600 dark:to-amber-500 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-xl tracking-tighter">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tight text-slate-950 dark:text-white leading-none font-display">
                NEXUS<span className="text-amber-500">.</span>
              </span>
              <span className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase">
                Luxury & Commerce
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    link.highlight
                      ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20'
                      : isActive
                      ? 'text-slate-950 dark:text-white bg-slate-100 dark:bg-slate-800'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search catalog"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/account/wishlist"
              aria-label="Wishlist"
              className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold flex items-center justify-center shadow-sm animate-pulse">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Account / Role Direct Entry */}
            {currentUser ? (
              <div className="relative group">
                <Link
                  to={
                    currentUser.role === 'admin' ? '/admin' :
                    currentUser.role === 'affiliate' ? '/affiliate/dashboard' :
                    currentUser.role === 'partner' ? '/partner/dashboard' : '/account'
                  }
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-xl object-cover"
                  />
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-900 dark:text-white leading-none truncate max-w-[100px]">
                      {currentUser.name}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-amber-600 dark:text-amber-400">
                      {currentUser.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 dark:hover:bg-amber-500 text-white transition-all shadow-md active:scale-95"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Live Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <Search className="w-5 h-5 text-amber-500 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search luxury watches, pret silk, shilajit, GaN chargers..."
                className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results Preview */}
            <div className="p-4 sm:p-6 max-h-96 overflow-y-auto">
              {searchQuery.trim().length > 1 ? (
                searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {searchResults.map(p => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug || p.id}`}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                      >
                        <img src={p.images[0]} alt={p.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{p.name}</h4>
                          <span className="text-[11px] text-amber-600 dark:text-amber-400 font-bold block">{formatPKR(p.price)}</span>
                          <span className="text-[10px] text-slate-400">{p.categoryName}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500 text-xs">
                    No matching products found for "{searchQuery}".
                  </div>
                )
              ) : (
                <div className="text-xs text-slate-400 space-y-2">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block">Popular Searches</span>
                  <div className="flex flex-wrap gap-2">
                    {['Royal Sapphire Watch', 'Shilajit Skardu', 'Raw Silk Kurta', 'GaN 100W', 'Pashmina Shawl'].map(term => (
                      <button
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-500 hover:text-white transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Slide-in Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" />
          <div className="fixed inset-y-0 left-0 w-80 bg-white dark:bg-slate-900 p-6 flex flex-col shadow-2xl border-r border-slate-200 dark:border-slate-800 animate-fade-in">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="font-black text-xl font-display">
                NEXUS<span className="text-amber-500">.</span>
              </Link>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 py-6 space-y-1 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="px-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Dedicated Dashboards
                </div>
                <Link
                  to="/affiliate/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10"
                >
                  <Sparkles className="w-4 h-4" /> Affiliate Portal (5-Levels)
                </Link>
                <Link
                  to="/partner/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                >
                  <TrendingUp className="w-4 h-4" /> Partner Investment Portal
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-500/10"
                >
                  <ShieldCheck className="w-4 h-4" /> Super Admin Control
                </Link>
              </div>
            </nav>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              {currentUser ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</div>
                      <div className="text-[10px] text-amber-500 uppercase font-semibold">{currentUser.role}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center py-3 rounded-xl font-bold text-sm text-white bg-slate-900 dark:bg-amber-600"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Route Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Floating Demo Role Switcher */}
      <QuickDemoBar />

      {/* Floating Toast Alert Notifications */}
      <ToastContainer />

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-900 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg">
                  A
                </div>
                <span className="font-black text-xl text-white tracking-tight font-display">
                  NEXUS<span className="text-amber-500">.</span>
                </span>
              </Link>
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                Pakistan’s premier multi-vertical lifestyle commerce ecosystem, powered by a decentralized 5-level affiliate network and transparent partner growth pools.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> SECP Registered Platform
                </div>
                <div className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> 100% Certified Quality
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Shop Collections</h4>
              <ul className="space-y-2.5">
                <li><Link to="/category/clothing" className="hover:text-white transition-colors">Clothing & Apparel</Link></li>
                <li><Link to="/category/watches" className="hover:text-white transition-colors">Luxury Watches</Link></li>
                <li><Link to="/category/mobile-accessories" className="hover:text-white transition-colors">Mobile Accessories</Link></li>
                <li><Link to="/category/herbal-products" className="hover:text-white transition-colors">Herbal & Organic</Link></li>
                <li><Link to="/shop" className="hover:text-amber-400 transition-colors font-semibold">Browse All Products &rarr;</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Earn & Invest</h4>
              <ul className="space-y-2.5">
                <li><Link to="/become-affiliate" className="hover:text-amber-400 transition-colors">Affiliate 5-Tier Program</Link></li>
                <li><Link to="/affiliate/dashboard" className="hover:text-white transition-colors">Affiliate Portal</Link></li>
                <li><Link to="/become-partner" className="hover:text-emerald-400 transition-colors">Partner Investment Terms</Link></li>
                <li><Link to="/partner/dashboard" className="hover:text-white transition-colors">Investor Yield Dashboard</Link></li>
                <li><Link to="/admin/login" className="hover:text-purple-400 transition-colors">Staff / Admin Login</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Support & Trust</h4>
              <ul className="space-y-2.5">
                <li><Link to="/contact" className="hover:text-white transition-colors">Help Center & FAQ</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Track Your Order</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Our Quality Guarantee</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Returns & Refunds</Link></li>
                <li><span className="text-slate-500 font-mono">Payment: JazzCash, Easypaisa, Meezan IBFT</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
            <div>&copy; 2025 NEXUS Commercial Platforms (Pvt.) Ltd. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <Link to="/about" className="hover:text-slate-400">Terms of Service</Link>
              <Link to="/about" className="hover:text-slate-400">Privacy Policy</Link>
              <Link to="/become-partner" className="hover:text-slate-400">Risk Disclosure</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
