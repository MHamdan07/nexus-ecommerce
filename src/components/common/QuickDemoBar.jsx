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
      <div className="bg-slate-900/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 shadow-2xl rounded-2xl p-2.5 text-white transition-all duration-200">
        <div className="flex items-center justify-between gap-3 px-2 pb-1.5 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Demo Switcher
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-amber-300 transition-colors"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={resetDemoData}
              title="Reset Demo Data to Initial State"
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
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
                  className={`flex flex-col items-start p-2 rounded-xl text-left transition-all border ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500 text-white shadow-md'
                      : 'bg-slate-800/60 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400/90">
                      {role.role}
                    </span>
                    {isSelected && <Check className="w-3 h-3 text-amber-400" />}
                  </div>
                  <div className="text-xs font-bold truncate w-full text-white mt-0.5">
                    {role.name}
                  </div>
                  <span className="text-[9px] text-slate-400 truncate mt-0.5">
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
