import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { Settings, Save, ShieldCheck, DollarSign, Truck, Smartphone } from 'lucide-react';

export default function AdminSettingsPage() {
  const { settings, addToast } = useApp();

  const [siteName, setSiteName] = useState(settings.general?.siteName || 'NEXUS Global Commerce');
  const [shippingFee, setShippingFee] = useState(settings.general?.flatShippingFee || 250);
  const [freeThreshold, setFreeThreshold] = useState(settings.general?.freeShippingThreshold || 5000);
  const [minWithdrawal, setMinWithdrawal] = useState(settings.withdrawals?.minimumAmount || 1000);
  const [withdrawalFee, setWithdrawalFee] = useState(settings.withdrawals?.feePercent || 5.0);

  const handleSave = (e) => {
    e.preventDefault();
    addToast({ title: 'Platform Settings Updated', message: 'All general, shipping, and withdrawal rules saved locally.', type: 'success' });
  };

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">System & Gateway Settings</h2>
        <p className="text-xs text-slate-400">Configure global platform constants, shipping subsidies and payment instructions</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* General and Shipping Settings */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-white uppercase text-[10px] flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-400" /> General & Logistics Configuration
            </h3>

            <div>
              <label className="block font-bold text-slate-400 mb-1">Platform Brand Title</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-medium focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-400 mb-1">Flat Shipping Fee (PKR)</label>
                <input
                  type="number"
                  value={shippingFee}
                  onChange={(e) => setShippingFee(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Free Delivery Threshold</label>
                <input
                  type="number"
                  value={freeThreshold}
                  onChange={(e) => setFreeThreshold(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Withdrawal & Financial Rules */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-white uppercase text-[10px] flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-amber-400" /> Payout & Treasury Governance
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-400 mb-1">Minimum Payout (PKR)</label>
                <input
                  type="number"
                  value={minWithdrawal}
                  onChange={(e) => setMinWithdrawal(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Withdrawal Fee (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={withdrawalFee}
                  onChange={(e) => setWithdrawalFee(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-slate-400 space-y-0.5">
              <span className="font-bold text-slate-300 block">Currency & Settlement</span>
              <p>Default Base: PKR (Rs.) &bull; SECP Compliance Enabled</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-800">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-md active:scale-95 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save All Configurations</span>
          </button>
        </div>
      </form>
    </div>
  );
}
