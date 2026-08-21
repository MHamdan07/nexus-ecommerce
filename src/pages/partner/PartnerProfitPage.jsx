import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { PieChart, Download } from 'lucide-react';
import { exportToCSV } from '../../utils/csvExporter';

export default function PartnerProfitPage() {
  const { profitLedger } = useApp();

  const handleExport = () => {
    exportToCSV('partner_profit_distribution', [
      { key: 'date', label: 'Date' },
      { key: 'period', label: 'Period' },
      { key: 'investmentRef', label: 'Investment Ref' },
      { key: 'investmentAmount', label: 'Capital Base' },
      { key: 'profitRate', label: 'Profit Rate' },
      { key: 'profitAmount', label: 'Profit Disbursed' },
      { key: 'status', label: 'Status' }
    ], profitLedger);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Profit Distribution History</h2>
          <p className="text-xs text-slate-400">Weekly audited profit allocations tied to verifiable sales turnovers</p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Ledger</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Date</th>
              <th className="pb-3 font-bold">Settlement Period</th>
              <th className="pb-3 font-bold">Contract Ref</th>
              <th className="pb-3 font-bold">Capital Base</th>
              <th className="pb-3 font-bold">Realized Rate</th>
              <th className="pb-3 font-bold">Profit Allocated</th>
              <th className="pb-3 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {profitLedger.map(item => (
              <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="py-3.5 text-slate-400">{formatDate(item.date)}</td>
                <td className="py-3.5 font-bold text-white">{item.period}</td>
                <td className="py-3.5 font-mono text-emerald-400">{item.investmentRef}</td>
                <td className="py-3.5 font-semibold text-slate-400">{formatPKR(item.investmentAmount)}</td>
                <td className="py-3.5 font-bold text-slate-300">{item.profitRate}</td>
                <td className="py-3.5 font-extrabold text-emerald-400 text-sm">{formatPKR(item.profitAmount)}</td>
                <td className="py-3.5 text-right">
                  <Badge>{item.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
