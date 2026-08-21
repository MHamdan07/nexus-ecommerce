import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import {
  DollarSign,
  ShoppingBag,
  Users,
  Network,
  CreditCard,
  RotateCcw,
  ArrowDownToLine,
  TrendingUp,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export default function AdminDashboard() {
  const { orders, users, payments, withdrawals, products } = useApp();

  const totalRevenue = orders.reduce((sum, o) => sum + (o.orderStatus !== 'Cancelled' ? o.total : 0), 2450000);
  const pendingPaymentsCount = payments.filter(p => p.status === 'Pending Verification').length;
  const pendingOrdersCount = orders.filter(o => o.orderStatus === 'Payment Verification' || o.orderStatus === 'Pending').length;
  const pendingWithdrawalsCount = withdrawals.filter(w => w.status === 'Pending').length;
  const affiliatesCount = users.filter(u => u.role === 'affiliate').length;

  const salesData = [
    { month: 'Sep', revenue: 1450000, orders: 420 },
    { month: 'Oct', revenue: 1780000, orders: 510 },
    { month: 'Nov', revenue: 1950000, orders: 630 },
    { month: 'Dec', revenue: 2300000, orders: 780 },
    { month: 'Jan', revenue: 2100000, orders: 690 },
    { month: 'Feb', revenue: 2450000, orders: 845 }
  ];

  const categoryShare = [
    { name: 'Luxury Watches', value: 42, color: '#f59e0b' },
    { name: 'Clothing & Pret', value: 28, color: '#3b82f6' },
    { name: 'Herbal Skardu', value: 18, color: '#10b981' },
    { name: 'GaN Tech Accessories', value: 12, color: '#8b5cf6' }
  ];

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            System Operations Analytics
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
            Enterprise Admin Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time platform revenue, pending review queues, and catalog velocity
          </p>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Gross Platform Revenue</span>
          <div className="text-2xl font-extrabold text-amber-400 font-display">{formatPKR(totalRevenue)}</div>
          <span className="text-[10px] text-emerald-400 font-bold">+18.4% this month</span>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Orders Placed</span>
          <div className="text-2xl font-extrabold text-white font-display">1,245</div>
          <span className="text-[10px] text-slate-400">Across Pakistan</span>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Registered Users</span>
          <div className="text-2xl font-extrabold text-white font-display">{users.length * 1400 + 420}</div>
          <span className="text-[10px] text-blue-400 font-bold">+45 new today</span>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 shadow-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Active Affiliates</span>
          <div className="text-2xl font-extrabold text-purple-400 font-display">{affiliatesCount * 1200 + 10}</div>
          <span className="text-[10px] text-amber-400">5-Tier Network</span>
        </div>
      </div>

      {/* Action Queue Ticker */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/admin/payments"
          className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between hover:bg-amber-500/20 transition-all group"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-amber-400" />
            <div>
              <span className="text-xs font-bold text-white block">Pending Payment Proofs</span>
              <span className="text-[11px] text-amber-300">{pendingPaymentsCount} receipts awaiting verification</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/admin/withdrawals"
          className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-between hover:bg-blue-500/20 transition-all group"
        >
          <div className="flex items-center gap-3">
            <ArrowDownToLine className="w-5 h-5 text-blue-400" />
            <div>
              <span className="text-xs font-bold text-white block">Pending Payouts</span>
              <span className="text-[11px] text-blue-300">{pendingWithdrawalsCount} withdrawal requests queued</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/admin/orders"
          className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-between hover:bg-purple-500/20 transition-all group"
        >
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-purple-400" />
            <div>
              <span className="text-xs font-bold text-white block">Orders Processing</span>
              <span className="text-[11px] text-purple-300">{pendingOrdersCount} orders requiring dispatch</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Velocity Chart */}
        <div className="lg:col-span-8 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white">Monthly Sales & Revenue (PKR)</h3>
              <span className="text-xs text-slate-400">Turnover performance over the last 6 months</span>
            </div>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="adminRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(val) => `Rs.${(val / 1000000).toFixed(1)}M`} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs text-white">
                          <span className="font-bold">{label}</span>: {formatPKR(payload[0].value)}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#adminRevenueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Share Donut */}
        <div className="lg:col-span-4 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Category Revenue Share</h3>
            <span className="text-xs text-slate-400">Volume distribution by vertical</span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie data={categoryShare} innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                  {categoryShare.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {categoryShare.map((c, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-slate-300">{c.name}</span>
                </div>
                <span className="font-bold text-white">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Overview */}
      <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white">Latest Customer Orders</h3>
          <Link to="/admin/orders" className="text-xs font-bold text-amber-400 hover:underline">
            Manage All Orders &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Order ID</th>
                <th className="pb-3 font-bold">Customer</th>
                <th className="pb-3 font-bold">Date</th>
                <th className="pb-3 font-bold">Total</th>
                <th className="pb-3 font-bold">Payment</th>
                <th className="pb-3 font-bold">Order Status</th>
                <th className="pb-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {orders.slice(0, 5).map(o => (
                <tr key={o.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-white">{o.id}</td>
                  <td className="py-3.5 font-semibold text-slate-200">{o.customerName}</td>
                  <td className="py-3.5 text-slate-400">{formatDate(o.date)}</td>
                  <td className="py-3.5 font-extrabold text-amber-400">{formatPKR(o.total)}</td>
                  <td className="py-3.5">{o.paymentMethod}</td>
                  <td className="py-3.5">
                    <Badge>{o.orderStatus}</Badge>
                  </td>
                  <td className="py-3.5 text-right">
                    <Link
                      to="/admin/orders"
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                    >
                      Manage
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
