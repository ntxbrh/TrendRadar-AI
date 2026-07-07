import React from 'react';
import { Search, ChevronDown, CalendarDays, Clock3, Download, Bell, PanelLeft } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="topbar">
      <button className="icon-button mobile-only" type="button" aria-label="Open navigation">
        <PanelLeft size={19} strokeWidth={2} />
      </button>

      <form className="search-box">
        <Search size={17} strokeWidth={2} />
        <input placeholder="ค้นหาสินค้า คีย์เวิร์ด มุมคอนเทนต์..." defaultValue="" />
        <button className="search-submit" type="submit">ค้นหา</button>
      </form>

      <button className="select-button source-select" type="button">
        <span className="source-icon">S</span>
        <span>
          <strong>Shopee Feed</strong>
          <small>ข้อมูลสินค้านำเข้า</small>
        </span>
        <ChevronDown size={15} strokeWidth={2} />
      </button>

      <button className="latest-import-chip" type="button" title="ไปที่เชื่อมต่อข้อมูลเพื่อนำเข้าสินค้า">
        <CalendarDays size={16} strokeWidth={2} />
        <span>
          <strong>รอบข้อมูลล่าสุด</strong>
          <small>นำเข้า Shopee CSV ก่อน</small>
        </span>
      </button>

      <div className="live-clock" title="Asia/Bangkok">
        <Clock3 size={15} strokeWidth={2} />
        <span>18:38:23</span>
        <small>04 ก.ค. 2026</small>
      </div>

      <div className="language-toggle">
        <button className="selected" type="button">TH</button>
        <button type="button">EN</button>
      </div>

      <button className="export-button" type="button">
        <Download size={16} strokeWidth={2} />
        ส่งออก
        <ChevronDown size={14} strokeWidth={2} />
      </button>

      <button className="icon-button topbar-notification" type="button" aria-label="Notifications">
        <Bell size={17} strokeWidth={2} />
      </button>

      <div className="avatar">W</div>
      <div className="profile-copy">
        <strong>Wansavang</strong>
        <small>Owner</small>
      </div>
    </header>
  );
};

export default Topbar;
