import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { ShoppingBag, Search, Eye, RotateCcw, Check, Clock, AlertCircle } from 'lucide-react';

export default function CustomerOrdersPage() {
  const { currentUser, orders, addToast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [returnReason, setReturnReason] = useState('');

  const userOrders = orders.filter(o => o.userId === currentUser?.id || currentUser?.role === 'customer');

  const filteredOrders = userOrders.filter(o => {
    if (statusFilter !== 'all' && o.orderStatus !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return o.id.toLowerCase().includes(q) ||
        o.items?.some(i => i.name.toLowerCase().includes(q));
    }
    return true;
  });

  const handleReturnSubmit = (e) => {
    e.preventDefault();
    setReturnModalOpen(false);
    addToast({
      title: 'Return Request Registered',
      message: `Return request for order #${selectedOrder.id} submitted for review.`,
      type: 'info'
    });
    setReturnReason('');
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">My Orders</h2>
          <p className="text-xs text-slate-400">Complete order history and delivery timelines</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID..."
              className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="Payment Verification">Payment Verification</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Order ID</th>
              <th className="pb-3 font-bold">Date</th>
              <th className="pb-3 font-bold">Products</th>
              <th className="pb-3 font-bold">Payment</th>
              <th className="pb-3 font-bold">Total</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
            {filteredOrders.map(order => (
              <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="py-4 font-mono font-bold text-slate-900 dark:text-white">{order.id}</td>
                <td className="py-4 text-slate-500">{formatDate(order.date)}</td>
                <td className="py-4">
                  <div className="flex items-center gap-1.5">
                    {order.items?.slice(0, 3).map((item, idx) => (
                      <img key={idx} src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover" title={item.name} />
                    ))}
                    {order.items?.length > 3 && (
                      <span className="text-[10px] text-slate-400">+{order.items.length - 3}</span>
                    )}
                  </div>
                </td>
                <td className="py-4">{order.paymentMethod}</td>
                <td className="py-4 font-extrabold text-slate-900 dark:text-white">{formatPKR(order.total)}</td>
                <td className="py-4">
                  <Badge>{order.orderStatus}</Badge>
                </td>
                <td className="py-4 text-right">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 font-bold text-xs transition-colors"
                  >
                    Track
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detailed Order Timeline Modal */}
      <Modal
        isOpen={!!selectedOrder && !returnModalOpen}
        onClose={() => setSelectedOrder(null)}
        title={`Order Tracking - ${selectedOrder?.id}`}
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
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Grand Total</span>
                <span className="text-base font-extrabold text-amber-500">{formatPKR(selectedOrder.total)}</span>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] block mb-3">
                Tracking History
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

            {/* Action buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
              {selectedOrder.orderStatus === 'Delivered' && (
                <button
                  onClick={() => setReturnModalOpen(true)}
                  className="px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-500 text-xs font-bold hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Request 7-Day Return
                </button>
              )}
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-amber-600 text-white text-xs font-bold ml-auto"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Return Request Modal */}
      <Modal
        isOpen={returnModalOpen}
        onClose={() => setReturnModalOpen(false)}
        title={`Request Return for #${selectedOrder?.id}`}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleReturnSubmit} className="space-y-4 text-xs">
          <p className="text-slate-500 dark:text-slate-400">
            Please provide a reason for the return. Our quality assurance team will inspect the request and issue a replacement or refund within 24 hours.
          </p>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[10px] mb-1">
              Reason for Return
            </label>
            <select
              required
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="">Select a reason...</option>
              <option value="Damaged in transit">Damaged in transit</option>
              <option value="Incorrect size or variant">Incorrect size or variant</option>
              <option value="Item defective or not working">Item defective or not working</option>
              <option value="Changed mind">Changed mind (within 7 days)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setReturnModalOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold"
            >
              Submit Return Claim
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
