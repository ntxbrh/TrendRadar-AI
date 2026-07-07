import React from 'react';
import { Eye, Heart, MessageCircle, Share2, PlayCircle, Download } from 'lucide-react';

const mockPosts = [
  { id: 1, platform: 'TikTok', title: 'รีวิวเซรั่มผมร่วง 1 เดือน', views: '125k', likes: '12k', comments: 450, shares: 1200, conversion: '3.2%' },
  { id: 2, platform: 'Reels', title: 'How to เลือกหูฟังออกกำลังกาย', views: '45k', likes: '3k', comments: 89, shares: 210, conversion: '1.5%' },
  { id: 3, platform: 'Shorts', title: 'กระเป๋าใบโปรด จุของได้เยอะมาก', views: '89k', likes: '8.5k', comments: 320, shares: 540, conversion: '4.8%' },
  { id: 4, platform: 'TikTok', title: 'ป้ายยาวิตามินซี ตัวช่วยผิวใส', views: '210k', likes: '25k', comments: 1200, shares: 3500, conversion: '5.5%' },
  { id: 5, platform: 'Reels', title: 'เคสโทรศัพท์สุดอึด โยนยังไงก็ไม่แตก', views: '18k', likes: '1.2k', comments: 45, shares: 80, conversion: '0.8%' },
  { id: 6, platform: 'Shorts', title: 'จัดโต๊ะคอม งบหลักร้อย', views: '350k', likes: '45k', comments: 2800, shares: 8900, conversion: '6.2%' },
  { id: 7, platform: 'TikTok', title: 'กันแดดตัวเด็ด หน้าไม่เยิ้ม', views: '75k', likes: '6.8k', comments: 210, shares: 450, conversion: '2.8%' },
  { id: 8, platform: 'Reels', title: 'แจกพิกัด เสื้อยืดโอเวอร์ไซส์', views: '55k', likes: '4.5k', comments: 150, shares: 320, conversion: '2.1%' },
  { id: 9, platform: 'Shorts', title: 'รีวิวรองเท้าวิ่ง คู่ใจมือใหม่', views: '92k', likes: '9.1k', comments: 410, shares: 670, conversion: '3.9%' },
  { id: 10, platform: 'TikTok', title: 'ทริคทำผมลอนง่ายๆ ด้วยเครื่องม้วนผม', views: '150k', likes: '18k', comments: 850, shares: 2100, conversion: '4.5%' },
];

const ContentTracker = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>Content Tracker</h1>
          <p>ติดตามประสิทธิภาพของคอนเทนต์ที่ใช้ขายสินค้า (Selling Content Performance)</p>
        </div>
        <div className="header-actions">
          <button className="export-button" type="button">
            <Download size={15} /> ส่งออกรายงาน
          </button>
        </div>
      </section>

      <div className="signal-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginBottom: '20px' }}>
        <div className="signal-card blue">
          <div className="metric-icon"><Eye size={20} /></div>
          <div>
            <small>ยอดวิวรวม (Total Views)</small>
            <strong>259k</strong>
            <em className="green">↑ +15% จากสัปดาห์ที่แล้ว</em>
          </div>
        </div>
        <div className="signal-card green">
          <div className="metric-icon"><Heart size={20} /></div>
          <div>
            <small>Engagement Rate เฉลี่ย</small>
            <strong>8.4%</strong>
            <em className="green">↑ สูงกว่าเกณฑ์มาตรฐาน</em>
          </div>
        </div>
        <div className="signal-card amber">
          <div className="metric-icon"><Share2 size={20} /></div>
          <div>
            <small>Conversion Rate คาดการณ์</small>
            <strong>3.1%</strong>
            <em className="red">↓ -0.5% แนะนำให้ปรับ Hook</em>
          </div>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="table-action-strip">
          <span>พบ 3 คอนเทนต์ที่ติดตามอยู่</span>
          <div className="table-sort-control">
            <span>จัดเรียง:</span>
            <select>
              <option>ยอดวิวสูงสุด</option>
              <option>Conversion สูงสุด</option>
            </select>
          </div>
        </div>
        <div className="table-scroll">
          <table className="opportunity-table">
            <thead>
              <tr>
                <th className="image-col">คลิป</th>
                <th className="name-col">คอนเทนต์ (Content)</th>
                <th className="platform-col" style={{ width: '100px' }}>แพลตฟอร์ม</th>
                <th className="score-col" style={{ width: '100px' }}>ยอดวิว <Eye size={12} style={{display:'inline'}}/></th>
                <th className="competition-col" style={{ width: '200px' }}>เอนเกจเมนต์</th>
                <th className="potential-col" style={{ width: '100px' }}>Conversion</th>
              </tr>
            </thead>
            <tbody>
              {mockPosts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <div className="product-thumbnail drawer">
                      <PlayCircle size={24} />
                    </div>
                  </td>
                  <td>
                    <div className="product-cell">
                      <strong>{post.title}</strong>
                      <small>โพสต์เมื่อ: 2 วันที่แล้ว</small>
                    </div>
                  </td>
                  <td>
                    <span className="product-category-chip">{post.platform}</span>
                  </td>
                  <td><strong>{post.views}</strong></td>
                  <td>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 700 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Heart size={14}/> {post.likes}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MessageCircle size={14}/> {post.comments}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Share2 size={14}/> {post.shares}</span>
                    </div>
                  </td>
                  <td>
                    <strong className="potential high">{post.conversion}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ContentTracker;
