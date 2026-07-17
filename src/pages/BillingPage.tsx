import { motion } from 'framer-motion';
import { Minus, Plus, ScanLine, CreditCard, Wallet, Smartphone } from 'lucide-react';
import { useMemo, useState } from 'react';
import { medicines } from '../data/mockData';

interface BillLineItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
  discount: number;
  gst: number;
}

export function BillingPage() {
  const [scanner, setScanner] = useState('');
  const [items, setItems] = useState<BillLineItem[]>([
    { id: 1, name: 'Dolo 650', quantity: 2, price: 24, discount: 5, gst: 12 },
    { id: 2, name: 'Crocin', quantity: 1, price: 30, discount: 0, gst: 12 },
  ]);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [success, setSuccess] = useState(false);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const discount = items.reduce((sum, item) => sum + (item.quantity * item.price * item.discount) / 100, 0);
    const gst = items.reduce((sum, item) => sum + (((item.quantity * item.price) - ((item.quantity * item.price) * item.discount) / 100) * item.gst) / 100, 0);
    return { subtotal, discount, gst, total: subtotal - discount + gst };
  }, [items]);

  const addFromScanner = () => {
    const match = medicines.find((medicine) => medicine.barcode === scanner || medicine.name.toLowerCase() === scanner.toLowerCase());
    if (!match) return;
    setItems((current) => {
      const existing = current.find((item) => item.name === match.name);
      if (existing) {
        return current.map((item) => item.name === match.name ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { id: Date.now(), name: match.name, quantity: 1, price: match.sellingPrice, discount: 0, gst: match.gst }];
    });
    setScanner('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 1800);
  };

  // When displaying items in bill, include strength & dosage form if available
  // TODO: use displayName when rendering bill lines; function kept for future formatting

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">Billing workspace</p>
            <h2 className="text-2xl font-semibold text-slate-900">Fast, guided checkout</h2>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600">Bill #INV-4821</div>
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-[24px] border border-sky-100 bg-sky-50 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white p-2 text-sky-700 shadow-sm">
              <ScanLine className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Barcode scanner</p>
              <p className="text-sm text-slate-600">Scan or type a barcode to instantly add a medicine.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input value={scanner} onChange={(event) => setScanner(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && addFromScanner()} placeholder="Scan barcode" className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none lg:w-72" />
            <button onClick={addFromScanner} className="rounded-2xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white">Add</button>
          </div>
        </div>

        {success && <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">Medicine added to bill</div>}
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Current bill</p>
              <p className="text-xl font-semibold text-slate-900">Items selected</p>
            </div>
            <button className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">Reset</button>
          </div>

          <div className="mt-5 overflow-hidden rounded-[24px] border border-slate-200">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-3 py-3">Medicine</th>
                  <th className="px-3 py-3">Qty</th>
                  <th className="px-3 py-3">Price</th>
                  <th className="px-3 py-3">Discount</th>
                  <th className="px-3 py-3">GST</th>
                  <th className="px-3 py-3">Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-3 py-3 font-semibold text-slate-900">{item.name}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <button className="rounded-full bg-slate-100 p-1" onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, quantity: Math.max(1, entry.quantity - 1) } : entry))}><Minus className="h-3 w-3" /></button>
                        <span className="w-5 text-center">{item.quantity}</span>
                        <button className="rounded-full bg-slate-100 p-1" onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry))}><Plus className="h-3 w-3" /></button>
                      </div>
                    </td>
                    <td className="px-3 py-3">₹ {item.price}</td>
                    <td className="px-3 py-3">{item.discount}%</td>
                    <td className="px-3 py-3">{item.gst}%</td>
                    <td className="px-3 py-3 font-semibold text-slate-900">₹ {item.quantity * item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p className="text-sm text-slate-500">Payment</p>
            <p className="text-xl font-semibold text-slate-900">Finalize checkout</p>
          </div>

          <div className="mt-5 space-y-3">
            {[
              { label: 'Cash', icon: Wallet },
              { label: 'UPI', icon: Smartphone },
              { label: 'Card', icon: CreditCard },
            ].map((method) => (
              <button key={method.label} onClick={() => setPaymentMethod(method.label)} className={`flex w-full items-center justify-between rounded-2xl border px-3 py-3 text-left ${paymentMethod === method.label ? 'border-sky-200 bg-sky-50 text-sky-700' : 'border-slate-200 bg-white text-slate-600'}`}>
                <span className="flex items-center gap-2 font-medium">
                  <method.icon className="h-4 w-4" />
                  {method.label}
                </span>
                <span className="text-sm">{paymentMethod === method.label ? 'Selected' : 'Choose'}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-[24px] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span>₹ {totals.subtotal}</span></div>
            <div className="mt-2 flex justify-between"><span>Discount</span><span>-₹ {totals.discount.toFixed(0)}</span></div>
            <div className="mt-2 flex justify-between"><span>GST</span><span>₹ {totals.gst.toFixed(0)}</span></div>
            <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900"><span>Total</span><span>₹ {totals.total.toFixed(0)}</span></div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <button className="rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white">Generate Invoice</button>
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">Print Invoice</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
