import React, { useMemo } from 'react';
import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from 'recharts';
import trendDataRaw from '../data/rolling_trend.json';

const TrendChart = () => {
  const data = useMemo(() => {
    const rawArray = Array.isArray(trendDataRaw) ? trendDataRaw : Object.values(trendDataRaw);
    
    // Sort by date just in case
    const sorted = [...rawArray].sort((a,b) => (a.StartDate || 0) - (b.StartDate || 0));
    
    // Downsample to ~500 points for smoother rendering if needed
    const limit = 500;
    const step = Math.ceil(sorted.length / limit) || 1;
    
    const downsampled = [];
    for (let i = 0; i < sorted.length; i += step) {
      const item = sorted[i];
      let dateLabel = '';
      if (item.StartDate) {
        const d = new Date(item.StartDate);
        // Depending on if it's ms or seconds
        if (d.getFullYear() < 2000) {
            d.setTime(item.StartDate * 1000);
        }
        dateLabel = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, '0')}`;
      } else {
        dateLabel = `Point ${i}`;
      }
      
      // Look for usage/value key (which might be "Value (kWh)")
      const usageKey = Object.keys(item).find(k => k !== 'StartDate' && k !== 'rolling' && k !== 'dateLabel') || 'Value (kWh)';
      const rollingKey = Object.keys(item).find(k => k.toLowerCase().includes('rolling')) || 'rolling';
      
      downsampled.push({
        dateLabel,
        usage: Number((item[usageKey] || 0).toFixed(2)),
        rolling: Number((item[rollingKey] || 0).toFixed(2))
      });
    }
    return downsampled;
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip" style={{ background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px' }}>
          <p className="tooltip-label" style={{ margin: '0 0 8px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px' }}>{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="tooltip-item" style={{ color: entry.color, display: 'flex', gap: '8px', fontSize: '14px', fontWeight: 500 }}>
              <span>{entry.name}:</span>
              <span>{entry.value} kWh</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Long-term Trend</h3>
          <p className="chart-subtitle" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Raw consumption vs 30-day Rolling Average</p>
        </div>
      </div>
      <div className="chart-container" style={{ marginTop: '16px', minHeight: '350px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorUsageTrend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="dateLabel" 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              minTickGap={50}
            />
            <YAxis 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Area 
              type="monotone" 
              name="Raw Usage"
              dataKey="usage" 
              stroke="var(--color-primary)" 
              strokeWidth={1}
              fillOpacity={1} 
              fill="url(#colorUsageTrend)" 
              isAnimationActive={false}
            />
            <Line 
              type="monotone" 
              name="Rolling Avg"
              dataKey="rolling" 
              stroke="var(--color-accent)" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: "var(--color-accent)", stroke: "#fff", strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendChart;
