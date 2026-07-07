import React from 'react';
import { Store, UsersRound, BarChart3 } from 'lucide-react';

const topStores = [
  { rank: 1, name: 'BeautyOfficial.th', type: 'ร้านค้า (Mall)', share: 24, sales: '1.2M' },
  { rank: 2, name: 'Gadget_Zone', type: 'ร้านค้าแนะนำ', share: 18, sales: '850k' },
  { rank: 3, name: 'Kru_A_Review (Creator)', type: 'ครีเอเตอร์', share: 12, sales: '600k' },
  { rank: 4, name: 'Home_Minimal', type: 'ร้านค้าทั่วไป', share: 9, sales: '420k' },
  { rank: 5, name: 'TechPro_Shop', type: 'ร้านค้า (Mall)', share: 8, sales: '380k' },
  { rank: 6, name: 'Mommy_Review', type: 'ครีเอเตอร์', share: 7, sales: '340k' },
  { rank: 7, name: 'HealthyLife', type: 'ร้านค้าแนะนำ', share: 6, sales: '290k' },
  { rank: 8, name: 'Fashion_Seoul', type: 'ร้านค้าทั่วไป', share: 5, sales: '250k' },
  { rank: 9, name: 'Nong_Nee_MakeUp', type: 'ครีเอเตอร์', share: 4, sales: '180k' },
  { rank: 10, name: 'SmartHome_TH', type: 'ร้านค้า (Mall)', share: 4, sales: '150k' },
];

const MarketDensity = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>ตลาด / ร้าน / ครีเอเตอร์</h1>
          <p>วิเคราะห์ความหนาแน่นของตลาด ส่วนแบ่งการขาย และคู่แข่งหลัก</p>
        </div>
      </section>

      <div className="dashboard-grid">
        <div className="main-stack">
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>ส่วนแบ่งการตลาด (Market Share)</h2>
                <p>เปรียบเทียบระหว่าง ร้านค้าทางการ vs ครีเอเตอร์</p>
              </div>
              <div className="chart-switcher">
                <button className="selected">แท่ง (Bar)</button>
                <button>วงกลม (Pie)</button>
              </div>
            </div>
            
            <div className="matrix-panel bar">
              <div className="bar-chart" style={{ display: 'grid' }}>
                <div className="bar-chart-row">
                  <span>ร้านค้า Official / Mall</span>
                  <i><b className="blue" style={{ width: '45%' }}></b></i>
                  <strong>45%</strong>
                </div>
                <div className="bar-chart-row">
                  <span>ครีเอเตอร์ (Affiliate)</span>
                  <i><b className="green" style={{ width: '35%' }}></b></i>
                  <strong>35%</strong>
                </div>
                <div className="bar-chart-row">
                  <span>ร้านค้าทั่วไป</span>
                  <i><b className="amber" style={{ width: '20%' }}></b></i>
                  <strong>20%</strong>
                </div>
              </div>
            </div>
          </div>
          
          <div className="signal-grid">
            <div className="signal-card blue">
              <div className="metric-icon"><Store size={20} /></div>
              <div>
                <small>ร้านค้าทั้งหมด</small>
                <strong>12,450</strong>
                <em>เพิ่มขึ้น 5%</em>
              </div>
            </div>
            <div className="signal-card green">
              <div className="metric-icon"><UsersRound size={20} /></div>
              <div>
                <small>ครีเอเตอร์</small>
                <strong>3,892</strong>
                <em>เพิ่มขึ้น 12%</em>
              </div>
            </div>
          </div>
        </div>

        <div className="overview-stack">
          <div className="panel rank-panel">
            <div className="panel-header compact">
              <h2>Top 10 ยอดขายสูงสุด</h2>
              <a href="#">ดูทั้งหมด</a>
            </div>
            <div className="rank-list">
              {topStores.map((store) => (
                <div key={store.rank} className="rank-row">
                  <span>{store.rank}</span>
                  <strong>{store.name}</strong>
                  <small>{store.type}</small>
                  <i><b style={{ width: `${store.share}%` }}></b></i>
                  <mark>{store.share}%</mark>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDensity;
