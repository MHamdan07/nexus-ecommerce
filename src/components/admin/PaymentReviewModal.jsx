import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDateTime } from '../../utils/formatters';
import { Check, X, ShieldCheck, AlertTriangle, ExternalLink } from 'lucide-react';

export default function PaymentReviewModal({ isOpen, onClose, payment }) {
  const { verifyPayment } = useApp();
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejecting, setIsRejecting] = useState(false);

  if (!payment) return null;

  const handleApprove = () => {
    verifyPayment(payment.id, 'approve');
    onClose();
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      alert('Please enter a reason for rejecting this payment.');
      return;
    }
    verifyPayment(payment.id, 'reject', rejectionReason);
    setRejectionReason('');
    setIsRejecting(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Review Payment ${payment.id}`} maxWidth="max-w-2xl">
      <div className="space-y-6">
        {/* Payment Verification Status Notice */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
            <span>
              Verifying manual receipt for <strong>Order #{payment.orderId}</strong>. Approval will automatically update order status to <strong>Processing</strong> and credit affiliate commission.
            </span>
          </div>
        </div>

        {/* Payment Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block font-medium">Customer</span>
            <span className="font-bold text-slate-900 dark:text-white">{payment.customerName}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Method</span>
            <span className="font-bold text-slate-900 dark:text-white">{payment.method}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Amount</span>
            <span className="font-extrabold text-amber-600 dark:text-amber-400 text-sm">{formatPKR(payment.amount)}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Transaction ID</span>
            <span className="font-mono font-bold text-slate-900 dark:text-white select-all">{payment.transactionId}</span>
          </div>
        </div>

        {/* Payment Proof Receipt Image */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
            Uploaded Proof Receipt
          </span>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-700/80 shadow-md group">
            <img
              src={payment.proofImage}
              alt="Payment Proof Receipt"
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <a
                href={payment.proofImage}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white/90 text-slate-900 text-xs font-bold flex items-center gap-1.5 shadow-lg"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View Full Resolution
              </a>
            </div>
          </div>
        </div>

        {/* Reject Reason Form if Triggered */}
        {isRejecting ? (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 space-y-3">
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 text-xs font-bold">
              <AlertTriangle className="w-4 h-4" /> State Rejection Reason
            </div>
            <textarea
              rows={2}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. Transaction ID not found in bank ledger / screenshot unreadable"
              className="w-full p-3 rounded-xl border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsRejecting(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 transition-colors shadow-sm"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setIsRejecting(true)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold transition-all"
            >
              <X className="w-4 h-4" /> Reject Payment
            </button>
            <button
              onClick={handleApprove}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
            >
              <Check className="w-4 h-4" /> Approve & Confirm Receipt
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
