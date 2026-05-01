'use client';
// ─────────────────────────────────────────
// Velo — RevenueChart (Line)
// ─────────────────────────────────────────

import { Line } from 'react-chartjs-2';
import './chartSetup';
import { TOOLTIP_DEFAULTS, GRID_COLOR, TICK_COLOR, TICK_FONT } from './chartSetup';
import { revenueChartData } from '@/lib/data';

export default function RevenueChart() {
  const data = {
    labels: revenueChartData.labels,
    datasets: [
      {
        label: 'MRR',
        data: revenueChartData.mrr,
        borderColor: '#6c63ff',
        backgroundColor: 'rgba(108,99,255,0.08)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 3,
        pointBackgroundColor: '#6c63ff',
        pointBorderColor: '#13161d',
        pointBorderWidth: 2,
      },
      {
        label: 'New Revenue',
        data: revenueChartData.newRev,
        borderColor: '#22c55e',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 4],
        tension: 0.4,
        fill: false,
        pointRadius: 3,
        pointBackgroundColor: '#22c55e',
        pointBorderColor: '#13161d',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        ...TOOLTIP_DEFAULTS,
        callbacks: {
          label: (ctx: any) => ` $${ctx.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: GRID_COLOR, drawBorder: false },
        ticks: { color: TICK_COLOR, font: TICK_FONT },
      },
      y: {
        grid: { color: GRID_COLOR, drawBorder: false },
        ticks: {
          color: TICK_COLOR,
          font: TICK_FONT,
          callback: (v: any) => `$${(v / 1000).toFixed(0)}k`,
        },
      },
    },
  } as const;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Revenue over time</div>
          <div className="chart-sub">MRR vs new revenue, last 12 months</div>
        </div>
        <div className="legend">
          <div className="legend-item">
            <div className="legend-dot" style={{ background: '#6c63ff' }} />MRR
          </div>
          <div className="legend-item">
            <div className="legend-dot" style={{ background: '#22c55e' }} />New
          </div>
        </div>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 230 }}>
        <Line data={data} options={options} aria-label="Line chart showing MRR growing from $55k to $84k over 12 months" />
      </div>
    </div>
  );
}