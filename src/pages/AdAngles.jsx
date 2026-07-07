import React from 'react';
import { Megaphone, Copy, Wand2 } from 'lucide-react';

const angles = [
  {
    title: 'มุมแอด: ปัญหาความเครียดจากการทำงาน',
    hook: '"ทำงานหนัก พักผ่อนน้อย จนผมร่วงเต็มพื้นห้อง? อย่าปล่อยให้ความเครียดทำร้ายความมั่นใจของคุณ..."',
    body: 'บอกลาปัญหาผมร่วงด้วยเซรั่มสูตรเข้มข้นที่เข้าใจมนุษย์เงินเดือน สกัดจากธรรมชาติ 100% ซึมไว ไม่เหนียวเหนอะหนะ ใช้ได้ทุกเช้าก่อนไปทำงาน',
    callToAction: 'ทดลองใช้เลยวันนี้ รับส่วนลด 20% เฉพาะ 100 ออเดอร์แรก!',
    tags: ['มนุษย์เงินเดือน', 'ความเครียด', 'อยากเห็นผลไว'],
    color: 'blue'
  },
  {
    title: 'มุมแอด: คุณแม่หลังคลอดกังวลเรื่องสารเคมี',
    hook: '"หลังคลอดลูก ผมร่วงหนักมาก จับตรงไหนก็หลุด... แม่ๆ หลายคนกำลังเจอปัญหานี้อยู่ใช่ไหมคะ?"',
    body: 'คืนความมั่นใจให้คุณแม่ด้วยเซรั่มสูตรอ่อนโยนพิเศษ ปราศจากพาราเบนและสารเคมีอันตราย ปลอดภัยแม้ในช่วงให้นมบุตร รีวิวจากคุณแม่กว่า 1,000 คน',
    callToAction: 'โปรโมชั่นพิเศษสำหรับคุณแม่ ส่งฟรีทุกออเดอร์',
    tags: ['คุณแม่หลังคลอด', 'ปลอดภัย', 'สูตรอ่อนโยน'],
    color: 'green'
  },
  {
    title: 'มุมแอด: วัยรุ่นหน้ามัน เป็นสิวบ่อย',
    hook: '"ตื่นมาก็หน้ามันเยิ้ม สิวบุกไม่หยุด! ลองเปลี่ยนสกินแคร์มาหลายตัวก็ยังเหมือนเดิม?"',
    body: 'จบวงจรหน้ามันสิวเกิดซ้ำ ด้วยโฟมล้างหน้าสูตรลดความมันและแบคทีเรีย ทำความสะอาดล้ำลึกแต่ไม่ทำให้ผิวแห้งตึง',
    callToAction: 'กดสั่งซื้อตอนนี้ รับเจลแต้มสิวฟรี 1 หลอด!',
    tags: ['วัยรุ่น', 'ผิวมัน', 'สิวอุดตัน'],
    color: 'amber'
  },
  {
    title: 'มุมแอด: สายรักสุขภาพ ไม่มีเวลาออกกำลังกาย',
    hook: '"อยากหุ่นดี แต่ไม่มีเวลาไปยิม? ให้ตัวช่วยนี้จัดการแทนคุณ..."',
    body: 'เวย์โปรตีนไอโซเลทพร้อมดื่ม รสช็อกโกแลตอร่อย ดื่มง่าย อิ่มท้องนาน ช่วยสร้างกล้ามเนื้อแม้มีเวลาน้อย',
    callToAction: 'โปรแพ็คคู่สุดคุ้ม คลิกเลยก่อนของหมด',
    tags: ['คนทำงาน', 'ไม่มีเวลา', 'อยากหุ่นดี'],
    color: 'blue'
  },
  {
    title: 'มุมแอด: ผู้ใหญ่วัย 50+ ปวดเข่า ปวดข้อ',
    hook: '"เดินขึ้นบันไดก็ปวด ลุกนั่งก็โอย... อย่าปล่อยให้อายุพรากความอิสระในการใช้ชีวิตไป"',
    body: 'คอลลาเจนไทป์ทูสูตรสำหรับข้อเข่าโดยเฉพาะ ดูดซึมไว ช่วยบำรุงน้ำหล่อเลี้ยงข้อต่อ ทานง่ายไม่คาว',
    callToAction: 'ซื้อ 2 แถม 1 ด่วน! ของแถมมีจำนวนจำกัด',
    tags: ['ผู้สูงอายุ', 'ปวดเข่า', 'คอลลาเจน'],
    color: 'slate'
  },
  {
    title: 'มุมแอด: สายแต่งห้องมินิมอล',
    hook: '"ห้องดูรก ไม่น่านอน? เปลี่ยนห้องนอนให้เป็นคาเฟ่เกาหลีง่ายๆ ด้วยงบหลักร้อย!"',
    body: 'โคมไฟตั้งโต๊ะสไตล์มินิมอล แสงวอร์มไวท์ละมุนตา ดีไซน์เรียบหรู เข้ากับห้องทุกสไตล์ ถ่ายรูปมุมไหนก็สวย',
    callToAction: 'ใส่โค้ด MINIMAL20 รับส่วนลดเพิ่มทันที',
    tags: ['แต่งบ้าน', 'มินิมอล', 'คาเฟ่'],
    color: 'green'
  }
];

const AdAngles = () => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>วิเคราะห์มุมแอด (Ad Angles)</h1>
          <p>สร้างไอเดียคอนเทนต์และข้อความโฆษณา (Copy) ดึงดูดกลุ่มเป้าหมายที่แตกต่างกัน</p>
        </div>
        <div className="header-actions">
          <button className="primary-button" type="button">
            <Wand2 size={15} />
            สร้างไอเดียใหม่
          </button>
        </div>
      </section>

      <div className="opportunity-board">
        <div className="opportunity-groups" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          {angles.map((angle, index) => (
            <div key={index} className={`opportunity-group ${angle.color}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Megaphone size={18} />
                <h3>{angle.title}</h3>
              </div>
              
              <div className="opportunity-row">
                <strong style={{ minWidth: '60px' }}>📍 Hook</strong>
                <div>
                  <em style={{ whiteSpace: 'normal', display: 'inline' }}>{angle.hook}</em>
                </div>
              </div>

              <div className="opportunity-row muted">
                <strong style={{ minWidth: '60px' }}>📝 Body</strong>
                <div>
                  <small style={{ fontSize: '0.72rem', color: 'var(--ink)', marginTop: 0 }}>{angle.body}</small>
                </div>
              </div>

              <div className="opportunity-row">
                <strong style={{ minWidth: '60px' }}>👉 CTA</strong>
                <div>
                  <strong style={{ color: 'var(--blue)' }}>{angle.callToAction}</strong>
                </div>
              </div>

              <div className="chip-grid" style={{ padding: '8px 0 0' }}>
                {angle.tags.map(t => (
                  <span key={t} className="chip">#{t}</span>
                ))}
              </div>

              <button className="secondary-button" style={{ marginTop: '8px', alignSelf: 'flex-start' }}>
                <Copy size={14} /> คัดลอกข้อความ
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdAngles;
