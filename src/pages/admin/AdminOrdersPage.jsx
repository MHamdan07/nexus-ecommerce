import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { ShoppingBag, Search, Filter, Eye, Truck, Check, RotateCcw, AlertTriangle } from 'lucide-react';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter(o => {
    if (statusFilter !== 'all' && o.orderStatus !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.customerPhone.includes(q);
    }
    return true;
  });

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => ({ ...prev, orderStatus: newStatus }));
    }
  };

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Customer Orders Management</h2>
          <p className="text-xs text-slate-400">Total {orders.length} orders recorded with automated affiliate attribution</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order, customer, phone..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="Payment Verification">Payment Verification</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Order ID</th>
              <th className="pb-3 font-bold">Customer</th>
              <th className="pb-3 font-bold">Date</th>
              <th className="pb-3 font-bold">Amount</th>
              <th className="pb-3 font-bold">Payment</th>
              <th className="pb-3 font-bold">Affiliate</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {filteredOrders.map(order => (
              <tr key={order.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5 font-mono font-bold text-white">{order.id}</td>
                <td className="py-3.5">
                  <span className="font-bold text-slate-200 block">{order.customerName}</span>
                  <span className="text-[10px] text-slate-400">{order.customerPhone}</span>
                </td>
                <td className="py-3.5 text-slate-400">{formatDate(order.date)}</td>
                <td className="py-3.5 font-extrabold text-amber-400">{formatPKR(order.total)}</td>
                <td className="py-3.5">
                  <span className="block text-slate-200">{order.paymentMethod}</span>
                  <span className="text-[10px] text-slate-400">{order.paymentStatus}</span>
                </td>
                <td className="py-3.5">
                  {order.affiliateAttribution ? (
                    <span className="font-mono text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                      {order.affiliateAttribution.referralCode} ({formatPKR(order.affiliateAttribution.commissionAmount)})
                    </span>
                  ) : (
                    <span className="text-slate-500">Direct</span>
                  )}
                </td>
                <td className="py-3.5">
                  <Badge>{order.orderStatus}</Badge>
                </td>
                <td className="py-3.5 text-right">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Management Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Manage Order #${selectedOrder?.id}`}
        maxWidth="max-w-2xl"
      >
        {selectedOrder && (
          <div className="space-y-6 text-xs text-slate-300">
            {/* Status Change Selector */}
            <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Current Order Status</span>
                <Badge className="mt-1">{selectedOrder.orderStatus}</Badge>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-[11px]">Update To:</span>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-600 text-white font-bold focus:outline-none"
                >
                  <option value="Payment Verification">Payment Verification</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Recipient & Address */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-800/60 rounded-xl border border-slate-700 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Customer Info</span>
                <p className="font-bold text-white">{selectedOrder.customerName}</p>
                <p>{selectedOrder.customerEmail}</p>
                <p>{selectedOrder.customerPhone}</p>
              </div>

              <div className="p-3.5 bg-slate-800/60 rounded-xl border border-slate-700 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Delivery Address</span>
                <p className="font-bold text-white">{selectedOrder.shippingAddress?.city}, Pakistan</p>
                <p>{selectedOrder.shippingAddress?.address}</p>
                <p>Zip: {selectedOrder.shippingAddress?.postalCode}</p>
              </div>
            </div>

            {/* Items */}
            <div>
              <span className="font-bold text-white uppercase text-[10px] block mb-2">Purchased Products</span>
              <div className="space-y-2">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <span className="font-bold text-white block">{item.name}</span>
                        <span className="text-slate-400">Qty: {item.quantity} x {formatPKR(item.price)}</span>
                      </div>
                    </div>
                    <span className="font-bold text-amber-400">{formatPKR(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 text-white font-bold"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
