import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Overview from './pages/Overview';
import ProductFinder from './pages/ProductFinder';
import SavedProducts from './pages/SavedProducts';
import MarketDensity from './pages/MarketDensity';
import AIInsight from './pages/AIInsight';
import AdAngles from './pages/AdAngles';
import ContentTracker from './pages/ContentTracker';
import ContentPlanner from './pages/ContentPlanner';
import { RadarSetup } from './pages/SettingsForms';
import ProductOffers from './pages/ProductOffers';
import GenericPage from './pages/GenericPage';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Sidebar />
        <main className="workspace">
          <Topbar />
          <Routes>
            {/* Search */}
            <Route path="/" element={<Overview />} />
            <Route path="/radar-setup" element={<RadarSetup />} />
            <Route path="/product-finder" element={<ProductFinder />} />
            <Route path="/saved-products" element={<SavedProducts />} />
            <Route path="/market-density" element={<MarketDensity />} />
            <Route path="/signal-sources" element={<GenericPage title="แหล่งสัญญาณ FB/IG" description="ดึงข้อมูลจาก Facebook และ Instagram" iconKey="data" />} />
            <Route path="/data-connect" element={<GenericPage title="เชื่อมต่อข้อมูล (Shopee + Meta)" description="จัดการการเชื่อมต่อข้อมูลกับแพลตฟอร์มต่างๆ" iconKey="data" />} />
            
            {/* Analyze */}
            <Route path="/content-tracker" element={<ContentTracker />} />
            <Route path="/ai-insight" element={<AIInsight />} />
            <Route path="/ad-angles" element={<AdAngles />} />
            
            {/* Plan */}
            <Route path="/product-offers" element={<ProductOffers />} />
            <Route path="/content-planner" element={<ContentPlanner />} />
            <Route path="/outreach" element={<GenericPage title="Outreach Message" description="ส่งข้อความหา Shop / Creator / Supplier" iconKey="outreach" />} />
            
            {/* Manage & Help */}
            <Route path="/reports" element={<GenericPage title="รายงาน (Reports)" description="ส่งออกข้อมูลการวิเคราะห์" iconKey="reports" />} />
            <Route path="/settings" element={<GenericPage title="ตั้งค่าระบบ (Settings)" description="ตั้งค่าโปรไฟล์และระบบทั่วไป" iconKey="settings" />} />
            <Route path="/installation-guide" element={<GenericPage title="คู่มือติดตั้ง (Installation Guide)" description="ขั้นตอนการเชื่อมต่อครั้งแรก" iconKey="guide" />} />
            <Route path="/how-to-use" element={<GenericPage title="คู่มือใช้งาน (How to Use)" description="วิธีการใช้งานระบบเรดาร์" iconKey="guide" />} />
            <Route path="/pricing" element={<GenericPage title="Pricing / License" description="จัดการแพ็กเกจการใช้งาน" iconKey="settings" />} />
            <Route path="*" element={<GenericPage title="404 ไม่พบหน้า" description="หน้าที่คุณต้องการหาไม่มีอยู่จริง" iconKey="settings" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
