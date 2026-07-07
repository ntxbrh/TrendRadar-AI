import React from 'react';
import { Tags, Plus } from 'lucide-react';

const ProductOffers = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>สร้างข้อเสนอ (Product Offers)</h1>
          <p>จัดการโปรโมชั่น โค้ดส่วนลด และแคมเปญ Affiliate</p>
        </div>
        <div className="header-actions">
          <button className="primary-button" type="button">
            <Plus size={15} /> สร้างแคมเปญใหม่
          </button>
        </div>
      </section>

      <div className="panel empty-state-panel">
        <div className="empty-state">
          <Tags size={24} color="var(--blue)" style={{ margin: '0 auto 12px', display: 'block' }} />
          <strong style={{ fontSize: '1.1rem', color: 'var(--ink)', display: 'block', marginBottom: '8px' }}>ยังไม่มีข้อเสนอ</strong>
          <span style={{ color: 'var(--muted)', display: 'block' }}>สร้างแคมเปญแรกของคุณเพื่อเริ่มรับ Affiliate Commission</span>
        </div>
      </div>
    </div>
  );
};

export default ProductOffers;
