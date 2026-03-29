import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Battery } from 'lucide-react';
import hourlyDataRaw from '../data/hourly_usage.json';
import monthlyDataRaw from '../data/monthly_usage.json';

const SummaryCards = () => {
  const metrics = useMemo(() => {
    // Calculate Peak Hour
    let peakHour = "0";
    let peakVal = 0;
    Object.entries(hourlyDataRaw).forEach(([hour, val]) => {
      if (val > peakVal) {
        peakVal = val;
        peakHour = hour;
      }
    });

    // Calculate Average Monthly
    const monthlyVals = Object.values(monthlyDataRaw);
    const avgMonthly = monthlyVals.reduce((a, b) => a + b, 0) / (monthlyVals.length || 1);

    return [
      {
        title: "Peak Usage Time",
        value: `${peakHour}:00`,
        trend: "Highest hourly consumption",
        trendVal: `${peakVal.toFixed(2)} kWh`,
        trendType: "up",
        icon: <ClockIcon />
      },
      {
        title: "Monthly Average",
        value: `${avgMonthly.toFixed(2)}`,
        trend: "Average across year",
        trendVal: "Baseline",
        trendType: "neutral",
        icon: <Battery size={20} color="var(--color-success)" />
      }
    ];
  }, []);

  return (
    <div className="summary-grid">
      {metrics.map((m, i) => (
        <div key={i} className="summary-card glass-panel" style={{ '--animation-delay': `${i * 0.1}s` }}>
          <div className="card-title">
            {m.icon}
            {m.title}
          </div>
          <div className="card-value">
            {m.value}
            {m.title === "Monthly Average" && <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}> kWh</span>}
          </div>
          <div className="card-trend">
            {m.trendType === 'up' && <TrendingUp size={16} className="trend-up" />}
            {m.trendType === 'down' && <TrendingDown size={16} className="trend-down" />}
            <span className={m.trendType === 'up' ? 'trend-up' : m.trendType === 'down' ? 'trend-down' : ''} style={{ fontWeight: 600 }}>
              {m.trendVal}
            </span>
            <span style={{ color: 'var(--text-muted)' }}> {m.trend}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

// Clock icon
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

export default SummaryCards;
