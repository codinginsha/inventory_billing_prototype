import { motion } from 'framer-motion';
import { LifeBuoy, BookOpen, MessageCircleMore } from 'lucide-react';

export function HelpPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sky-100 p-2 text-sky-700"><LifeBuoy className="h-5 w-5" /></div>
          <div>
            <p className="text-sm text-slate-500">Help center</p>
            <h2 className="text-2xl font-semibold text-slate-900">Guided support for every workflow</h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-slate-900"><BookOpen className="h-4 w-4" />Quick guides</div>
            <p className="mt-2 text-sm text-slate-600">Learn how to create bills, add purchases, and manage inventory from the main navigation.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-slate-900"><MessageCircleMore className="h-4 w-4" />Support desk</div>
            <p className="mt-2 text-sm text-slate-600">Reach out for configuration guidance, onboarding sessions, or custom workflow requests.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
