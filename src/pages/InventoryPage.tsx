import { motion } from 'framer-motion';
import { Search, Package2, AlertTriangle, Boxes, Coins } from 'lucide-react';
import { medicines } from '../data/mockData';

export function InventoryPage() {
  const inStock = medicines.filter((item) => item.status === 'in-stock').length;
  const lowStock = medicines.filter((item) => item.status === 'low-stock').length;
  const outStock = medicines.filter((item) => item.status === 'out-stock').length;
  const value = medicines.reduce((sum, item) => sum + item.quantity * item.sellingPrice, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">Inventory overview</p>
            <h2 className="text-2xl font-semibold text-slate-900">Balanced stock, clear health signals</h2>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input placeholder="Search inventory" className="bg-transparent text-sm outline-none" />
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {[
            { label: 'Total Medicines', value: medicines.length, icon: Boxes },
            { label: 'Available Stock', value: inStock, icon: Package2 },
            { label: 'Low Stock', value: lowStock, icon: AlertTriangle },
            { label: 'Out of Stock', value: outStock, icon: AlertTriangle },
            { label: 'Inventory Value', value: `₹ ${value}`, icon: Coins },
          ].map((item) => (
            <div key={item.label} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.label}</p>
                <item.icon className="h-4 w-4 text-slate-400" />
              </div>
              <p className="mt-3 text-2xl font-semibold text-slate-900">{item.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="text-sm font-medium text-slate-600">Expiry filter</label>
            <select className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none">
              <option>All</option>
              <option>This month</option>
              <option>Next 30 days</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Supplier filter</label>
            <select className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none">
              <option>All suppliers</option>
              <option>Apex Pharma</option>
              <option>Wellmed Labs</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Category filter</label>
            <select className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none">
              <option>All categories</option>
              <option>Analgesic</option>
              <option>Antibiotic</option>
            </select>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
