import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Package,
  Clock,
  ArrowRight,
  ShoppingBag,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function OrderSuccessPage() {
  const { id } = useParams();
  const { orders } = useApp();

  const order = orders.find(o => o.id === id) || orders[0];

  useEffect(() => {
    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8 animate-fade-in">
      {/* Confirmation Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
          Order Placed Successfully!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Thank you for your order. We have received your request and dispatched SMS tracking notifications.
        </p>
      </div>

      {/* Order Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Order Reference</span>
            <div className="text-lg font-mono font-extrabold text-slate-900 dark:text-white">{order?.id}</div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Status: {order?.orderStatus || 'Payment Verification'}</span>
            </span>
          </div>
        </div>

        {/* Breakdown */}
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Purchased Items
          </span>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {order?.items?.map((item, i) => (
              <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{item.name}</span>
                    <span className="text-slate-400">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{formatPKR(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Total and Payment */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-slate-400 font-semibold uppercase text-[10px]">Payment Information</span>
            <div className="font-bold text-slate-900 dark:text-white">{order?.paymentMethod}</div>
            <div className="text-amber-500 font-medium">Payment Status: {order?.paymentStatus}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1 text-right">
            <span className="text-slate-400 font-semibold uppercase text-[10px]">Total Amount</span>
            <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400">{formatPKR(order?.total)}</div>
            <div className="text-slate-400 text-[10px]">Includes all shipping and duties</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Link
            to="/account/orders"
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white text-center font-bold text-xs shadow-md transition-colors"
          >
            Track in Customer Dashboard
          </Link>
          <Link
            to="/shop"
            className="w-full sm:flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-center font-bold text-xs transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
