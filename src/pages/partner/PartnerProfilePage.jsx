import React from 'react';
import { useApp } from '../../store/AppContext';
import { Building2, ShieldCheck, FileText, CheckCircle2, Landmark } from 'lucide-react';

export default function PartnerProfilePage() {
  const { currentUser } = useApp();

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Partner Governance & Legal Documentation</h2>
        <p className="text-xs text-slate-400">SECP-verified institutional investor profile and contract terms</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3">
          <span className="font-bold uppercase text-[10px] text-emerald-400">Institutional Identity</span>
          <div className="space-y-1 text-slate-300">
            <p><strong>Entity / Investor Name:</strong> {currentUser?.name || 'Dr. Tariq Mahmood'}</p>
            <p><strong>Designation:</strong> Tier-1 Supply Chain Pool Partner</p>
            <p><strong>National Tax Number (NTN):</strong> 7882910-4</p>
            <p><strong>Contract Registry:</strong> SECP-ISB-2024-991</p>
            <p><strong>Jurisdiction:</strong> Islamabad Capital Territory, Pakistan</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3">
          <span className="font-bold uppercase text-[10px] text-emerald-400">Disbursement Channel</span>
          <div className="space-y-1 text-slate-300">
            <p><strong>Bank Name:</strong> Standard Chartered Bank (Pakistan) Ltd</p>
            <p><strong>Account Title:</strong> DR TARIQ MAHMOOD</p>
            <p><strong>IBAN:</strong> PK19SCBL0000019928100120</p>
            <p><strong>Status:</strong> <span className="text-emerald-400 font-bold">Active & Verified for IBFT</span></p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-emerald-950/30 border border-emerald-900/50 space-y-2 text-xs text-slate-300">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <ShieldCheck className="w-5 h-5" />
          <span>Legally Binding Mudarabah Agreement Active</span>
        </div>
        <p>
          Your capital deployment is protected by registered mercantile inventory collateral held in insured bonded warehouses in Lahore and Karachi.
        </p>
      </div>
    </div>
  );
}
