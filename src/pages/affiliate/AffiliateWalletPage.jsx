import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate, formatDateTime } from '../../utils/formatters';
import WithdrawalModal from '../../components/affiliate/WithdrawalModal';
import { Wallet, ArrowDownToLine, ArrowUpRight, ArrowDownLeft, ShieldCheck, History, PlusCircle } from 'lucide-react';

export default function AffiliateWalletPage() {
  const { currentUser, commissions, withdrawals } = useApp();
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);

  const availableBalance = currentUser?.walletBalance || 18450;
  const pendingBalance = currentUser?.pendingBalance || 3200;

  // Build unified transaction feed
  const transactions = [
    ...commissions.map(c => ({
      id: c.id,
      title: `Commission - ${c.orderId} (${c.customerName})`,
      type: 'credit',
      amount: c.commissionAmount,
      date: c.date,
      status: c.status,
      ref: `Tier ${c.level} (${c.rate})`
    })),
    ...withdrawals.map(w => ({
      id: w.id,
      title: `Withdrawal - ${w.paymentMethod}`,
      type: 'debit',
      amount: w.requestedAmount,
      net: w.netAmount,
      fee: w.feeAmount,
      date: w.createdAt,
      status: w.status,
      ref: w.accountDetails
    }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Earnings Wallet</h2>
          <p className="text-xs text-slate-400">Manage balances, commission credits, and instant bank disbursements</p>
        </div>

        <button
          onClick={() => setWithdrawModalOpen(true)}
          className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Request Payout</span>
        </button>
      </div>

      {/* Fintech Style Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 font-bold">
              Available Liquid
            </span>
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold block">Available to Withdraw</span>
            <div className="text-3xl sm:text-4xl font-black text-white font-display mt-1">
              {formatPKR(availableBalance)}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Instant JazzCash / Bank IBFT</span>
            <span className="text-slate-300 font-bold">Fee: 5% Standard</span>
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center">
              <History className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20 font-bold">
              In Verification
            </span>
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold block">Pending Commissions</span>
            <div className="text-3xl sm:text-4xl font-black text-yellow-400 font-display mt-1">
              {formatPKR(pendingBalance)}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
            Automatically credited once admin verifies customer payment proof.
          </div>
        </div>
      </div>

      {/* Transaction History Feed */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
          Wallet Transaction Ledger ({transactions.length})
        </h3>

        <div className="divide-y divide-slate-800">
          {transactions.map((tx, idx) => (
            <div key={idx} className="py-4 flex items-center justify-between text-xs hover:bg-slate-800/40 p-2 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  tx.type === 'credit' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {tx.type === 'credit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="font-bold text-white leading-tight">{tx.title}</h4>
                  <span className="text-[10px] text-slate-400 block">{formatDateTime(tx.date)} &bull; {tx.ref}</span>
                </div>
              </div>

              <div className="text-right">
                <div className={`font-extrabold text-sm ${
                  tx.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {tx.type === 'credit' ? `+ ${formatPKR(tx.amount)}` : `- ${formatPKR(tx.amount)}`}
                </div>
                <span className="text-[10px] text-slate-400">{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <WithdrawalModal isOpen={withdrawModalOpen} onClose={() => setWithdrawModalOpen(false)} />
    </div>
  );
}
