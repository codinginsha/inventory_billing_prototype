import { motion } from 'framer-motion';
import { BellRing, AlertTriangle, CheckCircle2, Clock3 } from 'lucide-react';
import { notifications } from '../data/mockData';

export function NotificationsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sky-100 p-2 text-sky-700"><BellRing className="h-5 w-5" /></div>
          <div>
            <p className="text-sm text-slate-500">Notifications</p>
            <h2 className="text-2xl font-semibold text-slate-900">Operational alerts and confirmations</h2>
          </div>
        </div>
        <div className="mt-5 space-y-3">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start gap-3 rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className={`mt-1 rounded-full p-2 ${notification.tone === 'success' ? 'bg-emerald-100 text-emerald-700' : notification.tone === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                {notification.tone === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{notification.title}</p>
                  <div className="flex items-center gap-1 text-xs text-slate-400"><Clock3 className="h-3 w-3" />{notification.time}</div>
                </div>
                <p className="mt-1 text-sm text-slate-600">{notification.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
