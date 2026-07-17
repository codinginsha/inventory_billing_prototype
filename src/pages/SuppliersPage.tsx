import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Truck, ChevronRight } from 'lucide-react';
import { suppliers } from '../data/mockData';

export function SuppliersPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">Supplier network</p>
            <h2 className="text-2xl font-semibold text-slate-900">Trusted partners for dependable supply</h2>
          </div>
          <button className="rounded-2xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white">Add supplier</button>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {suppliers.map((supplier) => (
            <div key={supplier.id} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{supplier.name}</p>
                  <p className="text-sm text-slate-500">{supplier.purchases} purchases</p>
                </div>
                <div className="rounded-2xl bg-white p-2 text-sky-700 shadow-sm">
                  <Truck className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" />{supplier.phone}</div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4" />{supplier.email}</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" />{supplier.address}</div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700">
                <span>GST: {supplier.gst}</span>
                <button className="flex items-center gap-1 text-sky-700">Purchase History <ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
