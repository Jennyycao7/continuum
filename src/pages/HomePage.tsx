import '../App.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const affirmations = [
    'I release what I cannot control and focus on what I can.',
    'Progress, not perfection.',
    'I am present and grounded today.',
    'I am making a difference, one session at a time.'
  ];
  
  const clients = [
    { name: 'Emily', avatar: 'https://randomuser.me/api/portraits/men/31.jpg', risk: 'high' },
    { name: 'Maya', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', risk: 'medium' },
    { name: 'Ethan', avatar: 'https://randomuser.me/api/portraits/men/45.jpg', risk: 'low' },
    { name: 'Sarah', avatar: 'https://randomuser.me/api/portraits/women/46.jpg', risk: 'low' },
  ];
  
  const satisfactionData = [
    { name: 'Emily', last: 72, this: 85 },
    { name: 'Maya', last: 60, this: 65 },
    { name: 'Ethan', last: 80, this: 78 },
  ];

const HomePage = () => {
    const [affirmationIdx, setAffirmationIdx] = useState(0);
    const [hoveredClient, setHoveredClient] = useState<string | null>(null);

    const nextAffirmation = () => setAffirmationIdx((i) => (i + 1) % affirmations.length);

    return (
        <div className="crm-root">
          {/* Sidebar */}
          <aside className="crm-sidebar">
            <div className="crm-sidebar-icon">🏠</div>
            <div className="crm-sidebar-icon">📅</div>
            <div className="crm-sidebar-icon">📁</div>
            <div className="crm-sidebar-icon">💬</div>
            <div className="crm-sidebar-icon">📊</div>
            <div className="crm-sidebar-icon">📝</div>
            <div className="crm-sidebar-icon">⚙️</div>
            <div className="crm-sidebar-icon">↩️</div>
          </aside>
          {/* Main Content */}
          <main className="crm-main">
            <header className="crm-topbar">
              <h2>Good morning, Michael!</h2>
              <input className="crm-search" placeholder="Search..." />
              <div className="crm-topbar-actions">
                <button title="Add">＋</button>
                <button title="Messages">✉️</button>
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="crm-profile-pic" />
              </div>
            </header>
            <section className="crm-widgets-area">
              {/* Upcoming Sessions */}
              <div className="crm-widget crm-schedule">
                <div className="crm-widget-header">Upcoming Sessions</div>
                <ul className="crm-list">
                  <li className="crm-list-item">Emily Hall – 9:00am</li>
                  <li className="crm-list-item">Maya Lin – 10:30am</li>
                  <li className="crm-list-item">Ethan Mogul – 1:00pm</li>
                </ul>
              </div>
              {/* Task List */}
              <div className="crm-widget crm-tasks">
                <div className="crm-widget-header">Task List</div>
                <ul className="crm-list">
                  <li className="crm-list-item">Prepare for Emily's next session <span className="crm-task-due">12pm Today</span></li>
                  <li className="crm-list-item">Send reschedule link to Sarah <span className="crm-task-due">6pm Today</span></li>
                  <li className="crm-list-item">Submit insurance claim for Ethan <span className="crm-task-due">March 20th</span></li>
                  <li className="crm-list-item">Meet with Supervisor <span className="crm-task-due">March 21st</span></li>
                </ul>
              </div>
              {/* Daily Affirmation */}
              <div className="crm-widget crm-affirmation">
                <div className="crm-widget-header">Daily Affirmation
                  <button className="crm-refresh-btn" onClick={nextAffirmation} title="Next affirmation">🔄</button>
                </div>
                <p>{affirmations[affirmationIdx]}</p>
              </div>
              {/* AI Insights - Chart */}
              <div className="crm-widget crm-ai-insights">
                <div className="crm-widget-header">AI Insights</div>
                <div className="crm-bar-chart">
                  <div className="crm-bar-chart-legend">
                    <span className="crm-bar-legend-this">This week</span>
                    <span className="crm-bar-legend-last">Last week</span>
                  </div>
                  <div className="crm-bar-chart-bars">
                    {satisfactionData.map((d) => (
                      <div className="crm-bar-group" key={d.name}>
                        <div className="crm-bar-label">{d.name}</div>
                        <div className="crm-bar-outer">
                          <div className="crm-bar crm-bar-this" style={{height: d.this + '%'}} title={`This week: ${d.this}%`} />
                          <div className="crm-bar crm-bar-last" style={{height: d.last + '%'}} title={`Last week: ${d.last}%`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Client Profiles */}
              <div className="crm-widget crm-client-profiles">
                <div className="crm-widget-header">Client Profiles</div>
                <div className="crm-client-avatars">
                {clients.map((c) =>
                    c.name === 'Maya' ? (
                    <Link
                        key={c.name}
                        to="/client/maya"
                        className={`crm-client-avatar-link crm-risk-${c.risk}`}
                        onMouseEnter={() => setHoveredClient(c.name)}
                        onMouseLeave={() => setHoveredClient(null)}
                        tabIndex={0}
                    >
                        <img src={c.avatar} alt={c.name} className="crm-client-avatar" />
                        <span className="crm-client-tag">{c.risk.charAt(0).toUpperCase() + c.risk.slice(1)} risk</span>
                        {hoveredClient === c.name && (
                        <span className="crm-client-tooltip">{c.name}</span>
                        )}
                    </Link>
                    ) : (
                    <a
                        key={c.name}
                        href="#"
                        className={`crm-client-avatar-link crm-risk-${c.risk}`}
                        onMouseEnter={() => setHoveredClient(c.name)}
                        onMouseLeave={() => setHoveredClient(null)}
                        tabIndex={0}
                    >
                        <img src={c.avatar} alt={c.name} className="crm-client-avatar" />
                        <span className="crm-client-tag">{c.risk.charAt(0).toUpperCase() + c.risk.slice(1)} risk</span>
                        {hoveredClient === c.name && (
                        <span className="crm-client-tooltip">{c.name}</span>
                        )}
                    </a>
                    )
                )}
                </div>
          </div>
            </section>
          </main>
          </div>
      );
    }

export default HomePage;