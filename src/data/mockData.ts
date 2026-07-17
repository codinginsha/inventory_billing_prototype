export type StatusTone = 'in-stock' | 'low-stock' | 'out-stock' | 'expiring';

export interface Medicine {
  id: number;
  name: string;
  genericName?: string;
  manufacturer?: string;
  strength: string; // e.g., '650 mg'
  dosageForm: string; // e.g., 'Tablet'
  barcode: string;
  batch: string;
  manufacturingDate?: string;
  expiry: string;
  purchasePrice: number;
  sellingPrice: number;
  mrp: number;
  quantity: number;
  supplier: string;
  category?: string;
  gst: number;
  storageInstructions?: string;
  status: StatusTone;
}

export interface Supplier {
  id: number;
  name: string;
  phone: string;
  gst: string;
  email: string;
  address: string;
  purchases: number;
}

export interface BillItem {
  id: number;
  medicineId: number;
  name: string;
  quantity: number;
  price: number;
  discount: number;
  gst: number;
}

export interface Bill {
  id: number;
  customer: string;
  total: number;
  paymentMethod: string;
  createdAt: string;
  status: 'Paid' | 'Pending';
}

export interface Activity {
  id: number;
  title: string;
  detail: string;
  time: string;
  tone: 'success' | 'warning' | 'info';
}

export interface NotificationItem {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'warning' | 'critical';
  time: string;
}

export const medicines: Medicine[] = [
  {
    id: 1,
    name: 'Paracetamol',
    genericName: 'Paracetamol',
    manufacturer: 'Acme Pharma',
    strength: '650 mg',
    dosageForm: 'Tablet',
    barcode: '890111100001',
    batch: 'P650A',
    manufacturingDate: '2025-01-01',
    expiry: '2027-01-01',
    purchasePrice: 8,
    sellingPrice: 12,
    mrp: 14,
    quantity: 120,
    supplier: 'Apex Pharma',
    category: 'Analgesic',
    gst: 12,
    storageInstructions: 'Store in a cool dry place',
    status: 'in-stock',
  },
  {
    id: 2,
    name: 'Dolo',
    genericName: 'Paracetamol',
    manufacturer: 'Wellmed Labs',
    strength: '650 mg',
    dosageForm: 'Tablet',
    barcode: '890123456001',
    batch: 'A234',
    manufacturingDate: '2025-02-12',
    expiry: '2026-10-12',
    purchasePrice: 18,
    sellingPrice: 24,
    mrp: 28,
    quantity: 12,
    supplier: 'Apex Pharma',
    category: 'Analgesic',
    gst: 12,
    storageInstructions: 'Keep below 30°C',
    status: 'low-stock',
  },
  {
    id: 3,
    name: 'Azithromycin',
    genericName: 'Azithromycin',
    manufacturer: 'Medico Supply',
    strength: '500 mg',
    dosageForm: 'Tablet',
    barcode: '890123456010',
    batch: 'AZ500',
    manufacturingDate: '2024-10-01',
    expiry: '2026-10-01',
    purchasePrice: 32,
    sellingPrice: 44,
    mrp: 48,
    quantity: 34,
    supplier: 'Apex Pharma',
    category: 'Antibiotic',
    gst: 18,
    storageInstructions: 'Protect from light',
    status: 'in-stock',
  },
  {
    id: 4,
    name: 'Pantoprazole',
    genericName: 'Pantoprazole',
    manufacturer: 'HealthCorp',
    strength: '40 mg',
    dosageForm: 'Tablet',
    barcode: '890123456011',
    batch: 'PAN40',
    manufacturingDate: '2025-05-11',
    expiry: '2027-05-11',
    purchasePrice: 20,
    sellingPrice: 30,
    mrp: 35,
    quantity: 56,
    supplier: 'Medico Supply',
    category: 'Gastro',
    gst: 12,
    storageInstructions: 'Room temperature',
    status: 'in-stock',
  },
  {
    id: 5,
    name: 'Amoxicillin',
    genericName: 'Amoxicillin',
    manufacturer: 'Apex Pharma',
    strength: '250 mg',
    dosageForm: 'Capsule',
    barcode: '890123456012',
    batch: 'AMX250',
    manufacturingDate: '2025-03-03',
    expiry: '2026-12-01',
    purchasePrice: 10,
    sellingPrice: 14,
    mrp: 16,
    quantity: 80,
    supplier: 'Wellmed Labs',
    category: 'Antibiotic',
    gst: 12,
    storageInstructions: 'Keep away from moisture',
    status: 'in-stock',
  },
  {
    id: 6,
    name: 'Benadryl',
    genericName: 'Diphenhydramine',
    manufacturer: 'PharmaPlus',
    strength: '100 ml',
    dosageForm: 'Syrup',
    barcode: '890123456013',
    batch: 'BND100',
    manufacturingDate: '2024-09-01',
    expiry: '2026-09-01',
    purchasePrice: 45,
    sellingPrice: 60,
    mrp: 65,
    quantity: 24,
    supplier: 'Wellmed Labs',
    category: 'Antihistamine',
    gst: 12,
    storageInstructions: 'Shake well before use',
    status: 'in-stock',
  },
  {
    id: 7,
    name: 'Volini',
    genericName: 'Diclofenac gel',
    manufacturer: 'HealthCorp',
    strength: '20 g',
    dosageForm: 'Gel',
    barcode: '890123456014',
    batch: 'VOL20',
    manufacturingDate: '2025-06-01',
    expiry: '2027-06-01',
    purchasePrice: 50,
    sellingPrice: 75,
    mrp: 85,
    quantity: 40,
    supplier: 'Medico Supply',
    category: 'Analgesic',
    gst: 12,
    storageInstructions: 'External use only',
    status: 'in-stock',
  },
  {
    id: 8,
    name: 'Betadine',
    genericName: 'Povidone iodine',
    manufacturer: 'SterileLabs',
    strength: '10 g',
    dosageForm: 'Ointment',
    barcode: '890123456015',
    batch: 'BETA10',
    manufacturingDate: '2024-11-11',
    expiry: '2026-11-11',
    purchasePrice: 60,
    sellingPrice: 80,
    mrp: 90,
    quantity: 10,
    supplier: 'Apex Pharma',
    category: 'Antiseptic',
    gst: 12,
    storageInstructions: 'Keep away from children',
    status: 'low-stock',
  },
  {
    id: 9,
    name: 'Ciplox',
    genericName: 'Ciprofloxacin',
    manufacturer: 'EyeCare Ltd',
    strength: '5 ml',
    dosageForm: 'Eye Drops',
    barcode: '890123456016',
    batch: 'CIP5',
    manufacturingDate: '2025-01-10',
    expiry: '2026-12-10',
    purchasePrice: 75,
    sellingPrice: 95,
    mrp: 110,
    quantity: 6,
    supplier: 'Wellmed Labs',
    category: 'Ophthalmic',
    gst: 12,
    storageInstructions: 'Store in refrigerator after opening',
    status: 'low-stock',
  },
  {
    id: 10,
    name: 'Deriphyllin',
    genericName: 'Aminophylline',
    manufacturer: 'Injecta',
    strength: '2 ml',
    dosageForm: 'Injection',
    barcode: '890123456017',
    batch: 'DER2',
    manufacturingDate: '2025-02-14',
    expiry: '2026-08-14',
    purchasePrice: 120,
    sellingPrice: 150,
    mrp: 170,
    quantity: 3,
    supplier: 'Medico Supply',
    category: 'Respiratory',
    gst: 12,
    storageInstructions: 'Keep refrigerated',
    status: 'low-stock',
  },
  {
    id: 11,
    name: 'Crocin',
    genericName: 'Paracetamol',
    manufacturer: 'PharmaPlus',
    strength: '650 mg',
    dosageForm: 'Tablet',
    barcode: '890123456018',
    batch: 'CRO650',
    manufacturingDate: '2025-04-01',
    expiry: '2027-04-01',
    purchasePrice: 20,
    sellingPrice: 26,
    mrp: 30,
    quantity: 0,
    supplier: 'Wellmed Labs',
    category: 'Analgesic',
    gst: 12,
    storageInstructions: 'Keep in cool place',
    status: 'out-stock',
  },
];

export function addMedicine(m: Medicine) {
  medicines.push(m);
}

export function updateMedicine(id: number, patch: Partial<Medicine>) {
  const idx = medicines.findIndex((m) => m.id === id);
  if (idx >= 0) {
    medicines[idx] = { ...medicines[idx], ...patch };
  }
}

export const suppliers: Supplier[] = [
  { id: 1, name: 'Apex Pharma', phone: '+91 98765 43210', gst: '27AABCA1234C1Z5', email: 'care@apexpharma.in', address: 'Andheri, Mumbai', purchases: 48 },
  { id: 2, name: 'Wellmed Labs', phone: '+91 91234 56789', gst: '27AACCC9876D1Z4', email: 'orders@wellmed.in', address: 'Bandra, Mumbai', purchases: 33 },
  { id: 3, name: 'Medico Supply', phone: '+91 99887 66554', gst: '27AAXYZ0001B1Z7', email: 'sales@medicosupply.in', address: 'Parel, Mumbai', purchases: 24 },
];

export const bills: Bill[] = [
  { id: 1001, customer: 'Rahul Sharma', total: 1280, paymentMethod: 'UPI', createdAt: '2026-07-17 10:12', status: 'Paid' },
  { id: 1002, customer: 'Pooja Mehta', total: 940, paymentMethod: 'Cash', createdAt: '2026-07-17 11:05', status: 'Paid' },
  { id: 1003, customer: 'Anil Kumar', total: 2100, paymentMethod: 'Card', createdAt: '2026-07-17 13:22', status: 'Paid' },
  { id: 1004, customer: 'Suresh Rao', total: 615, paymentMethod: 'UPI', createdAt: '2026-07-17 14:09', status: 'Pending' },
];

export const activities: Activity[] = [
  { id: 1, title: 'Purchase added', detail: '10 units of Metformin received from Medico Supply', time: '12 mins ago', tone: 'success' },
  { id: 2, title: 'Low stock alert', detail: 'Dolo 650 is below reorder threshold', time: '25 mins ago', tone: 'warning' },
  { id: 3, title: 'Invoice uploaded', detail: 'Daily purchase invoice processed successfully', time: '1 hour ago', tone: 'info' },
];

export const notifications: NotificationItem[] = [
  { id: 1, title: 'Dolo 650 stock is low.', detail: 'Only 12 units remaining.', tone: 'warning', time: '10 mins ago' },
  { id: 2, title: 'Crocin is out of stock.', detail: 'Reorder is recommended.', tone: 'critical', time: '21 mins ago' },
  { id: 3, title: 'Batch A234 expires in 15 days.', detail: 'Review replenishment plan.', tone: 'warning', time: '45 mins ago' },
  { id: 4, title: 'Purchase successfully added.', detail: 'Invoice #INV-4821 updated in inventory.', tone: 'success', time: '1 hr ago' },
];

export const revenueSeries = [42000, 47000, 51800, 60200, 58800, 64800, 71200];
export const inventoryBreakdown = [48, 31, 12, 9];
