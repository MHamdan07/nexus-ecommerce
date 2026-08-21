import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { Coins, Filter, Search, Download, ArrowUpRight } from 'lucide-react';
import { exportToCSV } from '../../utils/csvExporter';

export default function AffiliateCommissionsPage() {
  const { commissions, currentUser } = useApp();
  const [levelFilter, setLevelFilter] = useState('all');
  const [search, setSearch] = useState('');

  const affiliateCode = currentUser?.referralCode || 'AHM482';
  const myCommissions = commissions.filter(c => c.affiliateCode === affiliateCode);

  const availableYield = currentUser?.walletBalance || 18450;
  const pendingYield = currentUser?.pendingBalance || 3200;
  const totalEarned = currentUser?.totalEarned || 38500;
  const withdrawn = currentUser?.withdrawn || 20050;

  const filtered = myCommissions.filter(c => {
    if (levelFilter !== 'all' && c.level !== Number(levelFilter)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return c.orderId.toLowerCase().includes(q) || c.customerName.toLowerCase().includes(q);
    }
    return true;
  });

  const handleExport = () => {
    exportToCSV('affiliate_commissions_ledger', [
      { key: 'date', label: 'Date' },
      { key: 'orderId', label: 'Order ID' },
      { key: 'customerName', label: 'Shopper / Team' },
      { key: 'level', label: 'Level' },
      { key: 'rate', label: 'Rate' },
      { key: 'orderAmount', label: 'Order Total' },
      { key: 'commissionAmount', label: 'Commission' },
      { key: 'status', label: 'Status' }
    ], filtered);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Commission Overview & Ledger</h2>
          <p className="text-xs text-slate-400">Detailed historical distributions across all 5 referral levels</p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* 4 Financial KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Available Balance</span>
          <div className="text-xl font-extrabold text-amber-400 font-display">{formatPKR(availableYield)}</div>
          <span className="text-[10px] text-emerald-400">Ready to withdraw</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Pending Verification</span>
          <div className="text-xl font-extrabold text-yellow-400 font-display">{formatPKR(pendingYield)}</div>
          <span className="text-[10px] text-slate-400">Awaiting admin review</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Earned</span>
          <div className="text-xl font-extrabold text-white font-display">{formatPKR(totalEarned)}</div>
          <span className="text-[10px] text-slate-400">All-time cumulative</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Withdrawn</span>
          <div className="text-xl font-extrabold text-emerald-400 font-display">{formatPKR(withdrawn)}</div>
          <span className="text-[10px] text-slate-400">Paid to JazzCash / Bank</span>
        </div>
      </div>

      {/* Table & Filters */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Commissions Ledger ({filtered.length})</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order or customer..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none"
              />
            </div>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 focus:outline-none"
            >
              <option value="all">All Tiers (L1-L5)</option>
              <option value="1">Level 1 (10%)</option>
              <option value="2">Level 2 (5%)</option>
              <option value="3">Level 3 (3%)</option>
              <option value="4">Level 4 (2%)</option>
              <option value="5">Level 5 (1%)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Date</th>
                <th className="pb-3 font-bold">Order ID</th>
                <th className="pb-3 font-bold">Referral Source</th>
                <th className="pb-3 font-bold">Tier Level</th>
                <th className="pb-3 font-bold">Commission %</th>
                <th className="pb-3 font-bold">Order Total</th>
                <th className="pb-3 font-bold">Your Commission</th>
                <th className="pb-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 text-slate-400">{formatDate(c.date)}</td>
                  <td className="py-3.5 font-mono font-bold text-white">{c.orderId}</td>
                  <td className="py-3.5 font-semibold text-slate-200">{c.customerName}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 font-extrabold text-[10px]">
                      Level {c.level}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-slate-400">{c.rate}</td>
                  <td className="py-3.5 font-semibold text-slate-400">{formatPKR(c.orderAmount)}</td>
                  <td className="py-3.5 font-extrabold text-amber-400 text-sm">{formatPKR(c.commissionAmount)}</td>
                  <td className="py-3.5 text-right">
                    <Badge>{c.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
