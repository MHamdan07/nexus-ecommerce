import React from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { Building2, Landmark, TrendingUp, ShieldCheck } from 'lucide-react';

export default function AdminPartnersPage() {
  const { partnerInvestments, profitLedger } = useApp();

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Institutional Partners & Capital Lots</h2>
        <p className="text-xs text-slate-400">Manage capital contracts, inventory lot allocations, and weekly audited profit pools</p>
      </div>

      <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Building2 className="w-4 h-4 text-emerald-400" /> Active Corporate Investment Registry
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Contract Ref</th>
                <th className="pb-3 font-bold">Partner Entity</th>
                <th className="pb-3 font-bold">Capital Amount</th>
                <th className="pb-3 font-bold">Tier Sector</th>
                <th className="pb-3 font-bold">Lock-in Period</th>
                <th className="pb-3 font-bold">Total Profit Disbursed</th>
                <th className="pb-3 font-bold text-right">Contract Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {partnerInvestments.map(inv => (
                <tr key={inv.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-emerald-400">{inv.referenceCode}</td>
                  <td className="py-3.5 font-bold text-white">{inv.partnerName}</td>
                  <td className="py-3.5 font-extrabold text-white">{formatPKR(inv.amount)}</td>
                  <td className="py-3.5">{inv.tier}</td>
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
    </div>
  );
}
