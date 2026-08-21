import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import Modal from '../../components/common/Modal';
import { MapPin, Plus, Edit2, Trash2, Check } from 'lucide-react';

export default function CustomerAddressesPage() {
  const { currentUser, updateUserProfile, addToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [addressData, setAddressData] = useState({
    title: 'Primary Residence',
    address: currentUser?.address || 'House 42, Block G, Model Town',
    city: currentUser?.city || 'Lahore',
    phone: currentUser?.phone || '+92 301 5550192',
    isDefault: true
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({
      address: addressData.address,
      city: addressData.city,
      phone: addressData.phone
    });
    setModalOpen(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Saved Delivery Addresses</h2>
          <p className="text-xs text-slate-400">Manage shipping destinations for swift checkout</p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-amber-500/40 relative space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-500" /> Primary Residence
            </span>
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              Default Address
            </span>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5 pt-1">
            <p className="font-semibold">{currentUser?.name}</p>
            <p>{currentUser?.address || 'House 42, Block G, Model Town'}</p>
            <p>{currentUser?.city || 'Lahore'}, Pakistan</p>
            <p className="text-slate-400">{currentUser?.phone || '+92 301 5550192'}</p>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-end">
            <button
              onClick={() => setModalOpen(true)}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <Edit2 className="w-3.5 h-3.5" /> Edit Details
            </button>
          </div>
        </div>
      </div>

      {/* Address Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Update Delivery Address">
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Street Address</label>
            <input
              type="text"
              required
              value={addressData.address}
              onChange={(e) => setAddressData({ ...addressData, address: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">City</label>
              <input
                type="text"
                required
                value={addressData.city}
                onChange={(e) => setAddressData({ ...addressData, city: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Contact Phone</label>
              <input
                type="text"
                required
                value={addressData.phone}
                onChange={(e) => setAddressData({ ...addressData, phone: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400"
            >
              Save Address
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
