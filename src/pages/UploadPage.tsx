import { motion } from 'framer-motion';
import { UploadCloud, Sparkles, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { medicines } from '../data/mockData';

export function UploadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  useEffect(() => {
    if (!uploaded) return;
    const timer = setTimeout(() => setUploaded(false), 2500);
    return () => clearTimeout(timer);
  }, [uploaded]);

  const handleUpload = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // simulate extracted items from invoice
      setExtracted(medicines.slice(0, 3).map((m) => ({ id: m.id, name: m.name, quantity: 5 })));
      setUploaded(true);
    }, 2200);
  };

  const [extracted, setExtracted] = useState<{ id: number; name: string; quantity: number }[] | null>(null);

  const confirmExtraction = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setUploaded(true);
      setExtracted(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-sm text-slate-500">Invoice automation</p>
          <h2 className="text-2xl font-semibold text-slate-900">Upload invoices and extract medicines in seconds</h2>
        </div>

        <div className="mt-6 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-700">
            <UploadCloud className="h-6 w-6" />
          </div>
          <p className="mt-4 text-lg font-semibold text-slate-900">Drag and drop invoice</p>
          <p className="mt-2 text-sm text-slate-500">Supports PDF, image, and scanned invoice formats.</p>
          <button onClick={handleUpload} className="mt-5 rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white">Upload invoice</button>
        </div>

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 rounded-[24px] border border-slate-200 bg-white p-4 text-sm text-slate-600">
            <div className="flex items-center gap-2 font-semibold text-slate-900"><Sparkles className="h-4 w-4 text-sky-700" />Reading invoice...</div>
            <p className="mt-2">Extracting supplier, medicines, quantities, and batch details from the uploaded document.</p>
          </motion.div>
        )}

        {uploaded && extracted && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-[24px] border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Extracted medicines</p>
            <p className="mt-1 text-sm text-slate-500">Review and edit quantities before confirming inventory update.</p>
            <div className="mt-3 space-y-2">
              {extracted.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl border border-slate-100 p-2">
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">Auto-detected from invoice</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input value={item.quantity} onChange={(e) => setExtracted((cur) => cur?.map((c) => c.id === item.id ? { ...c, quantity: Number(e.target.value) } : c) ?? null)} className="w-20 rounded-2xl border border-slate-200 px-3 py-1 text-sm outline-none" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => { setUploaded(false); setExtracted(null); }} className="rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">Cancel</button>
              <button onClick={confirmExtraction} className="rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white">Confirm and update inventory</button>
            </div>
          </motion.div>
        )}

        {uploaded && !extracted && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-[24px] border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-emerald-700"><CheckCircle2 className="h-5 w-5" />Inventory updated</div>
            <p className="mt-2 text-sm text-emerald-700">Medicines extracted and barcodes generated successfully.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
