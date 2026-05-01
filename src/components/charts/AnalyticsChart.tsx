'use client';

import { Bar, Line, Scatter } from 'react-chartjs-2';
import './chartSetup';
import { TOOLTIP_DEFAULTS, GRID_COLOR, TICK_COLOR, TICK_FONT } from './chartSetup';
import { weeklyBarData, funnelData, stackedAreaData } from '@/lib/data';

export function WeeklyBarChart() {
  const data = {
    labels: weeklyBarData.labels,
    datasets: [
      { label: 'New Users', data: weeklyBarData.newUsers, backgroundColor: 'rgba(108,99,255,0.7)', borderRadius: 4 },
      { label: 'Churned',   data: weeklyBarData.churned,  backgroundColor: 'rgba(248,113,113,0.6)', borderRadius: 4 },
    ],
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { ...TOOLTIP_DEFAULTS } },
    scales: {
      x: { grid: { display: false }, ticks: { color: TICK_COLOR, font: TICK_FONT } },
      y: { grid: { color: GRID_COLOR, drawBorder: false }, ticks: { color: TICK_COLOR, font: TICK_FONT } },
    },
  } as const;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Weekly new users vs churn</div>
          <div className="chart-sub">8-week rolling window</div>
        </div>
        <div className="legend">
          <div className="legend-item"><div className="legend-dot" style={{ background: '#6c63ff' }} />New users</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#f87171' }} />Churned</div>
        </div>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 230 }}>
        <Bar data={data} options={options} aria-label="Weekly new users vs churned users" />
      </div>
    </div>
  );
}

// ── Funnel horizontal bar ──
export function FunnelChart() {
  const data = {
    labels: funnelData.labels,
    datasets: [{
      data: funnelData.data,
      backgroundColor: [
        'rgba(108,99,255,0.8)', 'rgba(108,99,255,0.65)',
        'rgba(108,99,255,0.5)', 'rgba(108,99,255,0.35)', 'rgba(108,99,255,0.2)',
      ],
      borderRadius: 4,
    }],
  };
  const options = {
    indexAxis: 'y' as const,
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { ...TOOLTIP_DEFAULTS, callbacks: { label: (ctx: any) => ` ${ctx.parsed.x.toLocaleString()} users` } },
    },
    scales: {
      x: { grid: { color: GRID_COLOR, drawBorder: false }, ticks: { color: TICK_COLOR, font: TICK_FONT, callback: (v: any) => `${(v/1000).toFixed(0)}k` } },
      y: { grid: { display: false }, ticks: { color: TICK_COLOR, font: TICK_FONT } },
    },
  } as const;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Conversion funnel</div>
          <div className="chart-sub">Visitor → paid customer pipeline</div>
        </div>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 220 }}>
        <Bar data={data} options={options} aria-label="Conversion funnel from visitors to retained customers" />
      </div>
    </div>
  );
}

// ── Stacked area ──
export function StackedAreaChart() {
  const data = {
    labels: stackedAreaData.labels,
    datasets: [
      { label: 'Enterprise', data: stackedAreaData.enterprise, borderColor: '#6c63ff', backgroundColor: 'rgba(108,99,255,0.25)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0 },
      { label: 'Pro',        data: stackedAreaData.pro,        borderColor: '#2dd4bf', backgroundColor: 'rgba(45,212,191,0.2)',  fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0 },
      { label: 'Starter',    data: stackedAreaData.starter,    borderColor: '#fbbf24', backgroundColor: 'rgba(251,191,36,0.15)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0 },
    ],
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    interaction: { mode: 'index' as const, intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: { ...TOOLTIP_DEFAULTS, callbacks: { label: (ctx: any) => ` ${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}` } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: TICK_COLOR, font: TICK_FONT } },
      y: { stacked: true, grid: { color: GRID_COLOR, drawBorder: false }, ticks: { color: TICK_COLOR, font: TICK_FONT, callback: (v: any) => `$${(v/1000).toFixed(0)}k` } },
    },
  } as const;

  return (
    <div className="chart-card" style={{ marginBottom: 24 }}>
      <div className="chart-header">
        <div>
          <div className="chart-title">Revenue by plan — stacked area</div>
          <div className="chart-sub">Annual breakdown, all plan tiers</div>
        </div>
        <div className="legend">
          <div className="legend-item"><div className="legend-dot" style={{ background: '#6c63ff' }} />Enterprise</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#2dd4bf' }} />Pro</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#fbbf24' }} />Starter</div>
        </div>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 280 }}>
        <Line data={data} options={options} aria-label="Stacked area chart of revenue by plan tier" />
      </div>
    </div>
  );
}

// ── Scatter: LTV vs tenure ──
function genScatter(n: number, xRange: [number,number], yRange: [number,number]) {
  return Array.from({ length: n }, () => ({
    x: +(xRange[0] + Math.random() * (xRange[1] - xRange[0])).toFixed(1),
    y: +(yRange[0] + Math.random() * (yRange[1] - yRange[0])).toFixed(0),
  }));
}

export function ScatterChart() {
  const data = {
    datasets: [
      { label: 'Enterprise', data: genScatter(40,[12,48],[4000,18000]), backgroundColor: 'rgba(108,99,255,0.7)', pointRadius: 5 },
      { label: 'Pro',        data: genScatter(80,[4,36],[800,5000]),   backgroundColor: 'rgba(45,212,191,0.6)',  pointRadius: 4 },
      { label: 'Starter',    data: genScatter(60,[1,18],[100,1500]),   backgroundColor: 'rgba(251,191,36,0.5)',  pointRadius: 3 },
    ],
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { ...TOOLTIP_DEFAULTS, callbacks: { label: (ctx: any) => ` ${ctx.dataset.label}: ${ctx.parsed.x}mo · $${ctx.parsed.y.toLocaleString()} LTV` } },
    },
    scales: {
      x: { grid: { color: GRID_COLOR }, ticks: { color: TICK_COLOR, font: TICK_FONT, callback: (v: any) => `${v}mo` } },
      y: { grid: { color: GRID_COLOR }, ticks: { color: TICK_COLOR, font: TICK_FONT, callback: (v: any) => `$${(v/1000).toFixed(0)}k` } },
    },
  } as const;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">LTV vs. customer tenure</div>
          <div className="chart-sub">Lifetime value by months since sign-up</div>
        </div>
        <div className="legend">
          <div className="legend-item"><div className="legend-dot" style={{ background: '#6c63ff' }} />Enterprise</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#2dd4bf' }} />Pro</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#fbbf24' }} />Starter</div>
        </div>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 260 }}>
        <Scatter data={data} options={options} aria-label="Scatter chart of LTV vs customer tenure by plan" />
      </div>
    </div>
  );
}