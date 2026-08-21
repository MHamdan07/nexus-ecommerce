import React from 'react';
import { useApp } from '../../store/AppContext';
import ReferralLinkCard from '../../components/affiliate/ReferralLinkCard';
import { Share2, Users, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AffiliateReferralsPage() {
  const { currentUser } = useApp();
  const affiliateCode = currentUser?.referralCode || 'AHM482';

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Referral Tools & Sharing Center</h2>
        <p className="text-xs text-slate-400">Distribute your custom invitation links and QR codes across social channels</p>
      </div>

      <ReferralLinkCard referralCode={affiliateCode} />

      {/* Best practices */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Best Practices for Network Expansion
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-400 leading-relaxed">
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <span className="font-bold text-white block">1. Share Direct Product Links</span>
            <p>You can append your referral code to any product or category URL on NEXUS to receive instant buyer attribution.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <span className="font-bold text-white block">2. Educate Your Sub-Affiliates</span>
            <p>Teach your Level 1 referrals how to share their codes. When they make sales, you automatically pocket a 5% Level 2 override.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 space-y-1">
            <span className="font-bold text-white block">3. Leverage WhatsApp Communities</span>
            <p>Share high-quality seasonal product announcements in lifestyle, watch collector, and organic wellness WhatsApp groups.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
