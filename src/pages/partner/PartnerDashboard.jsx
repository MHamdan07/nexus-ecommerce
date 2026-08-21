import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import ProfitChart from '../../components/partner/ProfitChart';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import {
  TrendingUp,
  Landmark,
  PieChart,
  Calendar,
  ArrowDownToLine,
  ShieldCheck,
  Building2,
  Lock
} from 'lucide-react';

export default function PartnerDashboard() {
  const { currentUser, partnerInvestments, profitLedger } = useApp();
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const totalCapital = currentUser?.totalInvestment || 500000;
  const currentProfit = currentUser?.currentProfit || 68500;
  const thisWeek = currentUser?.thisWeekProfit || 9400;
  const withdrawable = currentUser?.withdrawableProfit || 32500;

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Institutional Growth Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
            Portfolio Management & Yield
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Realized returns audited against weekly commercial turnover and logistics fulfillment pools.
          </p>
        </div>

        <button
          onClick={() => setWithdrawModalOpen(true)}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 active:scale-95 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Withdraw Profit</span>
        </button>
      </div>

      {/* 4 Partner KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Capital Active</span>
          <div className="text-xl font-extrabold text-white font-display">{formatPKR(totalCapital)}</div>
          <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
            <Lock className="w-3 h-3" /> 2 Active Pools
          </span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Profit Generated</span>
          <div className="text-xl font-extrabold text-emerald-400 font-display">{formatPKR(currentProfit)}</div>
          <span className="text-[10px] text-slate-400">Cumulative yield</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">This Week Allocation</span>
          <div className="text-xl font-extrabold text-amber-400 font-display">{formatPKR(thisWeek)}</div>
          <span className="text-[10px] text-slate-400">Week 07 Audited</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Withdrawable Balance</span>
          <div className="text-xl font-extrabold text-white font-display">{formatPKR(withdrawable)}</div>
          <span className="text-[10px] text-emerald-400">Available liquid</span>
        </div>
      </div>

      {/* Interactive Recharts Profit Performance Area Chart */}
      <ProfitChart />

      {/* Investment Portfolios Summary Table */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-emerald-400" /> Active Investment Contracts
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Ref Code</th>
                <th className="pb-3 font-bold">Contract Date</th>
                <th className="pb-3 font-bold">Capital Allocation</th>
                <th className="pb-3 font-bold">Tier / Sector</th>
                <th className="pb-3 font-bold">Lock-in</th>
                <th className="pb-3 font-bold">Profit Generated</th>
                <th className="pb-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {partnerInvestments.map(inv => (
                <tr key={inv.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-emerald-400">{inv.referenceCode}</td>
                  <td className="py-3.5 text-slate-400">{formatDate(inv.contractDate)}</td>
                  <td className="py-3.5 font-extrabold text-white">{formatPKR(inv.amount)}</td>
                  <td className="py-3.5 font-semibold text-slate-200">{inv.tier}</td>
                  <td className="py-3.5 text-slate-400">{inv.lockInPeriod}</td>
                  <td className="py-3.5 font-extrabold text-emerald-400">{formatPKR(inv.totalProfitGenerated)}</td>
                  <td className="py-3.5 text-right">
                    <Badge>{inv.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Profit Withdrawal Modal */}
      <Modal
        isOpen={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
        title="Withdraw Partner Profits"
        maxWidth="max-w-md"
      >
        <form onSubmit={(e) => { e.preventDefault(); setWithdrawModalOpen(false); }} className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-1">
            <span className="text-slate-400">Available Profit Balance:</span>
            <div className="text-xl font-bold text-emerald-400">{formatPKR(withdrawable)}</div>
          </div>

          <div>
            <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Withdrawal Amount (PKR)</label>
            <input
              type="number"
              max={withdrawable}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="e.g. 25000"
              className="w-full p-3 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Disbursement Bank</label>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-slate-300 font-mono">
              Standard Chartered Bank &bull; SCB-01992810012
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setWithdrawModalOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-400 hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
            >
              Submit Disburse Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
