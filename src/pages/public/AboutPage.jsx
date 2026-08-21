import React from 'react';
import { ShieldCheck, Award, Users, HeartHandshake, Sparkles, Building, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Craftsmanship & Community
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
          Building Pakistan's Leading Shared Commerce Ecosystem
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          NEXUS was founded on a singular conviction: luxury lifestyle goods and high-potency organic wellness should be accessible, certified, and economically empowering for the communities that shop and share them.
        </p>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
            Direct-from-Source Quality Guarantee
          </h2>
          <p>
            From the high-altitude mountain valleys of Skardu and Hunza where our 100% pure Gold Shilajit is sustainably hand-harvested at 18,000+ feet, to artisan silk looms in Lahore and medical-grade horology assembly in Karachi, NEXUS controls its supply chain end-to-end.
          </p>
          <p>
            Every product undergoes double-blind lab verification to ensure 0% heavy metals, maximum bioavailable active compounds, and flawless luxury finishes.
          </p>
          <div className="pt-2 grid grid-cols-2 gap-3 font-semibold text-slate-800 dark:text-slate-200">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> Skardu Certified Labs
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> SECP Registered
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> 2-Year Watch Warranties
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> Zero Middlemen Markups
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-900">
          <img
            src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop"
            alt="Artisans and Extraction"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: ShieldCheck, title: 'Total Integrity', desc: 'Zero compromised ingredients, transparent batch test reports, and clear commission ledgers.' },
          { icon: HeartHandshake, title: 'Shared Prosperity', desc: '5-level cascading commissions ensure our community thrives alongside company growth.' },
          { icon: Award, title: 'Luxury Standard', desc: 'Uncompromising attention to packaging, material drapes, automatic calibres, and fast GaN tech.' }
        ].map((v, i) => {
          const Icon = v.icon;
          return (
            <div key={i} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{v.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
