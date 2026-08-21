import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import { calculateWithdrawalFee } from '../../utils/commissionEngine';
import { Landmark, Smartphone, Wallet, ShieldAlert, ArrowRight } from 'lucide-react';

export default function WithdrawalModal({ isOpen, onClose }) {
  const { currentUser, requestWithdrawal, settings } = useApp();
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('JazzCash');
  const [accountNumber, setAccountNumber] = useState(currentUser?.phone || '');
  const [accountTitle, setAccountTitle] = useState(currentUser?.name || '');

  const availableBalance = currentUser?.walletBalance || 0;
  const numAmount = Number(amount) || 0;
  const feeInfo = calculateWithdrawalFee(numAmount, settings.withdrawals?.feePercent || 5.0);

  const minWithdrawal = settings.withdrawals?.minimumAmount || 1000;
  const isAmountValid = numAmount >= minWithdrawal && numAmount <= availableBalance;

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
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Request Commission Payout" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Available Balance Box */}
        <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between border border-slate-800">
          <div>
            <span className="text-xs text-slate-400 font-medium">Available to Withdraw</span>
            <div className="text-xl font-extrabold text-amber-400">{formatPKR(availableBalance)}</div>
          </div>
          <div className="text-right text-xs text-slate-400">
            <span>Minimum: </span>
            <span className="font-bold text-slate-200">{formatPKR(minWithdrawal)}</span>
          </div>
        </div>

        {/* Withdrawal Amount Input */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-base focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setAmount(String(availableBalance))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline px-2 py-1 bg-amber-50 dark:bg-amber-950/40 rounded-lg"
            >
              MAX
            </button>
          </div>
          {numAmount > availableBalance && (
            <p className="text-xs text-rose-500 font-medium mt-1">
              Amount exceeds your available balance of {formatPKR(availableBalance)}.
            </p>
          )}
        </div>

        {/* Dynamic 5% Fee Breakdown Calculation */}
        {numAmount > 0 && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2 text-xs">
            <div className="flex justify-between text-slate-700 dark:text-slate-300">
              <span>Requested Amount:</span>
              <span className="font-bold">{formatPKR(numAmount)}</span>
            </div>
            <div className="flex justify-between text-rose-600 dark:text-rose-400 font-medium">
              <span>Withdrawal Fee ({feeInfo.feePercent}%):</span>
              <span>- {formatPKR(feeInfo.feeAmount)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-amber-500/30 text-sm font-extrabold text-slate-900 dark:text-white">
              <span>Net Amount You Receive:</span>
              <span className="text-amber-600 dark:text-amber-400 text-base">{formatPKR(feeInfo.netAmount)}</span>
            </div>
          </div>
        )}

        {/* Payment Method Selector */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
            Disbursement Method
          </label>
          <div className="grid grid-cols-3 gap-2.5">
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
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-xs font-bold gap-1.5 ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300'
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
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Account Title / Beneficiary Name
            </label>
            <input
              type="text"
              value={accountTitle}
              onChange={(e) => setAccountTitle(e.target.value)}
              placeholder="e.g. Ahmed Raza"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              {paymentMethod === 'Bank Transfer' ? 'IBAN / Account Number' : 'Mobile Account Number'}
            </label>
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder={paymentMethod === 'Bank Transfer' ? 'PK44 MEZN 000...' : '0321 4458921'}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Submission Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!isAmountValid}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 dark:hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl active:scale-95"
          >
            <span>Submit Payout Request</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 mt-2">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
            <span>Withdrawals are reviewed and disbursed within 24 business hours.</span>
          </div>
        </div>
      </form>
    </Modal>
  );
}
