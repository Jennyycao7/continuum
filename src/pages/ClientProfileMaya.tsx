import React, { useState } from 'react';
import '../App.css'; 
import { Link } from 'react-router-dom';

const tabData = [
  { name: 'Profile' },
  { name: 'Session Summaries' },
  { name: 'Daisy Insights' },
  { name: 'Goals & Next Steps' },
];

const profileTable = (
  <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 24 }}>
    <thead>
      <tr>
        <th style={{ textAlign: 'left', fontWeight: 700, fontSize: '1.08rem', padding: '8px 12px', borderBottom: '2px solid #eee' }}>Tab Name</th>
        <th style={{ textAlign: 'left', fontWeight: 700, fontSize: '1.08rem', padding: '8px 12px', borderBottom: '2px solid #eee' }}>Content</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style={{ fontWeight: 600, padding: '12px 12px', borderBottom: '1px solid #eee' }}>Profile</td>
        <td style={{ padding: '12px 12px', borderBottom: '1px solid #eee' }}>Client photo, demographics, diagnosis, risk level, preferences, sensitivities</td>
      </tr>
      <tr>
        <td style={{ fontWeight: 600, padding: '12px 12px', borderBottom: '1px solid #eee' }}>Session Summaries</td>
        <td style={{ padding: '12px 12px', borderBottom: '1px solid #eee' }}>List of dated notes with filters (e.g., "relationship", "trauma", etc.)</td>
      </tr>
      <tr>
        <td style={{ fontWeight: 600, padding: '12px 12px', borderBottom: '1px solid #eee' }}>Daisy Insights</td>
        <td style={{ padding: '12px 12px', borderBottom: '1px solid #eee' }}>Quotes + timestamps + tags (e.g., "cognitive distortion", "attachment")</td>
      </tr>
      <tr>
        <td style={{ fontWeight: 600, padding: '12px 12px' }}>Goals & Next Steps</td>
        <td style={{ padding: '12px 12px' }}>Long- and short-term goals, progress meter, planned interventions</td>
      </tr>
    </tbody>
  </table>
);

const tabContent = [
  profileTable,
  <div style={{ marginTop: 32 }}>Session Summaries content goes here.</div>,
  <div style={{ marginTop: 32 }}>Daisy Insights content goes here.</div>,
  <div style={{ marginTop: 32 }}>Goals & Next Steps content goes here.</div>,
];

const tabColors = [
  '#b28fce',
  '#f7b267',
  '#7ec4cf',
  '#b3c7e6',
];

const ClientProfileMaya = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="crm-root" style={{ display: 'flex', width: '100vw', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside className="crm-sidebar">
        <Link to="/" className="crm-sidebar-icon">🏠</Link>
        <div className="crm-sidebar-icon">📅</div>
        <div className="crm-sidebar-icon">📁</div>
        <div className="crm-sidebar-icon">💬</div>
        <div className="crm-sidebar-icon">📊</div>
        <div className="crm-sidebar-icon">📝</div>
        <div className="crm-sidebar-icon">⚙️</div>
        <div className="crm-sidebar-icon">↩️</div>
      </aside>
      {/* Main Content */}
      <main className="crm-main" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', width: 'auto', maxWidth: 'none', margin: 0, padding: 0, background: '#f6f8fb' }}>
        <div style={{ width: '100%', maxWidth: 1400, margin: '0 auto' }}>
          <header className="crm-topbar" style={{ width: '100%', maxWidth: 'none', margin: 0, padding: '24px 36px 12px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', overflow: 'visible' }}>
            <h2 style={{ flexShrink: 0 }}>Maya Lin's Profile</h2>
            <input className="crm-search" placeholder="Search..." style={{ flex: 1, minWidth: 0, margin: '0 24px' }} />
            <div className="crm-topbar-actions" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 16 }}>
              <button title="Add">＋</button>
              <button title="Messages">✉️</button>
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="crm-profile-pic" style={{ width: 38, height: 38, borderRadius: '50%', border: '2px solid #b3c7e6', objectFit: 'cover' }} />
            </div>
          </header>
          {/* Tab Bar */}
          <nav style={{ display: 'flex', gap: 0, borderBottom: '2px solid #e0e7ef', background: '#f6f8fb', paddingLeft: 0, paddingTop: 8, width: '100%', maxWidth: 'none' }}>
            {tabData.map((tab, idx) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(idx)}
                style={{
                  border: 'none',
                  outline: 'none',
                  background: activeTab === idx ? tabColors[idx] : '#e7eaf6',
                  color: activeTab === idx ? '#fff' : '#5a6bb2',
                  fontWeight: 600,
                  fontSize: '1.08rem',
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  padding: '10px 32px',
                  marginRight: 8,
                  marginBottom: -2,
                  boxShadow: activeTab === idx ? '0 2px 8px #b3c7e655' : 'none',
                  cursor: 'pointer',
                  borderBottom: activeTab === idx ? '2px solid #f6f8fb' : '2px solid #e0e7ef',
                  transition: 'background 0.18s, color 0.18s',
                }}
              >
                {tab.name}
              </button>
            ))}
          </nav>
          {/* Tab Content */}
          <div style={{ padding: '32px 36px', width: '100%', maxWidth: 'none', textAlign: 'left' }}>
            {tabContent[activeTab]}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientProfileMaya;