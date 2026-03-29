import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import dailyDataRaw from '../data/daily_usage.json';

const DailyChart = () => {
  const data = useMemo(() => {
    // Expected to be something like {"Monday": 0.85, ...}
    const order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return order.map(day => ({
      day: day.substring(0, 3), // Mon, Tue...
      fullDay: day,
      usage: dailyDataRaw[day] ? Number(dailyDataRaw[day].toFixed(2)) : 0,
      isWeekend: day === 'Saturday' || day === 'Sunday'
    }));
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{data.fullDay}</p>
          <div className="tooltip-item" style={{ color: data.isWeekend ? 'var(--color-accent)' : 'var(--color-primary)' }}>
            <span>Avg Usage:</span>
            <span>{payload[0].value} kWh</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Daily Pattern</h3>
          <p className="chart-subtitle">Average usage: Weekday vs Weekend</p>
        </div>
      </div>
      <div className="chart-container" style={{ marginTop: '16px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="day" 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Bar dataKey="usage" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.isWeekend ? 'var(--color-accent)' : 'var(--color-primary)'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DailyChart;
