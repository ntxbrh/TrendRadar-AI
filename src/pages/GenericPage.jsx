import React from 'react';
import { Settings, FileText, BookOpen, Send, Database } from 'lucide-react';

const icons = {
  'reports': <FileText size={24} color="var(--blue)" style={{ margin: '0 auto 12px', display: 'block' }} />,
  'outreach': <Send size={24} color="var(--blue)" style={{ margin: '0 auto 12px', display: 'block' }} />,
  'settings': <Settings size={24} color="var(--blue)" style={{ margin: '0 auto 12px', display: 'block' }} />,
  'guide': <BookOpen size={24} color="var(--blue)" style={{ margin: '0 auto 12px', display: 'block' }} />,
  'data': <Database size={24} color="var(--blue)" style={{ margin: '0 auto 12px', display: 'block' }} />,
};

const GenericPage = ({ title, description, iconKey }) => {
  return (
    <div className="workspace-inner">
      <section className="command-header">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <div className="panel empty-state-panel">
        <div className="empty-state">
          {icons[iconKey] || icons['guide']}
          <strong style={{ fontSize: '1.1rem', color: 'var(--ink)', display: 'block', marginBottom: '8px' }}>กำลังพัฒนาระบบ</strong>
          <span style={{ color: 'var(--muted)', display: 'block' }}>หน้านี้กำลังอยู่ในช่วงการพัฒนาและเชื่อมต่อฐานข้อมูล กรุณารอติดตามอัปเดต</span>
        </div>
      </div>
    </div>
  );
};

export default GenericPage;
