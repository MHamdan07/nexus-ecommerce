import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { Lock, Mail, ArrowRight, UserCheck, Sparkles, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const { login, switchUser } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('customer@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (res.success) {
      if (res.user.role === 'admin') navigate('/admin');
      else if (res.user.role === 'affiliate') navigate('/affiliate/dashboard');
      else if (res.user.role === 'partner') navigate('/partner/dashboard');
      else navigate('/account');
    } else {
      setError(res.message);
    }
  };

  const quickLogin = (userId, targetRoute) => {
    switchUser(userId);
    navigate(targetRoute);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 sm:py-20 space-y-8 animate-fade-in">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-slate-950 font-black text-xl mx-auto shadow-lg">
          A
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
          Sign In to Your Account
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Access your customer orders, affiliate earnings, or partner dashboard.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Password
              </label>
              <span className="text-[11px] text-amber-500 hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all"
          >
            <span>Sign In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* 1-Click Demo Persona Access */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block text-center">
            Or 1-Click Demo Persona Sign In
          </span>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => quickLogin('usr-customer-01', '/account')}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-500/10 border border-slate-200 dark:border-slate-700 text-left transition-colors"
            >
              <div className="font-bold text-slate-900 dark:text-white">Sara Khan</div>
              <span className="text-[10px] text-slate-400">Customer Persona</span>
            </button>

            <button
              onClick={() => quickLogin('usr-affiliate-01', '/affiliate/dashboard')}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-500/10 border border-slate-200 dark:border-slate-700 text-left transition-colors"
            >
              <div className="font-bold text-amber-500">Ahmed Raza</div>
              <span className="text-[10px] text-slate-400">Affiliate (5-Levels)</span>
            </button>

            <button
              onClick={() => quickLogin('usr-partner-01', '/partner/dashboard')}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-500/10 border border-slate-200 dark:border-slate-700 text-left transition-colors"
            >
              <div className="font-bold text-emerald-500">Dr. Tariq</div>
              <span className="text-[10px] text-slate-400">Partner Investor</span>
            </button>

            <button
              onClick={() => quickLogin('usr-admin-01', '/admin')}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-500/10 border border-slate-200 dark:border-slate-700 text-left transition-colors"
            >
              <div className="font-bold text-purple-400">Zubair Khan</div>
              <span className="text-[10px] text-slate-400">Super Admin</span>
            </button>
          </div>
        </div>

        <div className="text-center pt-2">
          <span className="text-xs text-slate-500">Don't have an account? </span>
          <Link to="/register" className="text-xs font-bold text-amber-500 hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
