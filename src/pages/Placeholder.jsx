import React from 'react';
import { useLocation } from 'react-router-dom';

const routeNames = {
  '/radar-setup': 'ตั้งค่าเรดาร์สินค้า (Radar Setup)',
  '/product-finder': 'ค้นหาโอกาสสินค้า (Product Finder)',
  '/saved-products': 'สินค้าที่บันทึกไว้ (Saved Products)',
  '/market-density': 'ตลาด / ร้าน / ครีเอเตอร์ (Market Density)',
  '/signal-sources': 'แหล่งสัญญาณ FB/IG (Signal Sources)',
  '/data-connect': 'เชื่อมต่อข้อมูล (Shopee + Meta)',
  '/content-tracker': 'Content Tracker (Selling content)',
  '/ai-insight': 'AI Product Insight (Product actions)',
  '/ad-angles': 'วิเคราะห์มุมแอด (Ad angles)',
  '/product-offers': 'สร้างข้อเสนอ (Product offers)',
  '/content-planner': 'Affiliate Content Planner (Content plan)',
  '/outreach': 'Outreach Message (Shop / Creator / Supplier)',
  '/reports': 'รายงาน (Export reports)',
  '/settings': 'Settings (System setup)',
  '/installation-guide': 'Installation Guide (Setup manual)',
  '/how-to-use': 'คู่มือใช้งาน (How to use)',
  '/pricing': 'Pricing / License (Lifetime deal)'
};

const Placeholder = () => {
  const location = useLocation();
  const pageName = routeNames[location.pathname] || 'ไม่พบหน้าที่ต้องการ';

  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>{pageName}</h1>
          <p>This is a placeholder page for {location.pathname}</p>
        </div>
      </section>
      
      <section className="panel empty-state-panel">
        <div className="empty-state">
          <strong>กำลังอยู่ระหว่างการพัฒนา</strong>
          <span>หน้านี้ถูกสร้างขึ้นมาเพื่อให้ระบบสามารถนำทางได้สมบูรณ์ในเฟสแรก</span>
        </div>
      </section>
    </div>
  );
};

export default Placeholder;
