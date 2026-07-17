import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { MedicinesPage } from './pages/MedicinesPage';
import { BillingPage } from './pages/BillingPage';
import { InventoryPage } from './pages/InventoryPage';
import { PurchasePage } from './pages/PurchasePage';
import { UploadPage } from './pages/UploadPage';
import { BarcodesPage } from './pages/BarcodesPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { ReportsPage } from './pages/ReportsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';
import { HelpPage } from './pages/HelpPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/sales" element={<DashboardPage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/medicines" element={<MedicinesPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/purchase" element={<PurchasePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/barcodes" element={<BarcodesPage />} />
          <Route path="/suppliers" element={<SuppliersPage />} />
          <Route path="/customers" element={<InventoryPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
