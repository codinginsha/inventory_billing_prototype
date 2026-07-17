import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sky-100 p-2 text-sky-700"><ShieldCheck className="h-5 w-5" /></div>
          <div>
            <p className="text-sm text-slate-500">Settings</p>
            <h2 className="text-2xl font-semibold text-slate-900">Control preferences and workflow defaults</h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <p className="font-semibold text-slate-900">Display preferences</p>
            <p className="mt-2 text-sm text-slate-600">Light theme, compact density, and large touch targets enabled.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <p className="font-semibold text-slate-900">Automation rules</p>
            <p className="mt-2 text-sm text-slate-600">Reorder reminders, expiry alerts, and barcode printing are active.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
