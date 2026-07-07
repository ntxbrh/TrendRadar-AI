import React from 'react';
import { Box, Trash2, ShoppingCart, TrendingUp } from 'lucide-react';

const savedItems = [
  { id: 1, name: 'เซรั่มบำรุงผม ลดผมร่วง สูตรแพทย์ (ขวดใหญ่ 150ml)', category: 'ความงาม', price: 290, addedAt: '2 วันที่แล้ว', platform: 'Shopee', trend: '+45%', trendUp: true },
  { id: 2, name: 'หูฟังไร้สาย Bluetooth 5.3 ตัดเสียงรบกวน (ANC)', category: 'อิเล็กทรอนิกส์', price: 450, addedAt: '5 วันที่แล้ว', platform: 'Lazada', trend: '+20%', trendUp: true },
  { id: 3, name: 'เคสโทรศัพท์ กันกระแทก ขอบนิ่ม ไม่ดันฟิล์ม', category: 'อุปกรณ์มือถือ', price: 89, addedAt: '1 สัปดาห์ที่แล้ว', platform: 'TikTok Shop', trend: '-5%', trendUp: false },
  { id: 4, name: 'ครีมกันแดดเนื้อน้ำ ซึมไว ไม่วอก SPF50+ PA++++', category: 'ความงาม', price: 350, addedAt: '1 วันที่แล้ว', platform: 'Shopee', trend: '+120%', trendUp: true },
  { id: 5, name: 'ไฟไลฟ์สด Ring Light 12 นิ้ว ขาตั้งสูง 2 เมตร', category: 'อิเล็กทรอนิกส์', price: 299, addedAt: '3 วันที่แล้ว', platform: 'Lazada', trend: '+5%', trendUp: true },
  { id: 6, name: 'คอลลาเจนไดเปปไทด์ นำเข้าจากญี่ปุ่น ชงง่ายไม่คาว', category: 'อาหารเสริม', price: 590, addedAt: '4 วันที่แล้ว', platform: 'Shopee', trend: '-15%', trendUp: false },
  { id: 7, name: 'รองเท้าผ้าใบผู้หญิง ทรงสปอร์ต พื้นนิ่ม ใส่สบาย', category: 'แฟชั่น', price: 250, addedAt: '1 สัปดาห์ที่แล้ว', platform: 'TikTok Shop', trend: '+35%', trendUp: true },
  { id: 8, name: 'พาวเวอร์แบงค์ 20000mAh ชาร์จเร็ว 22.5W', category: 'อุปกรณ์มือถือ', price: 490, addedAt: '2 สัปดาห์ที่แล้ว', platform: 'Shopee', trend: '+60%', trendUp: true },
];

const SavedProducts = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>สินค้าที่บันทึกไว้</h1>
          <p>จัดการและติดตามสินค้าที่คุณสนใจ เพื่อนำไปวิเคราะห์ต่อ</p>
        </div>
      </section>

      <div className="opportunity-board">
        <div className="opportunity-groups">
          {savedItems.map((item) => (
            <div key={item.id} className={`opportunity-group ${item.trendUp ? 'blue' : 'amber'}`}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div className="product-thumbnail">
                  <img src={`https://picsum.photos/seed/${item.id + 10}/100/100`} alt={item.name} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>{item.name}</h3>
                  <span className="product-category-chip" style={{ marginTop: '4px' }}>{item.platform}</span>
                </div>
              </div>

              <div className="opportunity-row">
                <div style={{ flex: 1 }}>
                  <small>ราคาปัจจุบัน</small>
                  <strong>฿{item.price}</strong>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <small>เทรนด์</small>
                  <em>{item.trendUp ? '📈' : '📉'} {item.trend}</em>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                <button className="primary-button" style={{ flex: 1, minHeight: '32px' }}>
                  <ShoppingCart size={14} /> วิเคราะห์คู่แข่ง
                </button>
                <button className="secondary-button" style={{ padding: '0 8px', minHeight: '32px' }} title="ลบออกจากรายการ">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SavedProducts;
