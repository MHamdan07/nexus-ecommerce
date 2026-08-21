import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import {
  Building2,
  TrendingUp,
  ShieldCheck,
  FileText,
  PieChart,
  Lock,
  ArrowRight,
  Landmark,
  Scale,
  CheckCircle2
} from 'lucide-react';

export default function BecomePartnerPage() {
  const { switchUser } = useApp();
  const navigate = useNavigate();

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-16 sm:py-24 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4" /> Institutional Growth Program
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display max-w-3xl mx-auto">
            Commercial Partnership & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
              Inventory Growth Pools.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Participate in NEXUS's verified e-commerce supply chains. We deploy institutional capital directly into fast-moving inventory lots and logistics infrastructure with weekly audited profit distributions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => { switchUser('usr-partner-01'); navigate('/partner/dashboard'); }}
              className="px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-xl hover:shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Explore Partner Dashboard (Dr. Tariq Demo)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Program Tiers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Participation Tiers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Capital Allocation Framework
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Transparent allocations tied directly to physical goods and real trading turnover.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tier: 'Tier 1: Inventory Pool',
              capital: 'Rs. 200,000',
              lockIn: '6 Months',
              avgYield: '1.5% - 2.0% Weekly (Audited)',
              purpose: 'Fast-moving tech accessories and seasonal pret apparel batches.',
              features: ['Weekly profit settlements', 'Direct bank disbursement', 'Quarterly capital audit reports']
            },
            {
              tier: 'Tier 2: Platinum Supply Chain',
              capital: 'Rs. 500,000',
              lockIn: '12 Months',
              avgYield: '1.8% - 2.4% Weekly (Audited)',
              purpose: 'Direct Skardu organic extraction labs and luxury watch bulk movements.',
              features: ['Priority profit withdrawals', 'Dedicated relationship manager', 'Bi-weekly audited volume summaries']
            },
            {
              tier: 'Tier 3: Strategic Infrastructure',
              capital: 'Rs. 1,500,000+',
              lockIn: '18 Months',
              avgYield: 'Custom Institutional Share',
              purpose: 'Centralized warehousing, fulfillment hubs, and regional courier sorting.',
              features: ['Equity option framework', 'SECP verified legal debenture', 'Quarterly board investor calls']
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-6 hover:border-emerald-500/40 transition-colors"
            >
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  {item.tier}
                </span>
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                  {item.capital}
                </div>
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                  {item.avgYield}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.purpose}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  {item.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 block font-medium">Minimum Lock-in: {item.lockIn}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mandatory Risk Disclosure & Governance */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
            <Scale className="w-5 h-5 text-amber-500" />
            <span>Risk Disclosure & Transparent Methodology Policy</span>
          </div>
          <p>
            NEXUS operates in strict compliance with mercantile trading principles. Returns generated represent variable commercial profits realized from the successful sale and delivery of genuine physical consumer goods. We do not offer fixed or guaranteed interest (Riba-free Mudarabah model). Commercial risk is managed through conservative inventory turn-rates and verified supplier contracts.
          </p>
          <p>
            All investor allocations are backed by formal written contractual agreements executed under the laws of the Islamic Republic of Pakistan.
          </p>
        </div>
      </section>
    </div>
  );
}
