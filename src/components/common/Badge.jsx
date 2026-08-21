import React from 'react';

export default function Badge({ variant = 'default', children, className = '', dot = true, pulse = false }) {
  const styles = {
    default: 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-slate-700/80',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
    danger: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30',
    info: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/30',
    primary: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/30',
    purple: 'bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/30',
    gold: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40 font-semibold shadow-sm shadow-amber-500/5'
  };

  // Map common status strings
  let appliedVariant = variant;
  const lower = String(children || '').toLowerCase();
  if (lower === 'approved' || lower === 'delivered' || lower === 'completed' || lower === 'active' || lower === 'verified') appliedVariant = 'success';
  if (lower === 'pending' || lower === 'pending verification' || lower === 'processing' || lower === 'in review') appliedVariant = 'warning';
  if (lower === 'shipped' || lower === 'in transit') appliedVariant = 'info';
  if (lower === 'rejected' || lower === 'cancelled' || lower === 'suspended' || lower === 'failed') appliedVariant = 'danger';
  if (lower === 'admin' || lower === 'super admin' || lower === 'vip') appliedVariant = 'purple';
  if (lower === 'partner' || lower === 'investor') appliedVariant = 'gold';

  const dotColors = {
    default: 'bg-slate-400',
    success: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]',
    warning: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]',
    danger: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]',
    info: 'bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]',
    primary: 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]',
    purple: 'bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.5)]',
    gold: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border backdrop-blur-sm ${styles[appliedVariant] || styles.default} ${className}`}>
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          {pulse && <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColors[appliedVariant] || dotColors.default}`} />}
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${dotColors[appliedVariant] || dotColors.default}`} />
        </span>
      )}
      {children}
    </span>
  );
}
