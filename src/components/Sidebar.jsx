import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  TrendingUp, Gauge, Settings, PackageSearch, Box, Store, 
  UsersRound, ShieldCheck, Activity, Sparkles, Megaphone, 
  Tags, CalendarDays, Send, FileText, BookOpen, CircleHelp, ChevronDown 
} from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar" aria-label="TrendRadar navigation">
      <div className="brand-block">
        <div className="brand-mark">
          <TrendingUp size={20} strokeWidth={2.4} />
        </div>
        <div>
          <strong>TrendRadar AI</strong>
          <span>Marketplace Intelligence</span>
        </div>
      </div>

      <nav className="nav-list">
        <div className="nav-group">
          <p>ค้นหา</p>
          <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Gauge size={17} strokeWidth={2.1} />
            <span><strong>ภาพรวมเรดาร์</strong><small>Overview</small></span>
          </NavLink>
          <NavLink to="/radar-setup" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={17} strokeWidth={2.1} />
            <span><strong>ตั้งค่าเรดาร์สินค้า</strong><small>Radar Setup</small></span>
          </NavLink>
          <NavLink to="/product-finder" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <PackageSearch size={17} strokeWidth={2.1} />
            <span><strong>ค้นหาโอกาสสินค้า</strong><small>Product Finder</small></span>
          </NavLink>
          <NavLink to="/saved-products" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Box size={17} strokeWidth={2.1} />
            <span><strong>สินค้าที่บันทึกไว้</strong><small>Saved Products</small></span>
          </NavLink>
          <NavLink to="/market-density" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Store size={17} strokeWidth={2.1} />
            <span><strong>ตลาด / ร้าน / ครีเอเตอร์</strong><small>Market Density</small></span>
          </NavLink>
          <NavLink to="/signal-sources" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <UsersRound size={17} strokeWidth={2.1} />
            <span><strong>แหล่งสัญญาณ FB/IG</strong><small>Signal Sources</small></span>
          </NavLink>
          <NavLink to="/data-connect" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShieldCheck size={17} strokeWidth={2.1} />
            <span><strong>เชื่อมต่อข้อมูล</strong><small>Shopee + Meta</small></span>
          </NavLink>
        </div>

        <div className="nav-group">
          <p>วิเคราะห์</p>
          <NavLink to="/content-tracker" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Activity size={17} strokeWidth={2.1} />
            <span><strong>Content Tracker</strong><small>Selling content</small></span>
          </NavLink>
          <NavLink to="/ai-insight" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Sparkles size={17} strokeWidth={2.1} />
            <span><strong>AI Product Insight</strong><small>Product actions</small></span>
          </NavLink>
          <NavLink to="/ad-angles" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Megaphone size={17} strokeWidth={2.1} />
            <span><strong>วิเคราะห์มุมแอด</strong><small>Ad angles</small></span>
          </NavLink>
        </div>

        <div className="nav-group">
          <p>วางแผน</p>
          <NavLink to="/product-offers" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Tags size={17} strokeWidth={2.1} />
            <span><strong>สร้างข้อเสนอ</strong><small>Product offers</small></span>
          </NavLink>
          <NavLink to="/content-planner" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <CalendarDays size={17} strokeWidth={2.1} />
            <span><strong>Affiliate Content Planner</strong><small>Content plan</small></span>
          </NavLink>
          <NavLink to="/outreach" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Send size={17} strokeWidth={2.1} />
            <span><strong>Outreach Message</strong><small>Shop / Creator / Supplier</small></span>
          </NavLink>
        </div>

        <div className="nav-group">
          <p>จัดการ</p>
          <NavLink to="/reports" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <FileText size={17} strokeWidth={2.1} />
            <span><strong>รายงาน</strong><small>Export reports</small></span>
          </NavLink>
          <NavLink to="/settings" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={17} strokeWidth={2.1} />
            <span><strong>Settings</strong><small>System setup</small></span>
          </NavLink>
        </div>

        <div className="nav-group">
          <p>ช่วยเหลือ</p>
          <NavLink to="/installation-guide" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Box size={17} strokeWidth={2.1} />
            <span><strong>Installation Guide</strong><small>Setup manual</small></span>
          </NavLink>
          <NavLink to="/how-to-use" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <BookOpen size={17} strokeWidth={2.1} />
            <span><strong>คู่มือใช้งาน</strong><small>How to use</small></span>
          </NavLink>
          <NavLink to="/pricing" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <CircleHelp size={17} strokeWidth={2.1} />
            <span><strong>Pricing / License</strong><small>Lifetime deal</small></span>
          </NavLink>
        </div>
      </nav>

      <details className="plan-card">
        <summary>
          <span>แพ็กเกจปัจจุบัน</span>
          <strong>Pro Plan</strong>
          <small>ใช้งานอยู่</small>
          <ChevronDown size={14} strokeWidth={2} />
        </summary>
        <div className="plan-body">
          <p>รีเซ็ตรอบถัดไป: 22 ก.ค. 2026</p>
          <span>เครดิตคงเหลือ</span>
          <strong>12,450 / 20,000</strong>
          <button type="button">อัปเกรดแพ็กเกจ</button>
        </div>
      </details>
    </aside>
  );
};

export default Sidebar;
