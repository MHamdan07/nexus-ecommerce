import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import ReferralLinkCard from '../../components/affiliate/ReferralLinkCard';
import ReferralTreeVisualizer from '../../components/affiliate/ReferralTreeVisualizer';
import WithdrawalModal from '../../components/affiliate/WithdrawalModal';
import Badge from '../../components/common/Badge';
import {
  Wallet,
  Users,
  ShoppingBag,
  TrendingUp,
  ArrowDownToLine,
  Coins,
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';

export default function AffiliateDashboard() {
  const { currentUser, commissions, referralNetwork, withdrawals } = useApp();
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);

  const affiliateCode = currentUser?.referralCode || 'AHM482';
  const myCommissions = commissions.filter(c => c.affiliateCode === affiliateCode);

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Affiliate Partner Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
            Good Morning, {currentUser?.name || 'Ahmed'}
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Here is your live multi-level network performance and commission wallet breakdown.
          </p>
        </div>

        <button
          onClick={() => setWithdrawModalOpen(true)}
          className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Withdraw Commissions</span>
        </button>
      </div>

      {/* 5 Top Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Purchases</span>
          <div className="text-lg sm:text-xl font-extrabold text-white font-display">
            {formatPKR(45000)}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold block">Personal Volume</span>
        </div>

        <div className="bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Direct Referrals (L1)</span>
          <div className="text-lg sm:text-xl font-extrabold text-amber-400 font-display">
            {currentUser?.directReferralsCount || 24}
          </div>
          <span className="text-[10px] text-slate-400 block">10% Tier Members</span>
        </div>

        <div className="bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Direct Sales</span>
          <div className="text-lg sm:text-xl font-extrabold text-white font-display">
            {currentUser?.directSalesCount || 12}
          </div>
          <span className="text-[10px] text-slate-400 block">Orders Completed</span>
        </div>

        <div className="bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Indirect Downlines</span>
          <div className="text-lg sm:text-xl font-extrabold text-purple-400 font-display">
            {currentUser?.networkSize || 87}
          </div>
          <span className="text-[10px] text-slate-400 block">Levels 2 through 5</span>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-gradient-to-br from-amber-500/20 to-amber-600/10 p-4 sm:p-5 rounded-3xl border border-amber-500/30 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-amber-400">Available Wallet</span>
          <div className="text-xl font-extrabold text-amber-400 font-display">
            {formatPKR(currentUser?.walletBalance || 18450)}
          </div>
          <span className="text-[10px] text-slate-400 block">Ready to withdraw</span>
        </div>
      </div>

      {/* Referral Link & Social Sharing Center */}
      <ReferralLinkCard referralCode={affiliateCode} />

      {/* Multi-Level Network Tree Quick Visualizer */}
      <ReferralTreeVisualizer networkData={referralNetwork} />

      {/* Recent Commissions Table */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white">Recent Commission Distributions</h3>
            <p className="text-xs text-slate-400">Real-time ledger breakdown by customer and referral level</p>
          </div>
          <Link to="/affiliate/commissions" className="text-xs font-bold text-amber-400 hover:underline">
            View Complete Ledger &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Date</th>
                <th className="pb-3 font-bold">Order ID</th>
                <th className="pb-3 font-bold">Shopper / Team</th>
                <th className="pb-3 font-bold">Level</th>
                <th className="pb-3 font-bold">Rate</th>
                <th className="pb-3 font-bold">Yield</th>
                <th className="pb-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              {myCommissions.slice(0, 5).map((comm) => (
                <tr key={comm.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 text-slate-400">{formatDate(comm.date)}</td>
                  <td className="py-3.5 font-mono font-bold text-white">{comm.orderId}</td>
                  <td className="py-3.5 font-semibold text-slate-200">{comm.customerName}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-amber-400 font-extrabold text-[10px]">
                      Level {comm.level}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-slate-400">{comm.rate}</td>
                  <td className="py-3.5 font-extrabold text-amber-400 text-sm">{formatPKR(comm.commissionAmount)}</td>
                  <td className="py-3.5 text-right">
                    <Badge>{comm.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Withdrawal Form Modal */}
      <WithdrawalModal
        isOpen={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
      />
    </div>
  );
}
