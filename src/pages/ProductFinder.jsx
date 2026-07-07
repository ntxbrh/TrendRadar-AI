import React from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown, CheckSquare, TrendingUp, TrendingDown, Star } from 'lucide-react';

const mockProducts = [
  { id: 1, name: 'เซรั่มบำรุงผม ลดผมร่วง สูตรแพทย์ (ขวดใหญ่ 150ml)', category: 'ความงาม', price: 290, sales: '12.5k', trend: '+45%', trendUp: true, rating: 4.8 },
  { id: 2, name: 'หูฟังไร้สาย Bluetooth 5.3 ตัดเสียงรบกวน (ANC)', category: 'อิเล็กทรอนิกส์', price: 450, sales: '8.2k', trend: '+20%', trendUp: true, rating: 4.5 },
  { id: 3, name: 'กระเป๋าสะพายข้าง มินิมอล จุของได้เยอะ สไตล์เกาหลี', category: 'แฟชั่น', price: 150, sales: '15k', trend: '+12%', trendUp: true, rating: 4.9 },
  { id: 4, name: 'วิตามินซี 1000mg ผสมซิงค์ ช่วยเรื่องภูมิคุ้มกันผิวใส', category: 'อาหารเสริม', price: 199, sales: '5.4k', trend: '-5%', trendUp: false, rating: 4.7 },
  { id: 5, name: 'เคสโทรศัพท์ กันกระแทก ขอบนิ่ม ไม่ดันฟิล์ม', category: 'อุปกรณ์มือถือ', price: 89, sales: '20k+', trend: '+80%', trendUp: true, rating: 4.6 },
  { id: 6, name: 'ครีมกันแดดเนื้อน้ำ ซึมไว ไม่วอก SPF50+ PA++++', category: 'ความงาม', price: 350, sales: '45k', trend: '+120%', trendUp: true, rating: 4.9 },
  { id: 7, name: 'ไฟไลฟ์สด Ring Light 12 นิ้ว ขาตั้งสูง 2 เมตร', category: 'อิเล็กทรอนิกส์', price: 299, sales: '3.1k', trend: '+5%', trendUp: true, rating: 4.4 },
  { id: 8, name: 'คอลลาเจนไดเปปไทด์ นำเข้าจากญี่ปุ่น ชงง่ายไม่คาว', category: 'อาหารเสริม', price: 590, sales: '1.2k', trend: '-15%', trendUp: false, rating: 4.5 },
  { id: 9, name: 'รองเท้าผ้าใบผู้หญิง ทรงสปอร์ต พื้นนิ่ม ใส่สบาย', category: 'แฟชั่น', price: 250, sales: '8.8k', trend: '+35%', trendUp: true, rating: 4.7 },
  { id: 10, name: 'พาวเวอร์แบงค์ 20000mAh ชาร์จเร็ว 22.5W มีสายในตัว', category: 'อุปกรณ์มือถือ', price: 490, sales: '18k', trend: '+60%', trendUp: true, rating: 4.8 },
  { id: 11, name: 'เครื่องดูดฝุ่นไร้สาย แรงดูดสูง น้ำหนักเบา ถูพื้นได้', category: 'เครื่องใช้ไฟฟ้า', price: 890, sales: '4.5k', trend: '+25%', trendUp: true, rating: 4.6 },
  { id: 12, name: 'ไม้แขวนเสื้อ พลาสติกหนา ไม่ย้วย แพ็ค 10 ชิ้น', category: 'ของใช้ในบ้าน', price: 45, sales: '50k+', trend: '-2%', trendUp: false, rating: 4.9 },
  { id: 13, name: 'ลิปสติกเนื้อมท ติดทน ไม่ติดแมสก์ กันน้ำ', category: 'ความงาม', price: 129, sales: '22k', trend: '+85%', trendUp: true, rating: 4.8 },
  { id: 14, name: 'กล้องวงจรปิด Wi-Fi หมุนได้ 360 องศา ดูผ่านมือถือ', category: 'อิเล็กทรอนิกส์', price: 399, sales: '6.7k', trend: '+18%', trendUp: true, rating: 4.5 },
  { id: 15, name: 'ผงซักฟอก สูตรเข้มข้น ขจัดคราบฝังลึก กลิ่นหอม', category: 'ของใช้ในบ้าน', price: 89, sales: '11k', trend: '+8%', trendUp: true, rating: 4.7 },
  { id: 16, name: 'เวย์โปรตีน ไอโซเลท สร้างกล้ามเนื้อ ลดไขมัน รสช็อกโกแลต', category: 'อาหารเสริม', price: 990, sales: '2.5k', trend: '+40%', trendUp: true, rating: 4.8 },
  { id: 17, name: 'เสื้อยืด โอเวอร์ไซส์ สกรีนลายกราฟิก ผ้าคอตตอน', category: 'แฟชั่น', price: 120, sales: '30k', trend: '+55%', trendUp: true, rating: 4.6 },
  { id: 18, name: 'ฟิล์มกระจกนิรภัย เต็มจอ ป้องกันรอยขีดข่วน', category: 'อุปกรณ์มือถือ', price: 50, sales: '100k+', trend: '-10%', trendUp: false, rating: 4.7 },
  { id: 19, name: 'น้ำหอม กลิ่นแป้งเด็ก หอมละมุน ติดทนนาน 8 ชม.', category: 'ความงาม', price: 199, sales: '14k', trend: '+65%', trendUp: true, rating: 4.9 },
  { id: 20, name: 'พัดลมพกพา ชาร์จ USB ปรับแรงลมได้ 3 ระดับ', category: 'อิเล็กทรอนิกส์', price: 150, sales: '9.2k', trend: '+15%', trendUp: true, rating: 4.4 },
];

const ProductFinder = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>ค้นหาโอกาสสินค้า</h1>
          <p>สแกนและวิเคราะห์หาสินค้าขายดี ที่กำลังเป็นกระแสในตลาด</p>
        </div>
        <div className="header-actions">
          <button className="primary-button" type="button">
            <SlidersHorizontal size={15} strokeWidth={2} />
            ตัวกรองขั้นสูง
          </button>
        </div>
      </section>

      <div className="finder-layout">
        <div className="finder-panel panel">
          <div className="finder-toolbar">
            <div className="finder-search">
              <Search size={16} />
              <input placeholder="ค้นหาชื่อสินค้า หมวดหมู่ หรือแบรนด์..." />
            </div>
            
            <div className="table-sort-control">
              <span>จัดเรียงตาม:</span>
              <select>
                <option>ยอดขายสูงสุด</option>
                <option>อัตราเติบโตสูงสุด</option>
              </select>
            </div>
          </div>

          <div className="filter-row">
            <button className="filter-chip selected">ทั้งหมด (245k)</button>
            <button className="filter-chip">ความงาม (50k)</button>
            <button className="filter-chip">อาหารเสริม (30k)</button>
            <button className="filter-chip">อิเล็กทรอนิกส์ (45k)</button>
          </div>

          <div className="finder-state-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckSquare size={16} color="var(--blue)" />
              <span>กำลังแสดงผล <strong>100 สินค้า</strong> ที่ตรงกับเงื่อนไขการค้นหา</span>
            </div>
          </div>

          <div className="table-scroll">
            <table className="finder-table opportunity-table">
              <thead>
                <tr>
                  <th></th>
                  <th className="image-col">รูปภาพ</th>
                  <th className="name-col">สินค้า / หมวดหมู่</th>
                  <th className="price-col">ราคา</th>
                  <th className="score-col">ยอดขาย</th>
                  <th className="signal-col">เทรนด์</th>
                  <th className="rating-col">เรตติ้ง</th>
                  <th className="action-col">จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {mockProducts.map((p) => (
                  <tr key={p.id}>
                    <td><input type="checkbox" className="check-tile" style={{ minHeight: 'auto', padding: 0 }} /></td>
                    <td>
                      <div className="product-thumbnail compact">
                        <img src={`https://picsum.photos/seed/${p.id}/100/100`} alt={p.name} />
                      </div>
                    </td>
                    <td>
                      <div className="product-cell">
                        <strong>{p.name}</strong>
                        <span className="product-category-chip">{p.category}</span>
                      </div>
                    </td>
                    <td>฿{p.price}</td>
                    <td><strong>{p.sales}</strong></td>
                    <td>
                      <div className={`score-pill ${p.trendUp ? 'green' : 'amber'}`}>
                        {p.trendUp ? <TrendingUp size={12} style={{marginRight: 4}}/> : <TrendingDown size={12} style={{marginRight: 4}}/>}
                        {p.trend}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: 700 }}>
                        <Star size={12} fill="currentColor" /> {p.rating}
                      </div>
                    </td>
                    <td>
                      <button className="inline-action icon-only">
                        <ChevronDown size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="table-footer">
            <div className="pager">
              <button disabled>«</button>
              <button disabled>‹</button>
              <span>1 จาก 50</span>
              <button>›</button>
              <button>»</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFinder;
