'use client';

import dynamic from 'next/dynamic';
import KpiCard from '@/components/ui/KpiCard';
import DateFilter from '@/components/ui/DateFilter';
import ActivityFeed from '@/components/ui/ActivityFeed';
import { SourceBadge } from '@/components/ui/Badges';
import { overviewKpis, activityFeed, trafficSources } from '@/lib/data';

// Chart.js uses browser APIs — load client-side only
const RevenueChart = dynamic(() => import('@/components/charts/RevenueChart'), { ssr: false });
const PlanChart    = dynamic(() => import('@/components/charts/PlanChart'),    { ssr: false });

const GOALS = [
  { label: 'MRR Target',   current: '$84.2k', target: '$90k',  pct: 93, color: 'var(--green)',  note: '93% — on track'      },
  { label: 'New Signups',  current: '318',     target: '400',   pct: 79, color: '#a78bfa',       note: '79% — needs attention'},
  { label: 'Churn Limit',  current: '2.4%',    target: '3.0%',  pct: 80, color: 'var(--green)',  note: '80% used — good'     },
  { label: 'NPS Score',    current: '47',      target: '50',    pct: 94, color: 'var(--teal)',    note: '94% — exceeding'     },
];

export default function OverviewPage() {
  return (
    <>
      <DateFilter />

      <div className="kpi-grid">
        {overviewKpis.map(kpi => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <div className="charts-grid">
        <RevenueChart />
        <PlanChart />
      </div>

      <div className="bottom-grid">
        <div className="table-card">
          <div className="chart-header" style={{ marginBottom: 14 }}>
            <div>
              <div className="chart-title">Traffic sources</div>
              <div className="chart-sub">Top acquisition channels this month</div>
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Source</th><th>Visits</th><th>Conv.</th><th>Share</th></tr>
            </thead>
            <tbody>
              {trafficSources.map(src => (
                <tr key={src.variant}>
                  <td><SourceBadge variant={src.variant} label={src.label} /></td>
                  <td>{src.visits.toLocaleString()}</td>
                  <td style={{ color: src.variant === 'organic' ? 'var(--green)' : src.variant === 'paid' ? '#a78bfa' : src.variant === 'social' ? 'var(--teal)' : src.variant === 'email' ? 'var(--amber)' : 'var(--muted)' }}>
                    {src.conversion}%
                  </td>
                  <td>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{src.share}%</div>
                    <div className="pct-bar">
                      <div className="pct-fill" style={{ width: `${src.share}%`, background: src.variant === 'organic' ? 'var(--green)' : src.variant === 'paid' ? 'var(--accent)' : src.variant === 'social' ? 'var(--teal)' : src.variant === 'email' ? 'var(--amber)' : 'var(--muted)' }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ActivityFeed events={activityFeed} />
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">Monthly goals</div>
            <div className="chart-sub">Progress toward April targets</div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>30 days remaining</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {GOALS.map(g => (
            <div key={g.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>
                <span>{g.label}</span>
                <span style={{ color: 'var(--text)' }}>{g.current} / {g.target}</span>
              </div>
              <div className="pct-bar" style={{ height: 6 }}>
                <div className="pct-fill" style={{ width: `${g.pct}%`, background: g.color }} />
              </div>
              <div style={{ fontSize: 11, color: g.color, marginTop: 4 }}>{g.note}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}