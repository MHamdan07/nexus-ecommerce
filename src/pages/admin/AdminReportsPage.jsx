import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import { exportToCSV } from '../../utils/csvExporter';
import { FileBarChart, Download, Printer, TrendingUp, Users, ShoppingBag, Coins } from 'lucide-react';

export default function AdminReportsPage() {
  const { orders, users, products, commissions, withdrawals } = useApp();
  const [activeTab, setActiveTab] = useState('sales');

  const exportSales = () => {
    exportToCSV('sales_revenue_report', [
      { key: 'id', label: 'Order ID' },
      { key: 'customerName', label: 'Customer' },
      { key: 'date', label: 'Date' },
      { key: 'total', label: 'Total Amount (PKR)' },
      { key: 'paymentMethod', label: 'Payment Gateway' },
      { key: 'orderStatus', label: 'Order Status' }
    ], orders);
  };

  const exportAffiliates = () => {
    exportToCSV('affiliates_performance_report', [
      { key: 'name', label: 'Affiliate Name' },
      { key: 'referralCode', label: 'Referral Code' },
      { key: 'email', label: 'Email' },
      { key: 'totalEarned', label: 'Total Commission Earned' },
      { key: 'walletBalance', label: 'Wallet Balance' }
    ], users.filter(u => u.role === 'affiliate'));
  };

  const exportInventory = () => {
    exportToCSV('inventory_stock_report', [
      { key: 'id', label: 'SKU' },
      { key: 'name', label: 'Product Title' },
      { key: 'categoryName', label: 'Category' },
      { key: 'price', label: 'Retail Price (PKR)' },
      { key: 'stock', label: 'Current Warehouse Stock' }
    ], products);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Financial & Operational Reports</h2>
          <p className="text-xs text-slate-400">Generate executive spreadsheets and export CSV records across all modules</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Report Type Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'sales', label: 'Sales & Revenue Summary', icon: ShoppingBag, count: orders.length },
          { id: 'affiliates', label: 'Affiliate Yield Report', icon: Coins, count: users.filter(u => u.role === 'affiliate').length },
          { id: 'inventory', label: 'Inventory & Stock Report', icon: FileBarChart, count: products.length }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                isActive ? 'bg-slate-950 text-white' : 'bg-slate-800 text-slate-400'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Sales Report View */}
      {activeTab === 'sales' && (
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white">Sales & Gross Margins</h3>
            <button
              onClick={exportSales}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Sales CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-bold">Order ID</th>
                  <th className="pb-3 font-bold">Date</th>
                  <th className="pb-3 font-bold">Customer</th>
                  <th className="pb-3 font-bold">Method</th>
                  <th className="pb-3 font-bold">Amount</th>
                  <th className="pb-3 font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {orders.map(o => (
                  <tr key={o.id} className="hover:bg-slate-900/60">
                    <td className="py-3 font-mono font-bold text-white">{o.id}</td>
                    <td className="py-3 text-slate-400">{formatDate(o.date)}</td>
                    <td className="py-3 font-semibold text-slate-200">{o.customerName}</td>
                    <td className="py-3">{o.paymentMethod}</td>
                    <td className="py-3 font-extrabold text-amber-400">{formatPKR(o.total)}</td>
                    <td className="py-3 text-right">{o.orderStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Affiliate Report View */}
      {activeTab === 'affiliates' && (
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white">Affiliate Commission Outflows</h3>
            <button
              onClick={exportAffiliates}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Affiliates CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-bold">Affiliate</th>
                  <th className="pb-3 font-bold">Code</th>
                  <th className="pb-3 font-bold">Total Earned</th>
                  <th className="pb-3 font-bold">Wallet Balance</th>
                  <th className="pb-3 font-bold text-right">Withdrawn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {users.filter(u => u.role === 'affiliate').map(aff => (
                  <tr key={aff.id} className="hover:bg-slate-900/60">
                    <td className="py-3 font-bold text-white">{aff.name}</td>
                    <td className="py-3 font-mono text-amber-400">{aff.referralCode}</td>
                    <td className="py-3 font-extrabold text-white">{formatPKR(aff.totalEarned || 38500)}</td>
                    <td className="py-3 font-bold text-amber-400">{formatPKR(aff.walletBalance || 18450)}</td>
                    <td className="py-3 text-right text-emerald-400 font-bold">{formatPKR(aff.withdrawn || 20050)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Inventory Report View */}
      {activeTab === 'inventory' && (
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white">Warehouse Stock Valuation</h3>
            <button
              onClick={exportInventory}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Inventory CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-bold">SKU ID</th>
                  <th className="pb-3 font-bold">Product Title</th>
                  <th className="pb-3 font-bold">Vertical</th>
                  <th className="pb-3 font-bold">Unit Price</th>
                  <th className="pb-3 font-bold text-right">Available Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-slate-900/60">
                    <td className="py-3 font-mono text-slate-400">{p.id}</td>
                    <td className="py-3 font-bold text-white">{p.name}</td>
                    <td className="py-3 text-amber-400 font-semibold">{p.categoryName}</td>
                    <td className="py-3 font-extrabold text-white">{formatPKR(p.price)}</td>
                    <td className="py-3 text-right font-bold text-emerald-400">{p.stock} Units</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
