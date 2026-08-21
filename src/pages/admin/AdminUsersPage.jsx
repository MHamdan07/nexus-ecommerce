import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatDate, formatPKR } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { Users, Search, Filter, UserCheck, ShieldAlert, Eye, UserX, UserPlus } from 'lucide-react';

export default function AdminUsersPage() {
  const { users, currentUser, logAdminAction, addToast } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = users.filter(u => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.referralCode && u.referralCode.toLowerCase().includes(q));
    }
    return true;
  });

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Platform Users Directory</h2>
          <p className="text-xs text-slate-400">Total {users.length} registered profiles across all ecosystem roles</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, code..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 focus:outline-none"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customers</option>
            <option value="affiliate">Affiliates</option>
            <option value="partner">Partners</option>
            <option value="admin">Administrators</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">User</th>
              <th className="pb-3 font-bold">Contact Info</th>
              <th className="pb-3 font-bold">Role</th>
              <th className="pb-3 font-bold">Referral Code</th>
              <th className="pb-3 font-bold">City</th>
              <th className="pb-3 font-bold">Joined</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {filteredUsers.map(u => (
              <tr key={u.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                    <div>
                      <span className="font-bold text-white block">{u.name}</span>
                      <span className="text-[10px] text-slate-400">{u.id}</span>
                    </div>
                  </div>
                </td>
                <td className="py-3.5">
                  <span className="text-slate-200 block">{u.email}</span>
                  <span className="text-[10px] text-slate-400">{u.phone}</span>
                </td>
                <td className="py-3.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-slate-800 text-amber-400">
                    {u.role}
                  </span>
                </td>
                <td className="py-3.5 font-mono font-bold text-amber-400">{u.referralCode || 'None'}</td>
                <td className="py-3.5">{u.city || 'Islamabad'}</td>
                <td className="py-3.5 text-slate-400">{formatDate(u.joinedDate)}</td>
                <td className="py-3.5">
                  <Badge>{u.status}</Badge>
                </td>
                <td className="py-3.5 text-right">
                  <button
                    onClick={() => setSelectedUser(u)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Details Inspector Modal */}
      <Modal
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title={`User Profile - ${selectedUser?.name}`}
        maxWidth="max-w-xl"
      >
        {selectedUser && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800 border border-slate-700">
              <img src={selectedUser.avatar} alt={selectedUser.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-500" />
              <div>
                <h3 className="font-bold text-base text-white">{selectedUser.name}</h3>
                <span className="text-amber-400 uppercase font-bold text-[10px]">{selectedUser.role} Account</span>
                <p className="text-slate-400 mt-0.5">{selectedUser.email} &bull; {selectedUser.phone}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-slate-300">
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] block">Referral Code</span>
                <span className="font-mono font-bold text-white">{selectedUser.referralCode || 'None'}</span>
              </div>
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] block">Referred By</span>
                <span className="font-mono font-bold text-white">{selectedUser.referredBy || 'Direct / Organic'}</span>
              </div>
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] block">City & Address</span>
                <span className="font-bold text-white">{selectedUser.city}, {selectedUser.address || 'Address unprovided'}</span>
              </div>
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] block">Profile Completion</span>
                <span className="font-bold text-emerald-400">{selectedUser.profileCompletion || 100}% Verified</span>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs"
              >
                Close Profile
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
