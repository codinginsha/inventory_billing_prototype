import { motion } from 'framer-motion';
import { ArrowRight, BadgeDollarSign, BellRing, Boxes, CalendarClock, CircleDollarSign, FileUp, PackageCheck, PlusCircle, ScanLine, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { activities, bills, medicines, revenueSeries } from '../data/mockData';
import { StatCard } from '../components/StatCard';

const quickActions = [
  { label: 'Upload Invoice', to: '/upload', icon: FileUp, tone: 'bg-sky-50 text-sky-700' },
  { label: 'Create Bill', to: '/billing', icon: PlusCircle, tone: 'bg-emerald-50 text-emerald-700' },
  { label: 'Add Medicine', to: '/purchase', icon: PackageCheck, tone: 'bg-amber-50 text-amber-700' },
  { label: 'Print Barcode', to: '/barcodes', icon: ScanLine, tone: 'bg-slate-100 text-slate-700' },
  { label: 'Generate Report', to: '/reports', icon: TrendingUp, tone: 'bg-violet-50 text-violet-700' },
];

export function DashboardPage() {
  const lowStock = medicines.filter((item) => item.status === 'low-stock').length;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1 text-sm font-semibold text-sky-700">
              <Sparkles className="h-4 w-4" />
              Daily pharmacy command center
            </div>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900">Welcome back, Asha.</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">Track sales, stock health, invoices, and customer activity from a single premium workflow.</p>
          </div>
          <div className="rounded-[24px] border border-emerald-100 bg-white/80 p-4 text-sm text-slate-600">
            <div className="flex items-center gap-2 font-semibold text-emerald-700">
              <CircleDollarSign className="h-4 w-4" />
              Monthly revenue target: 82% reached
            </div>
            <div className="mt-2 h-2.5 w-52 rounded-full bg-slate-100">
              <div className="h-2.5 w-[82%] rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Today's Sales" value="142" subtext="+12% vs yesterday" accent="bg-sky-50 text-sky-700" icon={<BadgeDollarSign className="h-5 w-5" />} />
        <StatCard title="Today's Revenue" value="₹ 1,28,400" subtext="Peak at 2:30 PM" accent="bg-emerald-50 text-emerald-700" icon={<CircleDollarSign className="h-5 w-5" />} />
        <StatCard title="Total Medicines" value={`${medicines.length}`} subtext="Across 6 active categories" accent="bg-violet-50 text-violet-700" icon={<Boxes className="h-5 w-5" />} />
        <StatCard title="Low Stock" value={`${lowStock}`} subtext="Reorder soon" accent="bg-amber-50 text-amber-700" icon={<BellRing className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Sales trend</p>
              <p className="text-xl font-semibold text-slate-900">Revenue performance</p>
            </div>
            <button className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">View Report</button>
          </div>
          <div className="mt-6 flex h-56 items-end gap-3">
            {revenueSeries.map((value, index) => (
              <div key={value} className="flex-1">
                <div className="rounded-t-2xl bg-gradient-to-t from-sky-600 to-emerald-400" style={{ height: `${value / 800}px` }} />
                <div className="mt-2 text-center text-xs text-slate-500">W{index + 1}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Inventory distribution</p>
              <p className="text-xl font-semibold text-slate-900">Stock health</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Healthy</span>
          </div>
          <div className="mt-6 space-y-4">
            {[
              { label: 'In stock', value: 78, color: 'bg-emerald-500' },
              { label: 'Low stock', value: 12, color: 'bg-amber-500' },
              { label: 'Out of stock', value: 7, color: 'bg-rose-500' },
              { label: 'Expiring soon', value: 3, color: 'bg-sky-500' },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-sm text-slate-600">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Recent bills</p>
              <p className="text-xl font-semibold text-slate-900">Today's transactions</p>
            </div>
            <Link to="/billing" className="text-sm font-semibold text-sky-700">Open billing</Link>
          </div>
          <div className="mt-4 space-y-3">
            {bills.slice(0, 3).map((bill) => (
              <div key={bill.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <div>
                  <p className="font-semibold text-slate-900">#{bill.id}</p>
                  <p className="text-sm text-slate-500">{bill.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">₹ {bill.total}</p>
                  <p className="text-sm text-slate-500">{bill.paymentMethod}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Recent activities</p>
              <p className="text-xl font-semibold text-slate-900">Operational timeline</p>
            </div>
            <button className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">View All</button>
          </div>
          <div className="mt-4 space-y-3">
            {activities.map((activity) => (
              <div key={activity.id} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className={`mt-1 h-2.5 w-2.5 rounded-full ${activity.tone === 'success' ? 'bg-emerald-500' : activity.tone === 'warning' ? 'bg-amber-500' : 'bg-sky-500'}`} />
                <div>
                  <p className="font-semibold text-slate-900">{activity.title}</p>
                  <p className="text-sm text-slate-500">{activity.detail}</p>
                  <p className="mt-1 text-xs text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Quick actions</p>
            <p className="text-xl font-semibold text-slate-900">Reduce clicks for daily operations</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarClock className="h-4 w-4" />
            Updated 2 mins ago
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {quickActions.map((action) => (
            <Link key={action.label} to={action.to} className={`flex items-center justify-between rounded-2xl border border-slate-200 px-3 py-3 transition hover:shadow-sm ${action.tone}`}>
              <span className="flex items-center gap-2 font-medium">
                <action.icon className="h-4 w-4" />
                {action.label}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
