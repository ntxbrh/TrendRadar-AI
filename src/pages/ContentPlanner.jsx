import React from 'react';
import { CalendarDays, Plus, MoreHorizontal } from 'lucide-react';

const ContentPlanner = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>Affiliate Content Planner</h1>
          <p>วางแผนตารางการทำคอนเทนต์ (Content Calendar) และติดตามสถานะงาน</p>
        </div>
        <div className="header-actions">
          <button className="primary-button" type="button">
            <Plus size={15} /> เพิ่มงานใหม่
          </button>
        </div>
      </section>

      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        {/* Column: To Do */}
        <div className="panel" style={{ background: 'var(--surface-soft)' }}>
          <div className="panel-header">
            <h2>📝 รอถ่ายทำ (To Do)</h2>
            <span className="summary-badge">2</span>
          </div>
          <div className="rank-list" style={{ marginTop: '12px' }}>
            <div className="opportunity-group blue" style={{ background: 'var(--surface)', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="product-category-chip">TikTok</span>
                <MoreHorizontal size={16} color="var(--muted)" />
              </div>
              <h3 style={{ margin: '8px 0' }}>รีวิวหูฟังไร้สายใส่วิ่ง</h3>
              <div>
                <span><CalendarDays size={12} style={{ display: 'inline', marginRight: '4px' }}/> กำหนดส่ง: 10 ก.ค.</span>
              </div>
            </div>

            <div className="opportunity-group green" style={{ background: 'var(--surface)', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="product-category-chip">Facebook Reels</span>
                <MoreHorizontal size={16} color="var(--muted)" />
              </div>
              <h3 style={{ margin: '8px 0' }}>ป้ายยาวิตามินซี 1000mg</h3>
              <div>
                <span><CalendarDays size={12} style={{ display: 'inline', marginRight: '4px' }}/> กำหนดส่ง: 12 ก.ค.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column: In Progress */}
        <div className="panel" style={{ background: 'var(--surface-soft)' }}>
          <div className="panel-header">
            <h2>✂️ กำลังตัดต่อ (In Progress)</h2>
            <span className="summary-badge">1</span>
          </div>
          <div className="rank-list" style={{ marginTop: '12px' }}>
            <div className="opportunity-group amber" style={{ background: 'var(--surface)', borderLeft: '3px solid var(--amber)', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="product-category-chip">TikTok</span>
                <MoreHorizontal size={16} color="var(--muted)" />
              </div>
              <h3 style={{ margin: '8px 0' }}>เซรั่มลดผมร่วง (คลิป 1 นาที)</h3>
              <div>
                <span><CalendarDays size={12} style={{ display: 'inline', marginRight: '4px' }}/> กำหนดส่ง: วันนี้</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column: Done */}
        <div className="panel" style={{ background: 'var(--surface-soft)' }}>
          <div className="panel-header">
            <h2>✅ โพสต์แล้ว (Done)</h2>
            <span className="summary-badge">1</span>
          </div>
          <div className="rank-list" style={{ marginTop: '12px', opacity: 0.7 }}>
            <div className="opportunity-group slate" style={{ background: 'var(--surface)', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="product-category-chip">Shopee Video</span>
                <MoreHorizontal size={16} color="var(--muted)" />
              </div>
              <h3 style={{ margin: '8px 0', textDecoration: 'line-through' }}>เคสโทรศัพท์สุดคิ้วท์</h3>
              <div>
                <span style={{ color: 'var(--green)' }}>โพสต์เมื่อ: 2 ก.ค.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPlanner;
