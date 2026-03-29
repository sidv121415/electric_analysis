import React, { useMemo } from 'react';
import heatmapDataRaw from '../data/heatmap_hour_day.json';

const HeatmapChart = () => {
  const { data, maxVal } = useMemo(() => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const hours = Array.from({ length: 24 }, (_, i) => String(i));
    
    let max = 0;
    const grid = days.map(day => {
      return hours.map(hour => {
        const val = heatmapDataRaw[day] && heatmapDataRaw[day][hour] ? heatmapDataRaw[day][hour] : 0;
        if (val > max) max = val;
        return { day, hour, val };
      });
    });
    
    return { data: grid, maxVal: max > 0 ? max : 1 };
  }, []);

  const getOpacity = (val) => {
    return Math.max(0.1, val / maxVal);
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Usage Intensity Map</h3>
          <p className="chart-subtitle">Distribution of consumption across days and hours</p>
        </div>
      </div>
      <div style={{ flex: 1, marginTop: '24px', position: 'relative', overflowX: 'auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'auto repeat(24, 1fr)', 
          gap: '4px',
          minWidth: '800px'
        }}>
          {/* Header Row */}
          <div style={{ width: '50px' }}></div>
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={`h-${i}`} style={{ textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)' }}>
              {i}h
            </div>
          ))}

          {/* Data Rows */}
          {data.map((dayRow, i) => (
            <React.Fragment key={`row-${i}`}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                {dayRow[0].day.substring(0, 3)}
              </div>
              {dayRow.map((cell, j) => (
                <div 
                  key={`cell-${i}-${j}`} 
                  title={`${cell.day} ${cell.hour}:00 - ${cell.val.toFixed(2)} kWh`}
                  style={{
                    backgroundColor: `rgba(234, 88, 12, ${getOpacity(cell.val)})`,
                    height: '28px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    transition: 'transform 0.1s',
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              ))}
            </React.Fragment>
          ))}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginTop: '20px', gap: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
          <span>Low</span>
          <div style={{ width: '100px', height: '12px', background: 'linear-gradient(to right, rgba(234, 88, 12, 0.1), rgba(234, 88, 12, 1))', borderRadius: '4px' }}></div>
          <span>High ({maxVal.toFixed(2)} kWh)</span>
        </div>
      </div>
    </div>
  );
};

export default HeatmapChart;
