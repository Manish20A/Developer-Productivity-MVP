import React, { useState, useMemo } from 'react';
import { Activity, Clock, GitMerge, Bug, CheckCircle2, ArrowRight, Zap, Users, ShieldAlert, BarChart3 } from 'lucide-react';
import { getDevelopers, getDeveloperMetrics, getAvailableMonths, interpretMetrics, getManagerMetrics } from './dataStore';
import './index.css';

function App() {
  const developers = useMemo(() => getDevelopers(), []);
  const availableMonths = useMemo(() => getAvailableMonths(), []);
  
  const [view, setView] = useState('ic'); // 'ic' or 'manager'
  const [selectedDev, setSelectedDev] = useState(developers.length > 0 ? developers[0].developer_id : '');
  const [selectedMonth, setSelectedMonth] = useState(availableMonths.length > 0 ? availableMonths[0] : '');

  const devInfo = useMemo(() => developers.find(d => d.developer_id === selectedDev), [developers, selectedDev]);
  const metrics = useMemo(() => getDeveloperMetrics(selectedDev, selectedMonth), [selectedDev, selectedMonth]);
  const { story, nextSteps } = useMemo(() => interpretMetrics(metrics), [metrics]);
  
  const managerData = useMemo(() => getManagerMetrics(selectedMonth), [selectedMonth]);

  if (!devInfo) return <div className="app-container">Loading...</div>;

  return (
    <div className="app-container">
      <header>
        <div>
          <h1>Dev Insights</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Understanding your delivery health
          </p>
        </div>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${view === 'ic' ? 'active' : ''}`}
            onClick={() => setView('ic')}
          >
            IC View
          </button>
          <button 
            className={`toggle-btn ${view === 'manager' ? 'active' : ''}`}
            onClick={() => setView('manager')}
          >
            Manager View
          </button>
        </div>
      </header>

      {view === 'ic' ? (
        <>
          <div className="controls" style={{ marginBottom: '2rem', justifyContent: 'flex-start' }}>
            <select value={selectedDev} onChange={(e) => setSelectedDev(e.target.value)}>
              {developers.map(dev => (
                <option key={dev.developer_id} value={dev.developer_id}>
                  {dev.developer_name} ({dev.role || 'IC'})
                </option>
              ))}
            </select>
            <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
              {availableMonths.map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>

          <div className="dashboard-grid">
            <div className="metric-card">
              <div className="metric-header">
                <div className="icon-wrapper icon-accent"><Clock size={20} /></div>
                Lead Time
              </div>
              <div>
                <span className="metric-value">{metrics.avgLeadTime > 0 ? metrics.avgLeadTime.toFixed(1) : '-'}</span>
                <span className="metric-unit">days</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>PR to Production</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="icon-wrapper icon-warning"><Activity size={20} /></div>
                Cycle Time
              </div>
              <div>
                <span className="metric-value">{metrics.avgCycleTime > 0 ? metrics.avgCycleTime.toFixed(1) : '-'}</span>
                <span className="metric-unit">days</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>In Progress to Done</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="icon-wrapper icon-success"><CheckCircle2 size={20} /></div>
                Deployments
              </div>
              <div>
                <span className="metric-value">{metrics.deploymentFreq}</span>
                <span className="metric-unit">deploys</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Successful releases</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="icon-wrapper icon-accent"><GitMerge size={20} /></div>
                PR Throughput
              </div>
              <div>
                <span className="metric-value">{metrics.prThroughput}</span>
                <span className="metric-unit">PRs</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Merged to main</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="icon-wrapper icon-danger"><Bug size={20} /></div>
                Bug Rate
              </div>
              <div>
                <span className="metric-value">{(metrics.bugRate * 100).toFixed(1)}</span>
                <span className="metric-unit">%</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>{metrics.bugsCount} bugs / {metrics.issuesCount} issues</p>
            </div>
          </div>

          <div className="insight-panel float-anim" style={{animationDuration: '8s'}}>
            <h2><Zap size={24} className="icon-accent" /> AI Insight & Next Steps</h2>
            <div className="insight-story">
              {story}
            </div>
            
            {nextSteps.length > 0 && (
              <div>
                <h3 style={{fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)'}}>Recommended Actions</h3>
                <ul className="next-steps-list">
                  {nextSteps.map((step, idx) => (
                    <li key={idx}>
                      <ArrowRight size={18} className="icon-accent" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="manager-view slide-in">
          <div className="controls" style={{ marginBottom: '2rem', justifyContent: 'flex-start' }}>
            <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
              {availableMonths.map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>
          
          <div className="insight-panel" style={{ marginTop: 0, marginBottom: '2rem', padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}><BarChart3 size={20} className="icon-accent" /> Organization Summary - {selectedMonth}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>A high-level view of team health across different managers. Look for teams with high bug rates or long cycle times to identify bottlenecks.</p>
          </div>

          <div className="table-container">
            <table className="manager-table">
              <thead>
                <tr>
                  <th>Manager</th>
                  <th>Team Size</th>
                  <th>Avg Lead Time</th>
                  <th>Avg Cycle Time</th>
                  <th>Bug Rate</th>
                  <th>Health Signal</th>
                </tr>
              </thead>
              <tbody>
                {managerData.map(mgr => (
                  <tr key={mgr.manager_id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={16} className="icon-secondary" />
                        <span style={{ fontWeight: 500 }}>{mgr.manager_name}</span>
                      </div>
                    </td>
                    <td>{mgr.team_size} active</td>
                    <td>{mgr.avg_lead_time_days.toFixed(1)} days</td>
                    <td>{mgr.avg_cycle_time_days.toFixed(1)} days</td>
                    <td>{(mgr.avg_bug_rate_pct * 100).toFixed(1)}%</td>
                    <td>
                      <span className={`signal-badge ${mgr.signal === 'Healthy flow' ? 'signal-healthy' : 'signal-warning'}`}>
                        {mgr.signal === 'Healthy flow' ? <CheckCircle2 size={14} /> : <ShieldAlert size={14} />}
                        {mgr.signal}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
