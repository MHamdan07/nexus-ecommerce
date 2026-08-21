import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  Heart,
  ArrowRight,
  Eye,
  Truck,
  Sparkles,
  MapPin
} from 'lucide-react';

export default function CustomerDashboard() {
  const { currentUser, orders, wishlist } = useApp();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const userOrders = orders.filter(o => o.userId === currentUser?.id || currentUser?.role === 'customer');
  const pendingOrders = userOrders.filter(o => o.orderStatus !== 'Delivered' && o.orderStatus !== 'Cancelled');
  const completedOrders = userOrders.filter(o => o.orderStatus === 'Delivered');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Customer Account Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
            Good Afternoon, {currentUser?.name || 'Sara'}
          </h1>
          <p className="text-xs text-slate-400 max-w-md">
            Track active deliveries, review past orders, manage your shipping addresses and wishlist.
          </p>
        </div>

        <Link
          to="/shop"
          className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-lg self-start sm:self-auto transition-all active:scale-95 flex items-center gap-2 shrink-0"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Top 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Total Orders</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">{userOrders.length}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">In Progress</span>
            <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-0.5">{pendingOrders.length}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Delivered</span>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">{completedOrders.length}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Wishlist</span>
            <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-0.5">{wishlist.length}</div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-4 p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Orders</h3>
            <p className="text-xs text-slate-400">View timeline tracking and invoice details</p>
          </div>
          <Link to="/account/orders" className="text-xs font-bold text-amber-500 hover:underline">
            View All ({userOrders.length}) &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Order ID</th>
                <th className="pb-3 font-bold">Date</th>
                <th className="pb-3 font-bold">Items</th>
                <th className="pb-3 font-bold">Amount</th>
                <th className="pb-3 font-bold">Status</th>
                <th className="pb-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {userOrders.slice(0, 4).map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-slate-900 dark:text-white">{order.id}</td>
                  <td className="py-3.5 text-slate-500">{formatDate(order.date)}</td>
                  <td className="py-3.5">{order.items?.length} products</td>
                  <td className="py-3.5 font-extrabold text-slate-900 dark:text-white">{formatPKR(order.total)}</td>
                  <td className="py-3.5">
                    <Badge>{order.orderStatus}</Badge>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 font-bold text-xs transition-colors"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details - ${selectedOrder?.id}`}
        maxWidth="max-w-2xl"
      >
        {selectedOrder && (
          <div className="space-y-6 text-xs">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Delivery Status</span>
                <Badge className="mt-1">{selectedOrder.orderStatus}</Badge>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Paid</span>
                <span className="text-base font-extrabold text-amber-500">{formatPKR(selectedOrder.total)}</span>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] block mb-3">
                Tracking Milestones
              </span>
              <div className="space-y-3 pl-2 border-l-2 border-amber-500/30">
                {selectedOrder.timeline?.map((item, idx) => (
                  <div key={idx} className="relative pl-4 space-y-0.5">
                    <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-white dark:ring-slate-900" />
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900 dark:text-white">{item.status}</span>
                      <span className="text-[10px] text-slate-400">{item.time}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Products in this order */}
            <div>
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] block mb-2">
                Order Items ({selectedOrder.items?.length})
              </span>
              <div className="space-y-2">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block">{item.name}</span>
                        <span className="text-slate-400">Qty: {item.quantity} x {formatPKR(item.price)}</span>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">{formatPKR(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
