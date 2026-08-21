import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { Percent, Save, RotateCcw, CheckCircle2 } from 'lucide-react';

export default function AdminCommissionsPage() {
  const { commissions, settings, updateCommissionRates, addToast } = useApp();

  const [tierRates, setTierRates] = useState({
    1: settings.commissions?.[1] || 0.10,
    2: settings.commissions?.[2] || 0.05,
    3: settings.commissions?.[3] || 0.03,
    4: settings.commissions?.[4] || 0.02,
    5: settings.commissions?.[5] || 0.01
  });

  const handleSaveRates = (e) => {
    e.preventDefault();
    updateCommissionRates(tierRates);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">5-Tier Commission Structure & Matrix Config</h2>
        <p className="text-xs text-slate-400">Configure global cascading affiliate commission percentages across downlines</p>
      </div>

      {/* Editable Tier Rate Matrix Card */}
      <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Percent className="w-5 h-5 text-amber-400" /> Active 5-Level Commission Configuration
          </h3>
          <span className="text-xs text-emerald-400 font-bold">Auto-applied upon order checkout</span>
        </div>

        <form onSubmit={handleSaveRates} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map(lvl => (
              <div key={lvl} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-center">
                <span className="text-xs font-bold text-amber-400 uppercase">Tier Level {lvl}</span>
                <div className="text-xs text-slate-400">
                  {lvl === 1 ? 'Direct Referrals' : `Indirect Level ${lvl}`}
                </div>
                <div className="flex items-center justify-center gap-1 pt-2">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="0.5"
                    value={tierRates[lvl]}
                    onChange={(e) => setTierRates({ ...tierRates, [lvl]: Number(e.target.value) })}
                    className="w-20 p-2 rounded-xl bg-slate-800 border border-slate-700 text-center font-extrabold text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <span className="font-bold text-slate-400 text-xs">({(tierRates[lvl] * 100).toFixed(0)}%)</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setTierRates({ 1: 0.10, 2: 0.05, 3: 0.03, 4: 0.02, 5: 0.01 })}
              className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 text-xs font-bold hover:bg-slate-800"
            >
              Reset to Factory (10/5/3/2/1)
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-lg active:scale-95 transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Tier Rates</span>
            </button>
          </div>
        </form>
      </div>

      {/* Live System Commission Distribution Ledger */}
      <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
          All-Time Commission Allocations ({commissions.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">COMM ID</th>
                <th className="pb-3 font-bold">Beneficiary Affiliate</th>
                <th className="pb-3 font-bold">Order ID</th>
                <th className="pb-3 font-bold">Customer</th>
                <th className="pb-3 font-bold">Tier Level</th>
                <th className="pb-3 font-bold">Commission Amount</th>
                <th className="pb-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {commissions.map(c => (
                <tr key={c.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3.5 font-mono text-slate-400">{c.id}</td>
                  <td className="py-3.5 font-bold text-amber-400">{c.affiliateCode}</td>
                  <td className="py-3.5 font-mono font-bold text-white">{c.orderId}</td>
                  <td className="py-3.5 font-semibold text-slate-200">{c.customerName}</td>
                  <td className="py-3.5">Level {c.level} ({c.rate})</td>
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
