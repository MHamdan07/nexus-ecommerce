import React from 'react';

export default function Badge({ variant = 'default', children, className = '', dot = true, pulse = false }) {
  const styles = {
    default: 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700/80',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25',
    warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25',
    danger: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25',
    info: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25',
    primary: 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 border-zinc-900 dark:border-zinc-100',
    purple: 'bg-medusa-500/10 text-medusa-700 dark:text-medusa-400 border-medusa-500/25',
    medusa: 'bg-medusa-500/10 text-medusa-700 dark:text-medusa-400 border-medusa-500/25 font-semibold',
    gold: 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30 font-semibold'
  };

  // Map common status strings
  let appliedVariant = variant;
  const lower = String(children || '').toLowerCase();
  if (lower === 'approved' || lower === 'delivered' || lower === 'completed' || lower === 'active' || lower === 'verified') appliedVariant = 'success';
  if (lower === 'pending' || lower === 'pending verification' || lower === 'processing' || lower === 'in review') appliedVariant = 'warning';
  if (lower === 'shipped' || lower === 'in transit') appliedVariant = 'info';
  if (lower === 'rejected' || lower === 'cancelled' || lower === 'suspended' || lower === 'failed') appliedVariant = 'danger';
  if (lower === 'admin' || lower === 'super admin' || lower === 'vip') appliedVariant = 'medusa';
  if (lower === 'partner' || lower === 'investor') appliedVariant = 'gold';

  const dotColors = {
    default: 'bg-zinc-400',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    info: 'bg-sky-500',
    primary: 'bg-zinc-400 dark:bg-zinc-600',
    purple: 'bg-medusa-500',
    medusa: 'bg-medusa-500',
    gold: 'bg-amber-400'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-tight border ${styles[appliedVariant] || styles.default} ${className}`}>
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
