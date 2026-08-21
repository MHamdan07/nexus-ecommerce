import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { ArrowDownToLine, Check, X, ShieldCheck, Landmark } from 'lucide-react';

export default function AdminWithdrawalsPage() {
  const { withdrawals, verifyWithdrawal } = useApp();
  const [selectedWdr, setSelectedWdr] = useState(null);
  const [txRef, setTxRef] = useState('');

  const pendingWithdrawals = withdrawals.filter(w => w.status === 'Pending');

  const handleApprove = (wdrId) => {
    verifyWithdrawal(wdrId, 'approve', txRef || `FT-PAID-${Date.now().toString().slice(-6)}`);
    setSelectedWdr(null);
    setTxRef('');
  };

  const handleReject = (wdrId) => {
    verifyWithdrawal(wdrId, 'reject');
    setSelectedWdr(null);
  };

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Affiliate & Partner Payout Approvals</h2>
          <p className="text-xs text-slate-400">Review requested payouts, verified 5% fee deductions and bank details</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Request ID</th>
              <th className="pb-3 font-bold">User</th>
              <th className="pb-3 font-bold">Role</th>
              <th className="pb-3 font-bold">Requested</th>
              <th className="pb-3 font-bold">Fee (5%)</th>
              <th className="pb-3 font-bold">Net Disbursed</th>
              <th className="pb-3 font-bold">Receiving Account</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {withdrawals.map(w => (
              <tr key={w.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5 font-mono font-bold text-white">{w.id}</td>
                <td className="py-3.5 font-semibold text-slate-200">{w.userName}</td>
                <td className="py-3.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold bg-slate-800 text-amber-400">
                    {w.userRole}
                  </span>
                </td>
                <td className="py-3.5 font-bold text-slate-200">{formatPKR(w.requestedAmount)}</td>
                <td className="py-3.5 text-rose-400 font-bold">- {formatPKR(w.feeAmount)}</td>
                <td className="py-3.5 font-extrabold text-emerald-400 text-sm">{formatPKR(w.netAmount)}</td>
                <td className="py-3.5 font-mono text-[11px] text-slate-300">{w.accountDetails}</td>
                <td className="py-3.5">
                  <Badge>{w.status}</Badge>
                </td>
                <td className="py-3.5 text-right">
                  {w.status === 'Pending' ? (
                    <button
                      onClick={() => setSelectedWdr(w)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm"
                    >
                      Process Payout
                    </button>
                  ) : (
                    <span className="text-slate-500 text-[11px]">{w.transactionRef || 'Settled'}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Disbursal Modal */}
      <Modal
        isOpen={!!selectedWdr}
        onClose={() => setSelectedWdr(null)}
        title={`Process Withdrawal - ${selectedWdr?.id}`}
        maxWidth="max-w-md"
      >
        {selectedWdr && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Beneficiary:</span>
                <span className="font-bold text-white">{selectedWdr.userName} ({selectedWdr.userRole})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Requested Capital:</span>
                <span className="font-bold text-white">{formatPKR(selectedWdr.requestedAmount)}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>Fee (5%):</span>
                <span>- {formatPKR(selectedWdr.feeAmount)}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-emerald-400 pt-2 border-t border-slate-700">
                <span>Net Transfer Amount:</span>
                <span>{formatPKR(selectedWdr.netAmount)}</span>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">
                Bank Transaction Reference / Raast TxID
              </label>
              <input
                type="text"
                value={txRef}
                onChange={(e) => setTxRef(e.target.value)}
                placeholder="e.g. IBFT-992810-JC"
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-mono text-xs focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => handleReject(selectedWdr.id)}
                className="px-4 py-2 rounded-xl text-rose-400 border border-rose-800/40 hover:bg-rose-950/40 font-bold"
              >
                Reject Request
              </button>
              <button
                onClick={() => handleApprove(selectedWdr.id)}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md"
              >
                Confirm Payout Disbursed
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
