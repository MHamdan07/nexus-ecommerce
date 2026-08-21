import React from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR, formatDate } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import ReferralTreeVisualizer from '../../components/affiliate/ReferralTreeVisualizer';
import { Network, Sparkles, Users, Award, Coins } from 'lucide-react';

export default function AdminAffiliatesPage() {
  const { users, commissions, referralNetwork } = useApp();

  const affiliates = users.filter(u => u.role === 'affiliate' || u.role === 'admin');

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Affiliate Partner Network & Downline Control</h2>
        <p className="text-xs text-slate-400">Manage 5-tier organizational structures, sponsor trees and affiliate rankings</p>
      </div>

      {/* Top Affiliate Rankings */}
      <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> Active Top Affiliates
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Affiliate</th>
                <th className="pb-3 font-bold">Code</th>
                <th className="pb-3 font-bold">Direct (L1)</th>
                <th className="pb-3 font-bold">Network Size</th>
                <th className="pb-3 font-bold">Total Earned</th>
                <th className="pb-3 font-bold">Wallet Available</th>
                <th className="pb-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {affiliates.map(aff => (
                <tr key={aff.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={aff.avatar} alt={aff.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <span className="font-bold text-white block">{aff.name}</span>
                        <span className="text-[10px] text-slate-400">{aff.city}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 font-mono font-bold text-amber-400">{aff.referralCode}</td>
                  <td className="py-3.5 font-bold">{aff.directReferralsCount || 24} members</td>
                  <td className="py-3.5 font-bold text-purple-400">{aff.networkSize || 87} downlines</td>
                  <td className="py-3.5 font-extrabold text-white">{formatPKR(aff.totalEarned || 38500)}</td>
                  <td className="py-3.5 font-extrabold text-amber-400">{formatPKR(aff.walletBalance || 18450)}</td>
                  <td className="py-3.5 text-right">
                    <Badge>{aff.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Downline Tree Visualizer */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white">Interactive Downline Inspector (Ahmed Raza - AHM482)</h3>
        <ReferralTreeVisualizer networkData={referralNetwork} />
      </div>
    </div>
  );
}
