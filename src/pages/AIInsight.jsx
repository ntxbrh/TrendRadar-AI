import React from 'react';
import { Sparkles, BrainCircuit, Target, ThumbsUp, AlertTriangle } from 'lucide-react';

const AIInsight = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>AI Product Insight</h1>
          <p>วิเคราะห์เชิงลึกด้วย AI เพื่อค้นหาจุดแข็ง จุดอ่อน และกลุ่มเป้าหมายที่แท้จริง</p>
        </div>
        <div className="header-actions">
          <button className="primary-button" type="button">
            <Sparkles size={15} />
            วิเคราะห์สินค้าใหม่
          </button>
        </div>
      </section>

      <div className="panel ai-panel" style={{ marginBottom: '24px' }}>
        <div className="panel-header ai-top">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="mini-icon active"><BrainCircuit size={20} /></div>
            <div>
              <h2>บทสรุปจาก AI (Executive Summary)</h2>
              <p>สำหรับสินค้า: เซรั่มบำรุงผม ลดผมร่วง</p>
            </div>
          </div>
          <div className="confidence">
            <small>AI Confidence</small>
            <strong>92%</strong>
          </div>
        </div>
        
        <div style={{ padding: '0 16px 16px', color: 'var(--ink)', fontSize: '0.82rem', lineHeight: '1.6' }}>
          สินค้า "เซรั่มบำรุงผม ลดผมร่วง" มีศักยภาพสูงมากในตลาดปัจจุบัน เนื่องจากเทรนด์การดูแลตัวเองและการแก้ปัญหาผมร่วงกำลังได้รับความสนใจสูงในกลุ่มวัยทำงาน คู่แข่งส่วนใหญ่เน้นขายราคาถูก แต่ขาดความน่าเชื่อถือ หากทำคอนเทนต์ที่เน้นผลลัพธ์ทางวิทยาศาสตร์และการรีวิวผู้ใช้จริง จะสามารถแย่งส่วนแบ่งตลาดพรีเมียมได้ง่าย
        </div>

        <div className="compliance-box">
          <AlertTriangle size={18} style={{ flex: 'none', marginTop: '2px' }} />
          <div>
            <strong>ข้อควรระวังทางกฎหมาย (Compliance Risk)</strong>
            <p>หลีกเลี่ยงการใช้คำเคลมโฆษณาเกินจริง เช่น "เห็นผล 100%", "ปลูกผมขึ้นภายใน 3 วัน" เพราะมีความเสี่ยงโดนแบนจากแพลตฟอร์ม</p>
          </div>
        </div>

        <div className="ai-action-list">
          <div className="ai-action">
            <span>✓</span>
            <div>
              <strong>เน้นคุณภาพ มากกว่าราคา</strong>
              <p>กลุ่มลูกค้ายอมจ่ายแพงเพื่อผลลัพธ์</p>
              <button>ดูตัวอย่างคอนเทนต์</button>
            </div>
          </div>
          <div className="ai-action">
            <span style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }}>🎯</span>
            <div>
              <strong>เจาะกลุ่มมนุษย์เงินเดือน</strong>
              <p>ทำโฆษณาช่วงเวลา 18:00 - 22:00 น.</p>
              <button>เปิด Ad Planner</button>
            </div>
          </div>
          <div className="ai-action">
            <span style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}>💡</span>
            <div>
              <strong>ทำ Before/After รีวิว</strong>
              <p>เป็นรูปแบบคอนเทนต์ที่มี Conversion สูงสุด</p>
            </div>
          </div>
        </div>
      </div>

      <div className="insight-grid">
        <div className="panel">
          <div className="panel-header">
            <h2><ThumbsUp size={16} style={{display:'inline', marginRight: '6px', color:'var(--green)'}}/> จุดแข็ง (Pros)</h2>
          </div>
          <div style={{ padding: '0 16px 16px', fontSize: '0.76rem', color: 'var(--muted)', lineHeight: '1.5' }}>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              <li>แก้ปัญหาที่มี Demand สูง (ผมร่วง)</li>
              <li>น้ำหนักเบา ค่าจัดส่งถูก กำไรขั้นต้นสูง</li>
              <li>ลูกค้ามีแนวโน้มซื้อซ้ำ (Recurring) หากเห็นผล</li>
            </ul>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2><Target size={16} style={{display:'inline', marginRight: '6px', color:'var(--blue)'}}/> กลุ่มเป้าหมาย</h2>
          </div>
          <div style={{ padding: '0 16px 16px', fontSize: '0.76rem', color: 'var(--muted)', lineHeight: '1.5' }}>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              <li><strong>มนุษย์เงินเดือน:</strong> อายุ 25-35 ปี ทำงานหนัก พักผ่อนน้อย</li>
              <li><strong>คุณแม่หลังคลอด:</strong> ฮอร์โมนเปลี่ยน ต้องการผลิตภัณฑ์ปลอดภัย</li>
            </ul>
          </div>
        </div>
        
        <div className="panel">
          <div className="panel-header">
            <h2><AlertTriangle size={16} style={{display:'inline', marginRight: '6px', color:'var(--amber)'}}/> จุดอ่อน / ความเสี่ยง</h2>
          </div>
          <div style={{ padding: '0 16px 16px', fontSize: '0.76rem', color: 'var(--muted)', lineHeight: '1.5' }}>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              <li>ต้องใช้เวลาเห็นผลลัพธ์ (อาจเจอรีวิวด้านลบช่วงแรก)</li>
              <li>ตลาดมีการแข่งขันสูง มีแบรนด์เจ้าตลาดอยู่แล้ว</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsight;
