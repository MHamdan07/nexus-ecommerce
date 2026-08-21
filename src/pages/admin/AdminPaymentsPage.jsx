import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate, formatDateTime } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import PaymentReviewModal from '../../components/admin/PaymentReviewModal';
import { CreditCard, Search, Check, X, Eye, ExternalLink, ShieldCheck } from 'lucide-react';

export default function AdminPaymentsPage() {
  const { payments } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState(null);

  const filteredPayments = payments.filter(p => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return p.id.toLowerCase().includes(q) || p.orderId.toLowerCase().includes(q) || p.customerName.toLowerCase().includes(q) || p.transactionId.toLowerCase().includes(q);
    }
    return true;
  });

  const pendingCount = payments.filter(p => p.status === 'Pending Verification').length;
  const approvedToday = payments.filter(p => p.status === 'Approved').length;

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Manual Payment Proof Verification</h2>
          <p className="text-xs text-slate-400">Review customer bank slips, JazzCash receipts and Easypaisa transactions</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search TxID, Order, Customer..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 focus:outline-none"
          >
            <option value="all">All Payment Statuses</option>
            <option value="Pending Verification">Pending Verification</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
          <span className="text-slate-400 text-[10px] uppercase font-bold">Pending Review</span>
          <div className="text-2xl font-extrabold text-amber-400 mt-1">{pendingCount} Proofs</div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-slate-400 text-[10px] uppercase font-bold">Approved Payments</span>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">{approvedToday} Completed</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400 text-[10px] uppercase font-bold">Total Processed</span>
          <div className="text-2xl font-extrabold text-white mt-1">{payments.length} Records</div>
        </div>

        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
          <span className="text-slate-400 text-[10px] uppercase font-bold">Supported Gateways</span>
          <div className="text-xs font-bold text-blue-400 mt-2">JazzCash, Easypaisa, Meezan Raast</div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Pay ID</th>
              <th className="pb-3 font-bold">Order ID</th>
              <th className="pb-3 font-bold">Customer</th>
              <th className="pb-3 font-bold">Gateway</th>
              <th className="pb-3 font-bold">Amount</th>
              <th className="pb-3 font-bold">TxID / Reference</th>
              <th className="pb-3 font-bold">Receipt</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Review Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {filteredPayments.map(p => (
              <tr key={p.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5 font-mono text-slate-400">{p.id}</td>
                <td className="py-3.5 font-mono font-bold text-white">{p.orderId}</td>
                <td className="py-3.5 font-semibold text-slate-200">{p.customerName}</td>
                <td className="py-3.5">{p.method}</td>
                <td className="py-3.5 font-extrabold text-amber-400">{formatPKR(p.amount)}</td>
                <td className="py-3.5 font-mono font-bold text-slate-300">{p.transactionId}</td>
                <td className="py-3.5">
                  <button
                    onClick={() => setSelectedPayment(p)}
                    className="flex items-center gap-1 text-[11px] text-amber-400 hover:underline"
                  >
                    <Eye className="w-3.5 h-3.5" /> View Slip
                  </button>
                </td>
                <td className="py-3.5">
                  <Badge>{p.status}</Badge>
                </td>
                <td className="py-3.5 text-right">
                  <button
                    onClick={() => setSelectedPayment(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      p.status === 'Pending Verification'
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md animate-pulse'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {p.status === 'Pending Verification' ? 'Review & Verify' : 'View Ticket'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment Review Modal */}
      <PaymentReviewModal
        isOpen={!!selectedPayment}
        onClose={() => setSelectedPayment(null)}
        payment={selectedPayment}
      />
    </div>
  );
}
