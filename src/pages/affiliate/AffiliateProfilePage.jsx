import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { User, Phone, Mail, MapPin, Share2, Save, Check } from 'lucide-react';

export default function AffiliateProfilePage() {
  const { currentUser, updateUserProfile } = useApp();

  const [name, setName] = useState(currentUser?.name || 'Ahmed Raza');
  const [phone, setPhone] = useState(currentUser?.phone || '+92 321 4458921');
  const [city, setCity] = useState(currentUser?.city || 'Karachi');
  const [address, setAddress] = useState(currentUser?.address || 'Apartment 4B, Clifton Block 5');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUserProfile({ name, phone, city, address });
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Affiliate Profile & Account Details</h2>
        <p className="text-xs text-slate-400">Manage your partner identity and verified payout recipient details</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'}
              alt="Avatar"
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-amber-500"
            />
            <div>
              <h3 className="font-bold text-sm text-white">{currentUser?.name || 'Ahmed Raza'}</h3>
              <span className="text-amber-400 font-mono text-xs">Sponsor Code: {currentUser?.referralCode || 'AHM482'}</span>
            </div>
          </div>
          <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            Verified Partner
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1.5">
              Full Legal Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1.5">
              Mobile Contact (JazzCash / Easypaisa)
            </label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1.5">
              City
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1.5">
              Business Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-800">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-md transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}
