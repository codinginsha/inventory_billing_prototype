import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { useState } from 'react';

export function PurchasePage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-sm text-slate-500">Purchase entry</p>
          <h2 className="text-2xl font-semibold text-slate-900">Capture new stock with confidence</h2>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-600">Supplier</label>
            <select className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none">
              <option>Apex Pharma</option>
              <option>Wellmed Labs</option>
              <option>Medico Supply</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Invoice Number</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="INV-4821" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Medicine</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="Metformin 500" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Batch</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="D444" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Expiry</label>
            <input type="date" className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="2026-07-31" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">MRP</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="22" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Purchase Price</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="14" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Selling Price</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="19" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Quantity</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="10" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">GST</label>
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none" defaultValue="12" />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button onClick={() => setSaved(true)} className="rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white flex items-center gap-2"><Save className="h-4 w-4" />Save Purchase</button>
          {saved && <span className="rounded-full bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">Purchase successfully added</span>}
        </div>
      </motion.div>
    </div>
  );
}
