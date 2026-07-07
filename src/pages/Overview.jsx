import React from 'react';
import { PackageSearch, Activity, TrendingUp, UsersRound } from 'lucide-react';

const Overview = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>ภาพรวมเรดาร์</h1>
          <p>Shopee Feed + Meta Affiliate Radar</p>
        </div>
        <div className="header-actions">
          <button className="secondary-button" type="button">Upload CSV</button>
          <button className="primary-button" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play" style={{ marginRight: '6px', display: 'inline' }}><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
            Scan Shopee Feed
          </button>
        </div>
      </section>

      <div className="dashboard-grid">
        <div className="main-stack">
          <div className="today-signal">
            <div className="radar-visual">
              <i></i><i></i><i></i>
              <span className="radar-dot main"></span>
              <span className="radar-dot side"></span>
            </div>
            <div className="today-signal-copy">
              <p>LIVE RADAR</p>
              <h2>เรดาร์กำลังทำงาน</h2>
              <span>ระบบกำลังติดตามความเคลื่อนไหวของสินค้า 12,450 รายการ พร้อมประเมินยอดขายแบบเรียลไทม์</span>
              <div className="today-actions">
                <button className="primary-button">ดูรายงานล่าสุด</button>
              </div>
            </div>
          </div>
          
          <div className="signal-grid">
            <div className="signal-card blue">
              <div className="metric-icon"><PackageSearch size={20} /></div>
              <div>
                <small>สินค้าใหม่วันนี้</small>
                <strong>342</strong>
                <em className="green">↑ +12%</em>
              </div>
            </div>
            <div className="signal-card green">
              <div className="metric-icon"><Activity size={20} /></div>
              <div>
                <small>ความเคลื่อนไหว</small>
                <strong>8.4k</strong>
                <em className="green">↑ สูงมาก</em>
              </div>
            </div>
          </div>
        </div>

        <div className="overview-stack">
          <div className="panel rank-panel">
            <div className="panel-header compact">
              <h2>Top 5 หมวดหมู่เติบโตสูงสุด</h2>
              <a href="#">ดูทั้งหมด</a>
            </div>
            <div className="rank-list" style={{ marginTop: '12px' }}>
              <div className="rank-row">
                <span>1</span>
                <strong>ความงามและของใช้ส่วนตัว</strong>
                <small>+45%</small>
                <i><b style={{ width: '85%' }}></b></i>
                <mark>12M</mark>
              </div>
              <div className="rank-row">
                <span>2</span>
                <strong>อาหารเสริม</strong>
                <small>+32%</small>
                <i><b style={{ width: '65%' }}></b></i>
                <mark>8.5M</mark>
              </div>
              <div className="rank-row">
                <span>3</span>
                <strong>อุปกรณ์อิเล็กทรอนิกส์</strong>
                <small>+18%</small>
                <i><b style={{ width: '45%' }}></b></i>
                <mark>5.2M</mark>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
