import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import { calculateWithdrawalFee } from '../../utils/commissionEngine';
import Badge from '../../components/common/Badge';
import { ArrowDownToLine, Landmark, Smartphone, Wallet, ShieldAlert, Check } from 'lucide-react';

export default function AffiliateWithdrawalsPage() {
  const { currentUser, withdrawals, requestWithdrawal, settings } = useApp();

  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('JazzCash');
  const [accountNumber, setAccountNumber] = useState(currentUser?.phone || '');
  const [accountTitle, setAccountTitle] = useState(currentUser?.name || '');

  const availableBalance = currentUser?.walletBalance || 0;
  const numAmount = Number(amount) || 0;
  const feeInfo = calculateWithdrawalFee(numAmount, settings.withdrawals?.feePercent || 5.0);

  const minWithdrawal = settings.withdrawals?.minimumAmount || 1000;
  const isAmountValid = numAmount >= minWithdrawal && numAmount <= availableBalance;

  const myWithdrawals = withdrawals.filter(w => w.userId === currentUser?.id || currentUser?.role === 'affiliate');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAmountValid) return;

    const fullDetails = `${paymentMethod} - ${accountTitle} (${accountNumber})`;
    const success = requestWithdrawal({
      amount: numAmount,
      paymentMethod,
      accountDetails: fullDetails
    });

    if (success) {
      setAmount('');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Commission Payouts & Withdrawals</h2>
        <p className="text-xs text-slate-400">Request real-time earnings disbursements to verified Pakistani financial gateways</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Request Form */}
        <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ArrowDownToLine className="w-4 h-4 text-amber-400" /> New Payout Request
            </h3>
            <span className="text-xs font-extrabold text-amber-400">
              Available: {formatPKR(availableBalance)}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            <div>
              <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1.5">
                Withdrawal Amount (PKR)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={minWithdrawal}
                  max={availableBalance}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 10000"
                  className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold text-base focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setAmount(String(availableBalance))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-400 hover:underline px-2 py-1 bg-amber-500/20 rounded-lg"
                >
                  MAX
                </button>
              </div>
            </div>

            {/* Dynamic Fee Breakdown */}
            {numAmount > 0 && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>Requested Amount:</span>
                  <span className="font-bold">{formatPKR(numAmount)}</span>
                </div>
                <div className="flex justify-between text-rose-400 font-medium">
                  <span>Standard Platform Fee ({feeInfo.feePercent}%):</span>
                  <span>- {formatPKR(feeInfo.feeAmount)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-amber-500/30 text-sm font-extrabold text-white">
                  <span>Net Disbursed to Account:</span>
                  <span className="text-amber-400 text-base">{formatPKR(feeInfo.netAmount)}</span>
                </div>
              </div>
            )}

            {/* Payment Method */}
            <div>
              <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2">
                Receiving Account Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'JazzCash', name: 'JazzCash', icon: Smartphone },
                  { id: 'Easypaisa', name: 'Easypaisa', icon: Wallet },
                  { id: 'Bank Transfer', name: 'Bank Transfer', icon: Landmark }
                ].map(m => {
                  const Icon = m.icon;
                  const isSelected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all font-bold gap-1 text-[11px] ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-sm'
                          : 'border-slate-800 bg-slate-800/50 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{m.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Account Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-400 mb-1">
                  Beneficiary Name
                </label>
                <input
                  type="text"
                  required
                  value={accountTitle}
                  onChange={(e) => setAccountTitle(e.target.value)}
                  placeholder="e.g. Ahmed Raza"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-400 mb-1">
                  {paymentMethod === 'Bank Transfer' ? 'IBAN / Account Number' : 'Mobile Account Number'}
                </label>
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder={paymentMethod === 'Bank Transfer' ? 'PK44 MEZN 000...' : '0321 4458921'}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!isAmountValid}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-xs text-slate-950 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95"
            >
              Submit Payout Request ({formatPKR(feeInfo.netAmount || 0)})
            </button>
          </form>
        </div>

        {/* Withdrawal History Table */}
        <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
            Payout History ({myWithdrawals.length})
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-bold">Date</th>
                  <th className="pb-3 font-bold">Amount</th>
                  <th className="pb-3 font-bold">Net (5% Fee)</th>
                  <th className="pb-3 font-bold">Method</th>
                  <th className="pb-3 font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {myWithdrawals.map(w => (
                  <tr key={w.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 text-slate-400">{formatDate(w.createdAt)}</td>
                    <td className="py-3.5 font-bold">{formatPKR(w.requestedAmount)}</td>
                    <td className="py-3.5 font-extrabold text-amber-400">{formatPKR(w.netAmount)}</td>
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
