import { motion } from 'framer-motion';
import { Bell, BriefcaseMedical, ChevronRight, HelpCircle, LayoutGrid, LogOut, Package, Receipt, Search, Settings, ShieldCheck, ShoppingCart, Truck, Users, BarChart3, ClipboardList, Pill, FileUp, Tag, MessageSquareText } from 'lucide-react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { notifications } from '../data/mockData';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid },
  { to: '/sales', label: 'Sales', icon: ShoppingCart },
  { to: '/billing', label: 'Billing', icon: Receipt },
  { to: '/medicines', label: 'Medicines', icon: Pill },
  { to: '/inventory', label: 'Inventory', icon: Package },
  { to: '/purchase', label: 'Purchase Entry', icon: ClipboardList },
  { to: '/upload', label: 'Invoice Upload', icon: FileUp },
  { to: '/barcodes', label: 'Barcode Labels', icon: Tag },
  { to: '/suppliers', label: 'Suppliers', icon: Truck },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help', icon: HelpCircle },
];

interface LayoutProps {
  children?: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [showFeedback, setShowFeedback] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState(notifications);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setSearch('');
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-200 bg-white/90 p-5 lg:w-72 lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <div className="rounded-2xl bg-sky-100 p-2 text-sky-700">
              <BriefcaseMedical className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">New Nahid</p>
              <p className="text-xs text-slate-500">Inventory + Billing Suite</p>
            </div>
          </div>

          <nav className="mt-6 space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium transition ${isActive ? 'bg-sky-50 text-sky-700 shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
                <ChevronRight className="h-4 w-4 opacity-70" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              Demo Mode Active
            </div>
            <p className="mt-2 text-xs text-emerald-700/80">All data shown here is simulated for client review and feedback.</p>
          </div>

          <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </aside>

        <main className="flex-1 p-4 lg:p-6">
          <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search medicines, suppliers, bills, inventory" className="w-full bg-transparent text-sm outline-none" aria-label="Global search" />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                  {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
                <button className="relative rounded-2xl border border-slate-200 bg-slate-50 p-2 text-slate-600">
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-amber-500" />
                </button>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 font-semibold text-sky-700">AK</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Asha K.</p>
                    <p className="text-xs text-slate-500">Store Manager</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.header>

          <div className="mt-4">
            {/* Persistent top alert banner: stays until user resolves or visits notifications */}
            {alerts.length > 0 && (
              <div className="mb-4 flex items-center justify-between rounded-2xl border border-amber-100 bg-amber-50 p-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-amber-100 p-2 text-amber-700">
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-800">{alerts[0].title}</p>
                    <p className="text-xs text-amber-700/90">{alerts[0].detail}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setModalOpen(true); }} className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">View</button>
                  <button onClick={() => { setAlerts((s) => s.slice(1)); }} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">Dismiss</button>
                </div>
              </div>
            )}

            {children ?? <Outlet context={{ search }} />}
          </div>
        </main>
      </div>

      <button onClick={() => setShowFeedback(true)} className="fixed bottom-5 right-5 flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105">
        <MessageSquareText className="h-4 w-4" />
        Feedback
      </button>

      {showFeedback && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-md rounded-[24px] border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">Share feedback</p>
                <p className="mt-1 text-sm text-slate-500">Your notes will help shape the final workflow.</p>
              </div>
              <button onClick={() => setShowFeedback(false)} className="rounded-full bg-slate-100 px-2.5 py-1 text-sm text-slate-500">×</button>
            </div>
            <textarea rows={5} className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none" placeholder="Add a note about the billing flow, inventory view, or reporting experience..." />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setShowFeedback(false)} className="rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">Cancel</button>
              <button onClick={() => setShowFeedback(false)} className="rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white">Submit</button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {modalOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-lg rounded-[24px] border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">Notifications</p>
                <p className="mt-1 text-sm text-slate-500">Resolve alerts or open the full notifications center.</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="rounded-full bg-slate-100 px-2.5 py-1 text-sm text-slate-500">×</button>
            </div>
            <div className="mt-4 space-y-3">
              {alerts.map((n) => (
                <div key={n.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className={`mt-1 h-2.5 w-2.5 rounded-full ${n.tone === 'success' ? 'bg-emerald-500' : n.tone === 'warning' ? 'bg-amber-500' : 'bg-rose-500'}`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-slate-900">{n.title}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-400">{n.time}</div>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{n.detail}</p>
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => { navigate('/notifications'); setModalOpen(false); }} className="rounded-2xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-medium text-sky-700">Open center</button>
                      <button onClick={() => setAlerts((s) => s.filter((x) => x.id !== n.id))} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">Mark resolved</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
