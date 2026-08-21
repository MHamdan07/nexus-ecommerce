import React from 'react';
import { useApp } from '../../store/AppContext';
import { formatDate, formatDateTime } from '../../utils/formatters';
import Badge from '../../components/common/Badge';
import { ShieldAlert, Terminal } from 'lucide-react';

export default function AdminAuditLogsPage() {
  const { auditLogs } = useApp();

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" /> Administrative Audit Trail
          </h2>
          <p className="text-xs text-slate-400">Tamper-evident logs of administrative actions, payouts and approvals</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Log ID</th>
              <th className="pb-3 font-bold">Timestamp</th>
              <th className="pb-3 font-bold">Admin Operator</th>
              <th className="pb-3 font-bold">Module</th>
              <th className="pb-3 font-bold">Action Executed</th>
              <th className="pb-3 font-bold">Target</th>
              <th className="pb-3 font-bold">Details</th>
              <th className="pb-3 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {auditLogs.map(log => (
              <tr key={log.id} className="hover:bg-slate-900/60 font-mono text-[11px]">
                <td className="py-3 font-bold text-slate-400">{log.id}</td>
                <td className="py-3 text-slate-400">{formatDateTime(log.timestamp)}</td>
                <td className="py-3 font-sans font-bold text-white">{log.adminName}</td>
                <td className="py-3 text-amber-400 font-sans font-semibold">{log.module}</td>
                <td className="py-3 font-sans font-bold text-slate-200">{log.action}</td>
                <td className="py-3 text-slate-300">{log.target}</td>
                <td className="py-3 font-sans text-slate-400 max-w-xs truncate">{log.details}</td>
                <td className="py-3 text-right">
                  <Badge>{log.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
