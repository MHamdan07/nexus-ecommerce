import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { ArrowDownToLine, Landmark, CheckCircle2 } from 'lucide-react';

export default function PartnerWithdrawalsPage() {
  const { currentUser, withdrawals, addToast } = useApp();
  const [amount, setAmount] = useState('');
  const [bankDetails, setBankDetails] = useState('Standard Chartered Bank (SCB-01992810012 - Dr. Tariq Mahmood)');

  const withdrawable = currentUser?.withdrawableProfit || 32500;
  const partnerWithdrawals = withdrawals.filter(w => w.userRole === 'partner');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Number(amount) > withdrawable) {
      addToast({ title: 'Invalid Amount', message: 'Amount exceeds your withdrawable profit.', type: 'error' });
      return;
    }
    addToast({
      title: 'Partner Withdrawal Dispatched',
      message: `Request for ${formatPKR(Number(amount))} has been sent to treasury for bank transfer.`,
      type: 'success'
    });
    setAmount('');
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Partner Profit Disbursals</h2>
        <p className="text-xs text-slate-400">Withdraw liquid profit allocations directly to corporate bank accounts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white">New Profit Disbursal</h3>
            <span className="text-xs font-bold text-emerald-400">Liquid: {formatPKR(withdrawable)}</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-400 uppercase text-[10px] mb-1">Amount to Withdraw</label>
              <input
                type="number"
                max={withdrawable}
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 25000"
                className="w-full p-3 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase text-[10px] mb-1">Designated Corporate Bank</label>
              <textarea
                rows={2}
                value={bankDetails}
                onChange={(e) => setBankDetails(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-mono text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg active:scale-95 transition-all"
            >
              Submit Disbursal Request
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
            Disbursal Ledger
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-bold">Date</th>
                  <th className="pb-3 font-bold">Ref #</th>
                  <th className="pb-3 font-bold">Amount</th>
                  <th className="pb-3 font-bold">Method / Bank</th>
                  <th className="pb-3 font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {partnerWithdrawals.map(w => (
                  <tr key={w.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 text-slate-400">{formatDate(w.createdAt)}</td>
                    <td className="py-3.5 font-mono font-bold text-emerald-400">{w.id}</td>
                    <td className="py-3.5 font-extrabold text-white">{formatPKR(w.requestedAmount)}</td>
                    <td className="py-3.5 text-slate-300">{w.paymentMethod}</td>
                    <td className="py-3.5 text-right">
                      <Badge>{w.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
