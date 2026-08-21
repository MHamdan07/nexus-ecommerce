import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import QuickDemoBar from '../components/common/QuickDemoBar';
import ToastContainer from '../components/common/ToastContainer';
import {
  LayoutDashboard,
  ShoppingBag,
  Heart,
  MapPin,
  User,
  Bell,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export default function CustomerLayout() {
  const { currentUser, logout, wishlist, orders, notifications } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const userOrders = orders.filter(o => o.userId === currentUser?.id || currentUser?.role === 'customer');
  const userNotifications = notifications.filter(n => n.targetRole === 'customer' || n.targetUserId === currentUser?.id);
  const unreadNotifs = userNotifications.filter(n => !n.read).length;

  const sidebarLinks = [
    { name: 'Dashboard', path: '/account', icon: LayoutDashboard },
    { name: 'My Orders', path: '/account/orders', icon: ShoppingBag, count: userOrders.length },
    { name: 'Wishlist', path: '/account/wishlist', icon: Heart, count: wishlist.length },
    { name: 'Addresses', path: '/account/addresses', icon: MapPin },
    { name: 'Profile & Security', path: '/account/profile', icon: User },
    { name: 'Notifications', path: '/account/notifications', icon: Bell, count: unreadNotifs }
  ];

  return (
    <div className="min-h-screen bg-slate-50/60 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-amber-500 flex items-center justify-center text-white dark:text-slate-950 font-black text-sm">
                A
              </div>
              <span className="font-bold text-base font-display">
                NEXUS <span className="text-amber-500 font-normal text-xs uppercase tracking-wider">Customer Portal</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/shop"
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40"
            >
              Browse Shop &rarr;
            </Link>

            <Link
              to="/affiliate/dashboard"
              className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-amber-500"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Switch to Affiliate
            </Link>

            <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover border border-amber-500/40"
              />
              <span className="text-xs font-bold hidden md:inline">{currentUser?.name || 'Customer'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main layout container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Profile Mini Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
              <div className="relative inline-block mb-3">
                <img
                  src={currentUser?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'}
                  alt={currentUser?.name}
                  className="w-20 h-20 rounded-2xl object-cover mx-auto ring-4 ring-amber-500/20"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white leading-tight">
                {currentUser?.name || 'Sara Khan'}
              </h3>
              <span className="text-xs text-slate-400 font-medium block mt-0.5">
                {currentUser?.email || 'customer@example.com'}
              </span>

              {/* Profile Completion Bar */}
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-left">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-500">Profile Completion</span>
                  <span className="text-amber-500 font-bold">{currentUser?.profileCompletion || 85}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all"
                    style={{ width: `${currentUser?.profileCompletion || 85}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Navigation links */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-3 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              {sidebarLinks.map(link => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </div>
                    {link.count !== undefined && link.count > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        isActive ? 'bg-slate-950 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        {link.count}
                      </span>
                    )}
                  </Link>
                );
              })}

              <button
                onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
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
