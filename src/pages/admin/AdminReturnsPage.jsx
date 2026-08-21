import React, { useState } from 'react';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { RotateCcw, Check, X, ShieldAlert } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export default function AdminReturnsPage() {
  const { addToast } = useApp();
  const [returnRequests, setReturnRequests] = useState([
    {
      id: 'RET-401',
      orderId: 'ORD-10288',
      customerName: 'Sara Khan',
      productName: 'AuraSound Pro ANC Wireless Earbuds',
      amount: 6800,
      reason: 'Incorrect color variant requested for gift swap',
      date: '2025-02-14',
      status: 'Approved'
    },
    {
      id: 'RET-402',
      orderId: 'ORD-10271',
      customerName: 'Bilal Farooq',
      productName: 'Imperial Raw Silk Embroidered Kurta Set',
      amount: 9800,
      reason: 'Size fitting adjustment requested',
      date: '2025-02-18',
      status: 'Pending'
    }
  ]);

  const handleAction = (id, newStatus) => {
    setReturnRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    addToast({ title: `Return ${newStatus}`, message: `Return ticket ${id} marked as ${newStatus}.`, type: 'info' });
  };

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Customer Returns & Refund Claims</h2>
        <p className="text-xs text-slate-400">Process 7-day guarantee return claims and inspection tickets</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Ticket ID</th>
              <th className="pb-3 font-bold">Order ID</th>
              <th className="pb-3 font-bold">Customer</th>
              <th className="pb-3 font-bold">Product</th>
              <th className="pb-3 font-bold">Refund Amount</th>
              <th className="pb-3 font-bold">Reason</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Review</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {returnRequests.map(r => (
              <tr key={r.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5 font-mono font-bold text-white">{r.id}</td>
                <td className="py-3.5 font-mono text-slate-400">{r.orderId}</td>
                <td className="py-3.5 font-semibold text-slate-200">{r.customerName}</td>
                <td className="py-3.5">{r.productName}</td>
                <td className="py-3.5 font-bold text-amber-400">{formatPKR(r.amount)}</td>
                <td className="py-3.5 text-slate-400 max-w-xs truncate">{r.reason}</td>
                <td className="py-3.5">
                  <Badge>{r.status}</Badge>
                </td>
                <td className="py-3.5 text-right space-x-2">
                  {r.status === 'Pending' ? (
                    <>
                      <button
                        onClick={() => handleAction(r.id, 'Approved')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(r.id, 'Rejected')}
                        className="px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 text-rose-400 font-bold text-[11px]"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="text-slate-500 text-[11px]">Processed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
