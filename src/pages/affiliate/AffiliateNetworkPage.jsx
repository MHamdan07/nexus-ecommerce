import React from 'react';
import { useApp } from '../../store/AppContext';
import ReferralTreeVisualizer from '../../components/affiliate/ReferralTreeVisualizer';

export default function AffiliateNetworkPage() {
  const { referralNetwork } = useApp();

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">5-Tier Downline Structure</h2>
        <p className="text-xs text-slate-400">Complete architectural breakdown of members, volumes and sales yields</p>
      </div>

      <ReferralTreeVisualizer networkData={referralNetwork} />
    </div>
  );
}
