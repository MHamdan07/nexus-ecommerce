import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { useNavigate } from 'react-router-dom';
import { UserCheck, ShieldAlert, Sparkles, RefreshCw, ChevronUp, ChevronDown, Check, Sun, Moon } from 'lucide-react';

export default function QuickDemoBar() {
  const { currentUserId, switchUser, resetDemoData, darkMode, toggleDarkMode, users } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const demoRoles = [
    {
      id: 'usr-customer-01',
      name: 'Sara Khan',
      role: 'Customer',
      route: '/account',
      badge: 'Shopper',
      bg: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'usr-affiliate-01',
      name: 'Ahmed Raza',
      role: 'Affiliate',
      route: '/affiliate/dashboard',
      badge: '5-Level Referrals',
      bg: 'from-amber-600 to-amber-700'
    },
    {
      id: 'usr-partner-01',
      name: 'Dr. Tariq',
      role: 'Partner',
      route: '/partner/dashboard',
      badge: 'Investor',
      bg: 'from-emerald-600 to-teal-700'
    },
    {
      id: 'usr-admin-01',
      name: 'Zubair Admin',
      role: 'Super Admin',
      route: '/admin',
      badge: 'Full Access',
      bg: 'from-purple-600 to-slate-900'
    },
    {
      id: null,
      name: 'Guest User',
      role: 'Public Visitor',
      route: '/',
      badge: 'Browse Only',
      bg: 'from-slate-600 to-slate-800'
    }
  ];

  const handleSwitch = (role) => {
    switchUser(role.id);
    if (role.route) {
      navigate(role.route);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <div className="bg-zinc-950/95 dark:bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 shadow-2xl rounded-xl p-2 text-white transition-all duration-200">
        <div className="flex items-center justify-between gap-3 px-2 pb-1.5 border-b border-zinc-800/80">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medusa-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-medusa-500"></span>
            </span>
            <span className="text-[11px] font-semibold tracking-tight text-zinc-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-medusa-400" /> Demo Switcher
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-1 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={resetDemoData}
              title="Reset Demo Data to Initial State"
              className="p-1 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-rose-400 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              {collapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {!collapsed && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-2">
            {demoRoles.map(role => {
              const isSelected = currentUserId === role.id;
              return (
                <button
                  key={role.name}
                  onClick={() => handleSwitch(role)}
                  className={`flex flex-col items-start p-2 rounded-lg text-left transition-all border ${
                    isSelected
                      ? 'bg-zinc-800 border-zinc-600 text-white shadow-sm ring-1 ring-medusa-500/50'
                      : 'bg-zinc-900/80 border-zinc-800/80 hover:bg-zinc-800/80 hover:border-zinc-700 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-medusa-400">
                      {role.role}
                    </span>
                    {isSelected && <Check className="w-3 h-3 text-medusa-400" />}
                  </div>
                  <div className="text-xs font-semibold truncate w-full text-zinc-100 mt-0.5">
                    {role.name}
                  </div>
                  <span className="text-[9px] text-zinc-500 truncate mt-0.5">
                    {role.badge}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
