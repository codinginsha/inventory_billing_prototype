import { motion } from 'framer-motion';
import { Download, TrendingUp, BarChart3 } from 'lucide-react';

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">Business reporting</p>
            <h2 className="text-2xl font-semibold text-slate-900">Interactive reports for planning and review</h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">PDF</button>
            <button className="rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">Excel</button>
            <button className="rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white flex items-center gap-2"><Download className="h-4 w-4" />Export</button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-700"><TrendingUp className="h-4 w-4" />Daily Sales</div>
            <div className="mt-4 flex h-36 items-end gap-3">
              {[48, 60, 52, 74, 66, 83, 92].map((value) => <div key={value} className="flex-1 rounded-t-2xl bg-gradient-to-t from-sky-600 to-emerald-400" style={{ height: `${value}%` }} />)}
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-700"><BarChart3 className="h-4 w-4" />Monthly Sales</div>
            <div className="mt-4 flex h-36 items-end gap-3">
              {[40, 55, 63, 74, 81, 90, 96].map((value) => <div key={value} className="flex-1 rounded-t-2xl bg-gradient-to-t from-violet-600 to-sky-400" style={{ height: `${value}%` }} />)}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Top selling medicines</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">Dolo 650, Crocin, Vitamin D3</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Least selling</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">Gluco Boost, Zinc Plus</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Profit</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">₹ 38,420 this month</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
