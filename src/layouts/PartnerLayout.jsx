import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { formatPKR } from '../utils/formatters';
import QuickDemoBar from '../components/common/QuickDemoBar';
import ToastContainer from '../components/common/ToastContainer';
import {
  TrendingUp,
  Landmark,
  PieChart,
  History,
  ArrowDownToLine,
  User,
  LogOut,
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';

export default function PartnerLayout() {
  const { currentUser, logout, partnerInvestments } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Investment Overview', path: '/partner/dashboard', icon: TrendingUp },
    { name: 'Active Portfolios', path: '/partner/investments', icon: Landmark },
    { name: 'Profit Distribution', path: '/partner/profit', icon: PieChart },
    { name: 'Profit Withdrawals', path: '/partner/withdrawals', icon: ArrowDownToLine },
    { name: 'Investor Profile & Terms', path: '/partner/profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Partner Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-black text-lg">
                P
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-tight text-white leading-none">
                  NEXUS PARTNER
                </span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-0.5">
                  Institutional Capital Portal
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 bg-slate-800/80 border border-slate-700/80 px-4 py-1.5 rounded-2xl">
              <div className="flex flex-col text-right">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Total Capital Active</span>
                <span className="text-xs font-extrabold text-emerald-400">{formatPKR(currentUser?.totalInvestment || 500000)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-emerald-500"
              />
              <span className="text-xs font-bold text-white hidden md:inline">{currentUser?.name || 'Dr. Tariq Mahmood'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Partner Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">{currentUser?.name || 'Dr. Tariq Mahmood'}</h3>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Tier-1 Growth Investor</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Current Profit:</span>
                  <span className="font-bold text-emerald-400">{formatPKR(currentUser?.currentProfit || 68500)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Withdrawable:</span>
                  <span className="font-bold text-white">{formatPKR(currentUser?.withdrawableProfit || 32500)}</span>
                </div>
              </div>
            </div>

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
                        ? 'bg-emerald-600 text-white font-extrabold shadow-lg'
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
