'use client';

import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface ChartDataPoint {
  time: string;
  BTC: number;
  ETH: number;
  USDT?: number;
}

interface AdvancedChartsProps {
  title?: string;
  showLegend?: boolean;
}

const AdvancedCharts: React.FC<AdvancedChartsProps> = ({ 
  title = 'Live Crypto Price Analysis',
  showLegend = true 
}) => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [selectedChart, setSelectedChart] = useState<'line' | 'area' | 'bar'>('line');
  const [timeRange, setTimeRange] = useState<'1h' | '4h' | '1d' | '7d'>('1d');

  // Generate realistic crypto data based on time range
  const generateChartData = (range: '1h' | '4h' | '1d' | '7d') => {
    const points = range === '1h' ? 60 : range === '4h' ? 48 : range === '1d' ? 24 : 7;
    const baseTime = Date.now();
    const intervalMs = range === '1h' ? 60000 : range === '4h' ? 300000 : range === '1d' ? 3600000 : 86400000;

    const data: ChartDataPoint[] = [];
    let btcPrice = 45000;
    let ethPrice = 2500;
    let usdtPrice = 1;

    for (let i = 0; i < points; i++) {
      const time = new Date(baseTime - (points - i) * intervalMs);
      const timeStr = range === '7d' 
        ? time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      // Simulate price movements
      btcPrice += (Math.random() - 0.48) * 1000;
      ethPrice += (Math.random() - 0.48) * 100;
      usdtPrice += (Math.random() - 0.5) * 0.01;

      data.push({
        time: timeStr,
        BTC: Math.max(40000, Math.round(btcPrice)),
        ETH: Math.max(2000, Math.round(ethPrice)),
        USDT: Math.max(0.98, Math.round(usdtPrice * 100) / 100),
      });
    }

    return data;
  };

  useEffect(() => {
    setChartData(generateChartData(timeRange));
  }, [timeRange]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{payload[0].payload.time}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="advanced-charts-container">
      <div className="charts-header">
        <h3>{title}</h3>
        <div className="charts-controls">
          <div className="time-range-selector">
            {(['1h', '4h', '1d', '7d'] as const).map((range) => (
              <button
                key={range}
                className={`time-btn ${timeRange === range ? 'active' : ''}`}
                onClick={() => setTimeRange(range)}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="chart-type-selector">
            {(['line', 'area', 'bar'] as const).map((type) => (
              <button
                key={type}
                className={`chart-btn ${selectedChart === type ? 'active' : ''}`}
                onClick={() => setSelectedChart(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="charts-visualization">
        <ResponsiveContainer width="100%" height={400}>
          {selectedChart === 'line' && (
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 215, 0, 0.1)" />
              <XAxis dataKey="time" stroke="rgba(255, 255, 255, 0.6)" />
              <YAxis stroke="rgba(255, 255, 255, 0.6)" />
              <Tooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Line
                type="monotone"
                dataKey="BTC"
                stroke="#ffd700"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
              />
              <Line
                type="monotone"
                dataKey="ETH"
                stroke="#ffb500"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          )}

          {selectedChart === 'area' && (
            <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 215, 0, 0.1)" />
              <XAxis dataKey="time" stroke="rgba(255, 255, 255, 0.6)" />
              <YAxis stroke="rgba(255, 255, 255, 0.6)" />
              <Tooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Area
                type="monotone"
                dataKey="BTC"
                fill="#ffd70033"
                stroke="#ffd700"
                strokeWidth={2}
                isAnimationActive={true}
              />
              <Area
                type="monotone"
                dataKey="ETH"
                fill="#ffb50033"
                stroke="#ffb500"
                strokeWidth={2}
                isAnimationActive={true}
              />
            </AreaChart>
          )}

          {selectedChart === 'bar' && (
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 215, 0, 0.1)" />
              <XAxis dataKey="time" stroke="rgba(255, 255, 255, 0.6)" />
              <YAxis stroke="rgba(255, 255, 255, 0.6)" />
              <Tooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Bar dataKey="BTC" fill="#ffd700" isAnimationActive={true} />
              <Bar dataKey="ETH" fill="#ffb500" isAnimationActive={true} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <style jsx>{`
        .advanced-charts-container {
          width: 100%;
          padding: 24px;
          border-radius: 20px;
          background: rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(255, 215, 0, 0.18);
          margin: 20px 0;
        }

        .charts-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .charts-header h3 {
          margin: 0;
          color: #fff;
          font-size: 1.3rem;
        }

        .charts-controls {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .time-range-selector,
        .chart-type-selector {
          display: flex;
          gap: 8px;
          background: rgba(255, 215, 0, 0.06);
          padding: 4px;
          border-radius: 8px;
          border: 1px solid rgba(255, 215, 0, 0.12);
        }

        .time-btn,
        .chart-btn {
          padding: 8px 14px;
          border: none;
          background: transparent;
          color: rgba(255, 215, 0, 0.8);
          cursor: pointer;
          border-radius: 6px;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          transition: all 0.2s ease;
          font-weight: 600;
        }

        .time-btn:hover,
        .chart-btn:hover {
          background: rgba(255, 215, 0, 0.1);
          color: #ffd700;
        }

        .time-btn.active,
        .chart-btn.active {
          background: linear-gradient(135deg, #ffd700, #ffb500);
          color: #000;
        }

        .charts-visualization {
          width: 100%;
          min-height: 400px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          padding: 16px;
          border: 1px solid rgba(255, 215, 0, 0.1);
        }

        .custom-tooltip {
          background: rgba(0, 0, 0, 0.9);
          border: 1px solid rgba(255, 215, 0, 0.3);
          border-radius: 8px;
          padding: 12px;
          color: #fff;
        }

        .custom-tooltip .label {
          color: rgba(255, 215, 0, 0.9);
          margin: 0 0 8px;
          font-weight: 600;
        }

        .custom-tooltip p {
          margin: 4px 0;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .advanced-charts-container {
            padding: 16px;
          }

          .charts-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .charts-controls {
            width: 100%;
            flex-direction: column;
          }

          .time-range-selector,
          .chart-type-selector {
            width: 100%;
            justify-content: space-between;
          }

          .charts-visualization {
            min-height: 300px;
          }
        }
      `}</style>
    </div>
  );
};

export default AdvancedCharts;
