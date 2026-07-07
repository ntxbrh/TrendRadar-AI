import React from 'react';
import { Settings, Save, Link } from 'lucide-react';

export const RadarSetup = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>ตั้งค่าเรดาร์สินค้า (Radar Setup)</h1>
          <p>ตั้งค่าคีย์เวิร์ด หมวดหมู่ และคู่แข่งที่ต้องการให้ AI ติดตามเป็นพิเศษ</p>
        </div>
        <div className="header-actions">
          <button className="primary-button" type="button">
            <Save size={15} /> บันทึกการตั้งค่า
          </button>
        </div>
      </section>

      <div className="setup-layout">
        <div className="setup-main">
          <div className="setup-panel panel">
            <div className="panel-header">
              <h2><Settings size={16} style={{display:'inline', marginRight:'8px', color:'var(--blue)'}}/> ติดตามคีย์เวิร์ด (Keywords Tracking)</h2>
            </div>
            <div className="form-grid">
              <label>
                คีย์เวิร์ดหลัก (คั่นด้วยลูกน้ำ)
                <input placeholder="เช่น เซรั่มผมร่วง, หูฟังไร้สาย, วิตามินซี" defaultValue="เซรั่มผมร่วง, ลดผมร่วง" />
              </label>
              <label>
                หมวดหมู่ที่โฟกัส
                <select style={{ height: '40px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                  <option>ความงามและของใช้ส่วนตัว</option>
                  <option>อาหารเสริม</option>
                  <option>อิเล็กทรอนิกส์</option>
                </select>
              </label>
            </div>
            <div className="chip-grid">
              <span className="chip selected">เซรั่มผมร่วง</span>
              <span className="chip selected">ลดผมร่วง</span>
            </div>
          </div>

          <div className="setup-panel panel">
            <div className="panel-header">
              <h2><Link size={16} style={{display:'inline', marginRight:'8px', color:'var(--green)'}}/> ติดตามร้านค้าคู่แข่ง (Competitor Tracking)</h2>
            </div>
            <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
              <label>
                URL ร้านค้าคู่แข่ง (Shopee / Lazada / TikTok)
                <input placeholder="https://shopee.co.th/shop/..." defaultValue="https://shopee.co.th/beautyofficial.th" />
              </label>
            </div>
            <div className="compliance-note" style={{ margin: '0 16px 16px' }}>
              ระบบจะทำการดึงข้อมูลยอดขายและสินค้ายอดฮิตของคู่แข่งมาวิเคราะห์ให้โดยอัตโนมัติ
            </div>
          </div>
        </div>

        <div className="setup-summary panel">
          <h2>สรุปการตั้งค่า</h2>
          <p>ข้อมูลที่จะใช้ในการกวาดหาสินค้าจากตลาด</p>
          <div className="summary-stats">
            <div>
              <span>คีย์เวิร์ดที่ติดตาม</span>
              <strong>2 คำ</strong>
            </div>
            <div>
              <span>ร้านคู่แข่ง</span>
              <strong>1 ร้าน</strong>
            </div>
          </div>
          <span className="summary-badge">สถานะ: Active</span>
        </div>
      </div>
    </div>
  );
};
