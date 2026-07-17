import { motion } from 'framer-motion';
import { Download, Printer, ScanLine } from 'lucide-react';
import { medicines } from '../data/mockData';
import { useState } from 'react';

export function BarcodesPage() {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generateAll = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">Barcode labels</p>
            <h2 className="text-2xl font-semibold text-slate-900">Generate print-ready labels for shelving and dispatch</h2>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={generateAll} className="rounded-2xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white">Generate All</button>
            <div className="text-sm text-slate-500">{generating ? 'Generating labels...' : generated ? 'Barcodes ready' : 'Generate print-ready labels and PDFs'}</div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {medicines.slice(0, 3).map((medicine) => (
            <div key={medicine.id} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className="rounded-[20px] border border-dashed border-slate-300 bg-white p-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                  <ScanLine className="h-5 w-5" />
                </div>
                <p className="mt-3 font-semibold text-slate-900">{medicine.name}</p>
                <p className="text-sm text-slate-500">Batch {medicine.batch}</p>
                <p className="mt-3 text-lg font-semibold text-slate-900">{medicine.barcode}</p>
                <p className="text-sm text-slate-500">MRP ₹ {medicine.mrp}</p>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600"><Printer className="mr-2 inline h-4 w-4" />Print</button>
                <button className={`flex-1 ${generated ? 'rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white' : 'rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600'}`}><Download className="mr-2 inline h-4 w-4" />PDF</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[20px] border border-slate-200 bg-slate-50 p-4">
          <p className="font-semibold text-slate-900">How barcode & invoice generation works</p>
          <ol className="mt-2 space-y-2 text-sm text-slate-600">
            <li>1) Upload invoices on the <strong>Invoice Upload</strong> page — the system will extract medicines automatically.</li>
            <li>2) Review extracted medicines and confirm to update inventory (you can edit quantities or cancel).</li>
            <li>3) Once inventory is updated, generate barcode labels from this page. Click <strong>Generate All</strong> to prepare PDF labels for print.</li>
          </ol>
        </div>
      </motion.div>
    </div>
  );
}
