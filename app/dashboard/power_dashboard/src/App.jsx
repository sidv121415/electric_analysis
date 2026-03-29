import { useState } from 'react';
import { 
  Calendar, Clock, TrendingUp, Home
} from 'lucide-react';
import './App.css';

import SummaryCards from './components/SummaryCards';
import HourlyChart from './components/HourlyChart';
import DailyChart from './components/DailyChart';
import MonthlyChart from './components/MonthlyChart';
import HeatmapChart from './components/HeatmapChart';
import TemperatureChart from './components/TemperatureChart';
import TrendChart from './components/TrendChart';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <Home /> },
    { id: 'hourly', label: 'Hourly/Daily', icon: <Clock /> },
    { id: 'monthly', label: 'Seasonal', icon: <Calendar /> },
    { id: 'trends', label: 'Trends & Weather', icon: <TrendingUp /> },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar glass-panel" style={{ padding: '16px 24px', marginBottom: '8px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Energy Analytics Dashboard</h2>
            <div className="date-display">
              <Calendar size={14} />
              <span>Historical energy usage patterns and insights</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content area */}
        <div className="dashboard-body">
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
               <SummaryCards />
               <div className="charts-grid">
                 <div className="chart-card glass-panel full-width">
                      <TrendChart />
                 </div>
                 <div className="chart-card glass-panel full-width">
                      <HourlyChart />
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'hourly' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="charts-grid">
                 <div className="chart-card glass-panel">
                      <HourlyChart />
                 </div>
                 <div className="chart-card glass-panel">
                      <DailyChart />
                 </div>
                 <div className="chart-card glass-panel full-width">
                      <HeatmapChart />
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'monthly' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="charts-grid">
                 <div className="chart-card glass-panel full-width">
                      <MonthlyChart />
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'trends' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="charts-grid">
               <div className="chart-card glass-panel full-width">
                    <TemperatureChart />
               </div>
               <div className="chart-card glass-panel full-width">
                    <TrendChart />
               </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
