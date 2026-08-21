import React, { useState } from 'react';
import { Copy, Check, Share2, MessageCircle, Send, QrCode } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export default function ReferralLinkCard({ referralCode = 'AHM482' }) {
  const { addToast } = useApp();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const fullReferralUrl = `${window.location.origin}/register?ref=${referralCode}`;

  const copyToClipboard = (text, type = 'link') => {
    navigator.clipboard.writeText(text);
    if (type === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
      addToast({ title: 'Link Copied', message: 'Referral link copied to clipboard!', type: 'success' });
    } else {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
      addToast({ title: 'Code Copied', message: `Referral code ${text} copied!`, type: 'success' });
    }
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`Shop premium lifestyle products and join our high-earning affiliate community! Register with my code ${referralCode}: ${fullReferralUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const shareTelegram = () => {
    const text = encodeURIComponent(`Join NEXUS Commerce & Referral Network: ${fullReferralUrl}`);
    window.open(`https://t.me/share/url?url=${encodeURIComponent(fullReferralUrl)}&text=${text}`, '_blank');
  };

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullReferralUrl)}`, '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Share2 className="w-3.5 h-3.5" /> Affiliate Referral Center
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              Share Your Link & Earn Up to 5 Levels
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl">
              Earn 10% on direct referrals, plus cascading commissions across Level 2 (5%), Level 3 (3%), Level 4 (2%), and Level 5 (1%).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowQR(!showQR)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>{showQR ? 'Hide QR' : 'Show QR'}</span>
            </button>
          </div>
        </div>

        {/* Link and Code inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 flex items-center bg-slate-800/80 border border-slate-700/80 rounded-2xl p-1.5 pl-4 shadow-inner">
            <span className="text-xs text-slate-400 font-mono truncate flex-1 select-all">
              {fullReferralUrl}
            </span>
            <button
              onClick={() => copyToClipboard(fullReferralUrl, 'link')}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-all active:scale-95 shadow-md"
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between bg-slate-800/80 border border-slate-700/80 rounded-2xl p-2 px-4">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Referral Code</span>
              <span className="font-mono text-base font-extrabold text-amber-400 tracking-wider">{referralCode}</span>
            </div>
            <button
              onClick={() => copyToClipboard(referralCode, 'code')}
              className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Social Share Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-800">
          <span className="text-xs text-slate-400 font-medium">Quick Share:</span>
          <button
            onClick={shareWhatsApp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600/30 text-emerald-400 text-xs font-semibold transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </button>
          <button
            onClick={shareTelegram}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30 text-blue-400 text-xs font-semibold transition-all"
          >
            <Send className="w-3.5 h-3.5" /> Telegram
          </button>
          <button
            onClick={shareFacebook}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 hover:bg-indigo-600/30 text-indigo-400 text-xs font-semibold transition-all"
          >
            Facebook
          </button>
        </div>

        {/* QR Code Modal Display */}
        {showQR && (
          <div className="mt-2 p-6 bg-white rounded-2xl flex flex-col items-center justify-center text-center text-slate-900 animate-fade-in max-w-xs mx-auto">
            <div className="w-40 h-40 bg-slate-100 rounded-xl p-2 border border-slate-200 flex items-center justify-center mb-3">
              {/* Responsive SVG QR code simulation */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
                <path d="M0 0h35v35H0V0zm5 5v25h25V5H5zm5 5h15v15H10V10zM65 0h35v35H65V0zm5 5v25h25V5H70zm5 5h15v15H75V10zM0 65h35v35H0V65zm5 5v25h25V70H5zm5 5h15v15H10V75zM45 10h10v10H45zm0 25h10v10H45zm25 35h10v10H70zm15 0h10v10H85zm-25 15h10v10H60zm15 10h20v10H75zm-30-5h10v20H45zm15-20h10v10H60zm-35 5h10v10H25z" />
              </svg>
            </div>
            <span className="text-xs font-bold">Scan to Register with {referralCode}</span>
            <span className="text-[11px] text-slate-500 mt-0.5">Instant attribution locked upon scanning</span>
          </div>
        )}
      </div>
    </div>
  );
}
