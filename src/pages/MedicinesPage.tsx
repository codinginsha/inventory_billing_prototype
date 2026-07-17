import { motion } from 'framer-motion';
import { Search, Sparkles, X, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { medicines as medicineData, addMedicine, updateMedicine } from '../data/mockData';
import type { Medicine } from '../data/mockData';

export function MedicinesPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<number | null>(1);
  const [localList, setLocalList] = useState<Medicine[]>(medicineData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Medicine | null>(null);

  const filtered = useMemo(() => localList.filter((item) => {
    const q = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.strength.toLowerCase().includes(q) ||
      item.dosageForm.toLowerCase().includes(q) ||
      item.barcode.includes(q) ||
      item.batch.toLowerCase().includes(q) ||
      (item.manufacturer || '').toLowerCase().includes(q)
    );
  }), [query, localList]);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-500">Medicine inventory</p>
            <h2 className="text-2xl font-semibold text-slate-900">Search, review, and manage stock</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-48 bg-transparent text-sm outline-none" placeholder="Search medicine, strength, form, barcode, batch, manufacturer" />
            </div>
            <button onClick={() => { setEditing(null); setModalOpen(true); }} className="ml-2 flex items-center gap-2 rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white"><Plus className="h-4 w-4" />Add medicine</button>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-[24px] border border-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3">Medicine</th>
                <th className="px-4 py-3">Barcode</th>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Expiry</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((medicine) => (
                <tr key={medicine.id} onClick={() => setSelected(medicine.id)} className={`cursor-pointer border-t border-slate-100 transition ${selected === medicine.id ? 'bg-sky-50' : 'hover:bg-slate-50'}`}>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    <div>{medicine.name}</div>
                    <div className="mt-1 text-xs text-slate-500">{medicine.strength} • {medicine.dosageForm}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{medicine.barcode}</td>
                  <td className="px-4 py-3 text-slate-600">{medicine.batch}</td>
                  <td className="px-4 py-3 text-slate-600">{medicine.expiry}</td>
                  <td className="px-4 py-3 text-slate-600">{medicine.quantity}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${medicine.status === 'in-stock' ? 'bg-emerald-50 text-emerald-700' : medicine.status === 'low-stock' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                      {medicine.status === 'in-stock' ? 'In stock' : medicine.status === 'low-stock' ? 'Low stock' : 'Out of stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <motion.aside initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">Medicine detail</p>
            <h3 className="text-xl font-semibold text-slate-900">Complete profile</h3>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => { const med = medicineData.find((m) => m.id === selected); if (med) { setEditing(med); setModalOpen(true); } }} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">Edit</button>
            <button className="rounded-full bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button>
          </div>
        </div>

        {selected && (
          <div className="mt-5 rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            {(() => {
              const medicine = medicineData.find((item) => item.id === selected);
              if (!medicine) return null;
              return (
                <div className="space-y-4">
                  <div className="rounded-[20px] bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Medicine name</p>
                        <p className="text-lg font-semibold text-slate-900">{medicine.name}</p>
                        <p className="mt-1 text-sm text-slate-500">{medicine.strength} • {medicine.dosageForm}</p>
                      </div>
                      <div className="rounded-full bg-sky-50 p-2 text-sky-700">
                        <Sparkles className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                      <div><span className="font-semibold text-slate-900">Generic:</span> {medicine.genericName}</div>
                      <div><span className="font-semibold text-slate-900">Manufacturer:</span> {medicine.manufacturer}</div>
                      <div><span className="font-semibold text-slate-900">Barcode:</span> {medicine.barcode}</div>
                      <div><span className="font-semibold text-slate-900">Batch:</span> {medicine.batch}</div>
                      <div><span className="font-semibold text-slate-900">Mfg Date:</span> {medicine.manufacturingDate}</div>
                      <div><span className="font-semibold text-slate-900">Expiry:</span> {medicine.expiry}</div>
                      <div><span className="font-semibold text-slate-900">Storage:</span> {medicine.storageInstructions}</div>
                      <div><span className="font-semibold text-slate-900">Supplier:</span> {medicine.supplier}</div>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[20px] bg-white p-4 shadow-sm">
                      <p className="text-sm text-slate-500">Purchase price</p>
                      <p className="mt-1 text-xl font-semibold text-slate-900">₹ {medicine.purchasePrice}</p>
                    </div>
                    <div className="rounded-[20px] bg-white p-4 shadow-sm">
                      <p className="text-sm text-slate-500">Selling price</p>
                      <p className="mt-1 text-xl font-semibold text-slate-900">₹ {medicine.sellingPrice}</p>
                    </div>
                  </div>
                  <div className="rounded-[20px] bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Current quantity</p>
                        <p className="text-2xl font-semibold text-slate-900">{medicine.quantity}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${medicine.status === 'in-stock' ? 'bg-emerald-50 text-emerald-700' : medicine.status === 'low-stock' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                        {medicine.status === 'in-stock' ? 'In stock' : medicine.status === 'low-stock' ? 'Low stock' : 'Out of stock'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </motion.aside>

      {/* Add / Edit modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4">
          <div className="w-full max-w-lg rounded-[20px] bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">{editing ? 'Edit medicine' : 'Add medicine'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-500">×</button>
            </div>
            <AddEditForm
              initial={editing ?? undefined}
              onCancel={() => setModalOpen(false)}
              onSave={(m) => {
                if (editing) {
                  updateMedicine(editing.id, m);
                  setLocalList(medicineData.slice());
                } else {
                  const id = Math.max(0, ...medicineData.map((x) => x.id)) + 1;
                  addMedicine({ id, ...m } as Medicine);
                  setLocalList(medicineData.slice());
                }
                setModalOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function AddEditForm({ initial, onCancel, onSave }: { initial?: Medicine; onCancel: () => void; onSave: (payload: Partial<Medicine>) => void }) {
  const [name, setName] = useState(initial?.name ?? '');
  const [strength, setStrength] = useState(initial?.strength ?? '');
  const [dosageForm, setDosageForm] = useState(initial?.dosageForm ?? 'Tablet');
  const [genericName, setGenericName] = useState(initial?.genericName ?? '');
  const [manufacturer, setManufacturer] = useState(initial?.manufacturer ?? '');
  const [barcode, setBarcode] = useState(initial?.barcode ?? '');
  const [batch, setBatch] = useState(initial?.batch ?? '');
  const [expiry, setExpiry] = useState(initial?.expiry ?? '');
  const [purchasePrice, setPurchasePrice] = useState(initial?.purchasePrice ?? 0);
  const [sellingPrice, setSellingPrice] = useState(initial?.sellingPrice ?? 0);
  const [mrp, setMrp] = useState(initial?.mrp ?? 0);
  const [quantity, setQuantity] = useState(initial?.quantity ?? 0);

  const dosageOptions = [
    'Tablet','Capsule','Syrup','Suspension','Injection','Cream','Ointment','Gel','Drops','Inhaler','Powder','Lotion','Spray','Sachet','Oral Solution','Eye Drops','Ear Drops','Nasal Spray','Suppository','Other'
  ];

  const save = () => {
    if (!strength.trim()) return alert('Strength is required');
    if (!dosageForm) return alert('Dosage Form is required');
    onSave({ name, strength, dosageForm, genericName, manufacturer, barcode, batch, expiry, purchasePrice, sellingPrice, mrp, quantity });
  };

  return (
    <div className="mt-4 grid gap-3">
      <div>
        <label className="text-sm font-medium text-slate-600">Medicine name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-600">Strength (required)</label>
          <input placeholder="Example: 500 mg" value={strength} onChange={(e) => setStrength(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Dosage Form (required)</label>
          <select value={dosageForm} onChange={(e) => setDosageForm(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2">
            {dosageOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-600">Generic name</label>
          <input value={genericName} onChange={(e) => setGenericName(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Manufacturer</label>
          <input value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-600">Barcode</label>
          <input value={barcode} onChange={(e) => setBarcode(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Batch</label>
          <input value={batch} onChange={(e) => setBatch(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="text-sm font-medium text-slate-600">Expiry</label>
          <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Purchase price</label>
          <input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(Number(e.target.value))} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Selling price</label>
          <input type="number" value={sellingPrice} onChange={(e) => setSellingPrice(Number(e.target.value))} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-600">MRP</label>
          <input type="number" value={mrp} onChange={(e) => setMrp(Number(e.target.value))} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Quantity</label>
          <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-2" />
        </div>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button onClick={onCancel} className="rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">Cancel</button>
        <button onClick={save} className="rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white">Save</button>
      </div>
    </div>
  );
}
