import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import temperatureDataRaw from '../data/temperature_vs_usage.json';

const TemperatureChart = () => {
  const data = useMemo(() => {
    // Keys look like: "(27.538, 30.72]"
    return Object.entries(temperatureDataRaw).map(([range, usage]) => {
      // Extract the numbers using regex
      const match = range.match(/\(([^,]+),\s*([^\]]+)\]/);
      let tempDisplay = range;
      let tempNum = 0;
      if (match && match.length === 3) {
        const lower = Number(match[1]);
        const upper = Number(match[2]);
        tempNum = (lower + upper) / 2; // Midpoint
        tempDisplay = `${Math.round(lower)}-${Math.round(upper)}°F`;
      }
      return {
        tempDisplay,
        tempNum: Number(tempNum.toFixed(1)),
        usage: Number(usage.toFixed(2))
      };
    }).sort((a,b) => a.tempNum - b.tempNum);
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">Temp: {data.tempDisplay}</p>
          <div className="tooltip-item" style={{ color: 'var(--color-warning)' }}>
            <span>Avg Usage:</span>
            <span>{data.usage} kWh</span>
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
          <h3 className="chart-title">Temperature Impact</h3>
          <p className="chart-subtitle">Average usage vs external temperature</p>
        </div>
      </div>
      <div className="chart-container" style={{ marginTop: '16px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="tempNum" 
              name="Temperature"
              unit="°F"
              type="number"
              domain={['dataMin', 'dataMax']}
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              dataKey="usage" 
              name="Usage"
              unit=" kWh"
              type="number"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.1)' }} />
            <Scatter name="Usage vs Temp" data={data} fill="var(--color-warning)" line={{stroke: "var(--color-warning)", strokeWidth: 2}} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TemperatureChart;
