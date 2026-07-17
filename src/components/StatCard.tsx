import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtext: string;
  accent: string;
  icon: React.ReactNode;
}

export function StatCard({ title, value, subtext, accent, icon }: StatCardProps) {
  return (
    <motion.div whileHover={{ y: -3, scale: 1.01 }} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
        </div>
        <div className={`rounded-2xl p-2 ${accent}`}>
          {icon}
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1 text-sm text-slate-500">
        <ArrowUpRight className="h-4 w-4 text-emerald-500" />
        {subtext}
      </p>
    </motion.div>
  );
}
