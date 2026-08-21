import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import {
  Sparkles,
  Share2,
  TrendingUp,
  Percent,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Calculator,
  Users,
  Coins,
  ChevronDown,
  HelpCircle
} from 'lucide-react';

export default function BecomeAffiliatePage() {
  const { currentUser, switchUser } = useApp();
  const navigate = useNavigate();

  // Interactive Commission Calculator State
  const [directMonthlySales, setDirectMonthlySales] = useState(15);
  const [avgOrderValue, setAvgOrderValue] = useState(12000);
  const [teamSize, setTeamSize] = useState(10);

  // Math simulation
  const level1Volume = directMonthlySales * avgOrderValue;
  const level1Earning = level1Volume * 0.10; // 10%

  const level2Volume = teamSize * (directMonthlySales * 0.5) * avgOrderValue;
  const level2Earning = level2Volume * 0.05; // 5%

  const totalProjectedMonthly = level1Earning + level2Earning;

  const handleJoin = () => {
    if (currentUser?.role === 'affiliate') {
      navigate('/affiliate/dashboard');
    } else {
      navigate('/register?role=affiliate');
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-16 sm:py-24 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Multi-Tier Referral Partner Program
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display max-w-3xl mx-auto">
            Shop. Share. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
              Build Generational Commissions.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Join Pakistan's fastest-growing multi-level luxury commerce network. Earn 10% direct commissions plus cascading residual returns down to 5 referral depths.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={handleJoin}
              className="px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-xl hover:shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Join Program Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => { switchUser('usr-affiliate-01'); navigate('/affiliate/dashboard'); }}
              className="px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 transition-all flex items-center gap-2"
            >
              <span>Launch Demo Affiliate Dashboard</span>
              <Share2 className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        </div>
      </section>

      {/* 5-Level Commission Structure Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Transparent Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Official Multi-Tier Commission Rates
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Every product order completed by any member of your 5-tier organizational tree triggers automatic instant commission distribution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { level: 'Level 1', rate: '10%', title: 'Direct Invites', desc: 'Direct shoppers who registered using your referral code or link.' },
            { level: 'Level 2', rate: '5%', title: '2nd Tier Network', desc: 'Downline invited by your direct referrals.' },
            { level: 'Level 3', rate: '3%', title: '3rd Tier Network', desc: 'Secondary network orders across Pakistan.' },
            { level: 'Level 4', rate: '2%', title: '4th Tier Network', desc: 'Extended branch order fulfillment.' },
            { level: 'Level 5', rate: '1%', title: '5th Tier Network', desc: 'Deep ecosystem residual network commissions.' }
          ].map((tier, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors"
            >
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  {tier.level}
                </span>
                <div className="text-3xl font-black text-amber-500 font-display">
                  {tier.rate}
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                  {tier.title}
                </h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {tier.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Income Calculator */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl space-y-8">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Interactive Commission Estimator</h3>
              <span className="text-xs text-slate-400">Estimate your potential weekly and monthly payouts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-bold">Direct Monthly Sales:</span>
                <span className="font-extrabold text-amber-400">{directMonthlySales} orders</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={directMonthlySales}
                onChange={(e) => setDirectMonthlySales(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-bold">Average Order Value:</span>
                <span className="font-extrabold text-amber-400">{formatPKR(avgOrderValue)}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="30000"
                step="1000"
                value={avgOrderValue}
                onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-bold">Level 2 Team Members:</span>
                <span className="font-extrabold text-amber-400">{teamSize} affiliates</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Results Display */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Level 1 Yield (10%)</span>
              <span className="text-lg font-bold text-white mt-1 block">{formatPKR(level1Earning)}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Level 2 Yield (5%)</span>
              <span className="text-lg font-bold text-white mt-1 block">{formatPKR(level2Earning)}</span>
            </div>
            <div className="bg-amber-500/10 rounded-xl p-2 border border-amber-500/20">
              <span className="text-[10px] uppercase font-bold text-amber-400 block">Estimated Monthly Payout</span>
              <span className="text-xl font-extrabold text-amber-400 mt-1 block">{formatPKR(totalProjectedMonthly)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Program FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center mb-6">
          Frequently Asked Questions
        </h3>

        {[
          { q: 'When and how are commissions disbursed?', a: 'Commissions are credited in real-time upon order verification. You can request payouts anytime to your JazzCash, Easypaisa, or Pakistani Bank Account with a 5% standard processing fee.' },
          { q: 'Is there any joining or membership fee?', a: 'No, joining the NEXUS Affiliate Program is 100% free with zero upfront or recurring fees.' },
          { q: 'How does the 5-level system track my team?', a: 'When someone registers via your link, they are automatically locked into Level 1. Anyone they invite becomes your Level 2, cascading down to Level 5.' }
        ].map((faq, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{faq.q}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
