import React from 'react';
import { useApp } from '../../store/AppContext';
import { formatDate, formatDateTime } from '../../utils/formatters';
import { Bell, CheckCheck, Package, Coins, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CustomerNotificationsPage() {
  const { notifications, markNotificationAsRead, currentUser } = useApp();

  const userNotifs = notifications.filter(n => n.targetRole === 'customer' || n.targetUserId === currentUser?.id);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Notification Inbox</h2>
          <p className="text-xs text-slate-400">Order tracking updates, payment verification receipts and announcements</p>
        </div>
      </div>

      {userNotifs.length === 0 ? (
        <div className="py-12 text-center text-xs text-slate-400">
          No notifications found in your inbox.
        </div>
      ) : (
        <div className="space-y-3">
          {userNotifs.map(notif => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer ${
                notif.read
                  ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 opacity-80'
                  : 'bg-amber-500/5 border-amber-500/30'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{notif.title}</h4>
                  <span className="text-[10px] text-slate-400">{formatDateTime(notif.timestamp)}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{notif.message}</p>
                {notif.link && (
                  <Link to={notif.link} className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-500 hover:underline mt-2">
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
