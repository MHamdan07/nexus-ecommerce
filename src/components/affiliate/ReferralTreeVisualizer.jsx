import React, { useState } from 'react';
import { Network, Users, ChevronRight, Layers, ArrowUpRight, TrendingUp } from 'lucide-react';
import { formatPKR } from '../../utils/formatters';

export default function ReferralTreeVisualizer({ networkData = [] }) {
  const [selectedLevel, setSelectedLevel] = useState('all');

  const tree = networkData[0] || { levels: [] };
  const levels = tree.levels || [];

  const filteredLevels = selectedLevel === 'all'
    ? levels
    : levels.filter(lvl => lvl.level === Number(selectedLevel));

  const totalNetworkMembers = levels.reduce((acc, lvl) => acc + lvl.members.length, 0);
  const totalNetworkPurchases = levels.reduce((acc, lvl) => acc + lvl.members.reduce((mSum, m) => mSum + m.totalPurchases, 0), 0);
  const totalCommissionGenerated = levels.reduce((acc, lvl) => acc + lvl.members.reduce((mSum, m) => mSum + m.commissionGenerated, 0), 0);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
            <Network className="w-4 h-4" /> 5-Tier Downline Structure
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Your Multi-Level Referral Network
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time visualization of downstream affiliates and sales generated across all 5 levels.
          </p>
        </div>

        {/* Level Filters */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl">
          <button
            onClick={() => setSelectedLevel('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedLevel === 'all'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Levels ({totalNetworkMembers})
          </button>
          {[1, 2, 3, 4, 5].map(lvl => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(String(lvl))}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedLevel === String(lvl)
                  ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              L{lvl} ({(levels.find(l => l.level === lvl)?.members || []).length})
            </button>
          ))}
        </div>
      </div>

      {/* Network Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Total Network Members</span>
            <div className="text-lg font-extrabold text-slate-900 dark:text-white">{totalNetworkMembers} Active</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Downline Volume</span>
            <div className="text-lg font-extrabold text-slate-900 dark:text-white">{formatPKR(totalNetworkPurchases)}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Total Commission Yield</span>
            <div className="text-lg font-extrabold text-amber-600 dark:text-amber-400">{formatPKR(totalCommissionGenerated)}</div>
          </div>
        </div>
      </div>

      {/* Level Breakdown Cards */}
      <div className="space-y-6">
        {filteredLevels.map((lvl) => (
          <div key={lvl.level} className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-extrabold flex items-center justify-center">
                  L{lvl.level}
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {lvl.label}
                </h4>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                {(lvl.rate * 100).toFixed(0)}% Commission Rate
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lvl.members.map((member) => (
                <div
                  key={member.id}
                  className="flex flex-col p-4 bg-slate-50/80 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-amber-500/40 transition-all hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                      />
                      <div>
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                          {member.name}
                        </h5>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                          Code: {member.code}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                      {member.status}
                    </span>
                  </div>

                  {member.sponsorName && (
                    <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1">
                      <span>Invited by:</span>
                      <span className="font-semibold text-slate-600 dark:text-slate-300">{member.sponsorName}</span>
                    </div>
                  )}

                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 grid grid-cols-3 gap-2 text-center text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Sales</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{member.salesCount}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Volume</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{formatPKR(member.totalPurchases)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Yield</span>
                      <span className="font-extrabold text-amber-600 dark:text-amber-400">{formatPKR(member.commissionGenerated)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
