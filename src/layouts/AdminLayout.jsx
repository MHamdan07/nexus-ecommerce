import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import QuickDemoBar from '../components/common/QuickDemoBar';
import ToastContainer from '../components/common/ToastContainer';
import {
  LayoutDashboard,
  Users,
  Network,
  Package,
  FolderTree,
  ShoppingBag,
  CreditCard,
  RotateCcw,
  Percent,
  ArrowDownToLine,
  Building2,
  FileBarChart,
  Bell,
  Settings,
  ShieldAlert,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Search
} from 'lucide-react';

export default function AdminLayout() {
  const { currentUser, logout, payments, orders, withdrawals, notifications } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const pendingPayments = payments.filter(p => p.status === 'Pending Verification').length;
  const pendingOrders = orders.filter(o => o.orderStatus === 'Payment Verification' || o.orderStatus === 'Pending').length;
  const pendingWithdrawals = withdrawals.filter(w => w.status === 'Pending').length;

  const navSections = [
    {
      title: 'Analytics & Core',
      links: [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Users Directory', path: '/admin/users', icon: Users },
        { name: 'Affiliate Network', path: '/admin/affiliates', icon: Network },
        { name: 'Partners & Capital', path: '/admin/partners', icon: Building2 }
      ]
    },
    {
      title: 'E-Commerce Operations',
      links: [
        { name: 'Products Catalog', path: '/admin/products', icon: Package },
        { name: 'Categories', path: '/admin/categories', icon: FolderTree },
        { name: 'Orders Manager', path: '/admin/orders', icon: ShoppingBag, count: pendingOrders },
        { name: 'Payment Proofs', path: '/admin/payments', icon: CreditCard, count: pendingPayments },
        { name: 'Returns & Refunds', path: '/admin/returns', icon: RotateCcw }
      ]
    },
    {
      title: 'Finance & Governance',
      links: [
        { name: '5-Tier Commissions', path: '/admin/commissions', icon: Percent },
        { name: 'Withdrawal Approvals', path: '/admin/withdrawals', icon: ArrowDownToLine, count: pendingWithdrawals },
        { name: 'Financial Reports', path: '/admin/reports', icon: FileBarChart },
        { name: 'Platform Settings', path: '/admin/settings', icon: Settings },
        { name: 'Audit Logs', path: '/admin/audit-logs', icon: ShieldAlert }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800">
        <div className="px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/admin" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-tight text-white leading-none font-display">
                  NEXUS CONTROL CENTER
                </span>
                <span className="text-[9px] uppercase tracking-widest text-amber-400 font-bold mt-0.5">
                  Super Administrative Suite
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <span>Public Storefront</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <div className="flex items-center gap-3 border-l border-slate-800 pl-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'}
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover border-2 border-amber-500"
              />
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-white">{currentUser?.name || 'Zubair Khan'}</span>
                <span className="text-[9px] text-amber-400 uppercase font-bold">Super Admin</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Desktop & Mobile Drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-950 border-r border-slate-800 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-4 flex items-center justify-between border-b border-slate-800 lg:hidden">
            <span className="font-bold text-sm text-white">Navigation</span>
            <button onClick={() => setSidebarOpen(false)} className="p-1.5 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {navSections.map((sec, i) => (
              <div key={i} className="space-y-1">
                <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  {sec.title}
                </span>
                {sec.links.map(link => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                          : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span>{link.name}</span>
                      </div>
                      {link.count !== undefined && link.count > 0 && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          isActive ? 'bg-slate-950 text-amber-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {link.count}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-800">
            <button
              onClick={() => { logout(); navigate('/admin/login'); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-950/40 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Admin Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Content Outlet */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900/50">
          <Outlet />
        </main>
      </div>

      <QuickDemoBar />
      <ToastContainer />
    </div>
  );
}
