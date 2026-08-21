import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { formatPKR } from '../utils/formatters';
import QuickDemoBar from '../components/common/QuickDemoBar';
import ToastContainer from '../components/common/ToastContainer';
import {
  LayoutDashboard,
  Share2,
  Network,
  Wallet,
  Coins,
  ArrowDownToLine,
  ShoppingBag,
  User,
  LogOut,
  Sparkles,
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';

export default function AffiliateLayout() {
  const { currentUser, logout, withdrawals, commissions } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const affiliate = currentUser?.role === 'affiliate' ? currentUser : {
    name: 'Ahmed Raza',
    referralCode: 'AHM482',
    walletBalance: 18450,
    pendingBalance: 3200,
    totalEarned: 38500
  };

  const navLinks = [
    { name: 'Dashboard Overview', path: '/affiliate/dashboard', icon: LayoutDashboard },
    { name: 'Referral Center & Link', path: '/affiliate/referrals', icon: Share2 },
    { name: '5-Level Network Tree', path: '/affiliate/network', icon: Network },
    { name: 'Commission Ledger', path: '/affiliate/commissions', icon: Coins },
    { name: 'Earnings Wallet', path: '/affiliate/wallet', icon: Wallet },
    { name: 'Payout Withdrawals', path: '/affiliate/withdrawals', icon: ArrowDownToLine },
    { name: 'Affiliate Profile', path: '/affiliate/profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-tight text-white leading-none">
                  NEXUS AFFILIATE
                </span>
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest mt-0.5">
                  5-Tier Network System
                </span>
              </div>
            </Link>
          </div>

          {/* Quick Balance Header Pill */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2.5 bg-slate-800/90 border border-slate-700/80 px-3.5 py-1.5 rounded-2xl">
              <div className="flex flex-col text-right">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Available Wallet</span>
                <span className="text-xs font-extrabold text-amber-400">{formatPKR(currentUser?.walletBalance || 18450)}</span>
              </div>
              <Link
                to="/affiliate/withdrawals"
                className="p-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
                title="Withdraw Funds"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
              </Link>
            </div>

            <Link
              to="/shop"
              className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 hidden md:flex items-center gap-1"
            >
              <span>Storefront</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </Link>

            <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-amber-500"
              />
              <span className="text-xs font-bold text-white hidden md:inline">{currentUser?.name || 'Ahmed Raza'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Affiliate Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Affiliate Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Affiliate ID Badge */}
            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'}
                  alt={currentUser?.name}
                  className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-500/40"
                />
                <div>
                  <h3 className="font-bold text-sm text-white">{currentUser?.name || 'Ahmed Raza'}</h3>
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold mt-0.5">
                    CODE: {currentUser?.referralCode || 'AHM482'}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Earned</span>
                  <div className="font-bold text-white mt-0.5">{formatPKR(currentUser?.totalEarned || 38500)}</div>
                </div>
                <div className="bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Pending</span>
                  <div className="font-bold text-amber-400 mt-0.5">{formatPKR(currentUser?.pendingBalance || 3200)}</div>
                </div>
              </div>
            </div>

            {/* Nav Menu */}
            <div className="bg-slate-900 rounded-3xl p-3 border border-slate-800 shadow-xl space-y-1">
              {navLinks.map(link => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/10'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </div>
                  </Link>
                );
              })}

              <button
                onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-rose-400 hover:bg-rose-950/40 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Exit Portal</span>
              </button>
            </div>
          </div>

          {/* Right Main Outlet */}
          <div className="lg:col-span-3">
            <Outlet />
          </div>
        </div>
      </div>

      <QuickDemoBar />
      <ToastContainer />
    </div>
  );
}
