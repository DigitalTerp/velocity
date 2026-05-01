'use client';
// ─────────────────────────────────────────
// Velo — PlanChart (Donut)
// ─────────────────────────────────────────

import { Doughnut } from 'react-chartjs-2';
import './chartSetup';
import { TOOLTIP_DEFAULTS } from './chartSetup';
import { planChartData } from '@/lib/data';

export default function PlanChart() {
  const data = {
    labels: planChartData.labels,
    datasets: [{
      data: planChartData.data,
      backgroundColor: planChartData.colors,
      borderColor: '#13161d',
      borderWidth: 3,
      hoverOffset: 6,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: { display: false },
      tooltip: {
        ...TOOLTIP_DEFAULTS,
        callbacks: {
          label: (ctx: any) => ` ${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  } as const;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Plan distribution</div>
          <div className="chart-sub">Active subscriptions by tier</div>
        </div>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 180 }}>
        <Doughnut data={data} options={options} aria-label="Donut: Enterprise 38%, Pro 35%, Starter 27%" />
      </div>
      <div className="legend" style={{ marginTop: 14, justifyContent: 'center' }}>
        {planChartData.labels.map((label, i) => (
          <div className="legend-item" key={label}>
            <div className="legend-dot" style={{ background: planChartData.colors[i] }} />
            {label} {planChartData.data[i]}%
          </div>
        ))}
      </div>
    </div>
  );
}