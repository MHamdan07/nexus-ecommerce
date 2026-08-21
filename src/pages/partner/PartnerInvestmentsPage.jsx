import React from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { Landmark, Building2, Lock, ShieldCheck, FileText } from 'lucide-react';

export default function PartnerInvestmentsPage() {
  const { partnerInvestments } = useApp();

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Active Investment Portfolios</h2>
        <p className="text-xs text-slate-400">Institutional capital lots deployed across commerce supply chains</p>
      </div>

      <div className="space-y-4">
        {partnerInvestments.map(inv => (
          <div key={inv.id} className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400">{inv.referenceCode}</span>
                <h3 className="text-base font-bold text-white">{inv.tier}</h3>
              </div>
              <Badge>{inv.status}</Badge>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{inv.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-700/60 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Capital Deployed</span>
                <span className="font-extrabold text-white text-sm">{formatPKR(inv.amount)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Contract Date</span>
                <span className="font-bold text-slate-200">{formatDate(inv.contractDate)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Lock-in Term</span>
                <span className="font-bold text-slate-200">{inv.lockInPeriod}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Cumulative Yield</span>
                <span className="font-extrabold text-emerald-400 text-sm">{formatPKR(inv.totalProfitGenerated)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
