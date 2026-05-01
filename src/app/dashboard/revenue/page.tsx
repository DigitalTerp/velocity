'use client';

import dynamic from 'next/dynamic';
import KpiCard from '@/components/ui/KpiCard';
import { revenueKpis, mrrMovements } from '@/lib/data';

const StackedAreaChart = dynamic(() => import('@/components/charts/AnalyticsChart').then(m => m.StackedAreaChart), { ssr: false });

const LTV_CAC = [
  { label: 'Enterprise', ratio: '14.8x', pct: 100, color: 'var(--green)'  },
  { label: 'Pro',        ratio: '8.3x',  pct: 56,  color: '#a78bfa'       },
  { label: 'Starter',    ratio: '3.1x',  pct: 21,  color: 'var(--amber)'  },
];

export default function RevenuePage() {
  const netMrr = mrrMovements.reduce((sum, m) => sum + m.amount, 0);

  return (
    <>
      <div className="kpi-grid">
        {revenueKpis.map(kpi => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <StackedAreaChart />

      <div className="bottom-grid">
        <div className="table-card">
          <div className="chart-header" style={{ marginBottom: 14 }}>
            <div>
              <div className="chart-title">MRR movements</div>
              <div className="chart-sub">This month&apos;s revenue changes</div>
            </div>
          </div>
          <table>
            <thead><tr><th>Type</th><th>Count</th><th>Amount</th></tr></thead>
            <tbody>
              {mrrMovements.map(m => (
                <tr key={m.type}>
                  <td style={{ color: m.color }}>● {m.type}</td>
                  <td>{m.count}</td>
                  <td style={{ color: m.color }}>{m.amount > 0 ? '+' : ''}${m.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
            <span style={{ color: 'var(--muted)' }}>Net new MRR</span>
            <strong style={{ color: 'var(--green)' }}>+${netMrr.toLocaleString()}</strong>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title" style={{ marginBottom: 16 }}>LTV : CAC ratio</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {LTV_CAC.map(item => (
              <div key={item.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: 'var(--muted)' }}>{item.label}</span>
                  <span style={{ color: item.color, fontWeight: 500 }}>{item.ratio}</span>
                </div>
                <div className="pct-bar" style={{ height: 8 }}>
                  <div className="pct-fill" style={{ width: `${item.pct}%`, background: item.color }} />
                </div>
              </div>
            ))}
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--muted)' }}>
              Industry benchmark: <strong style={{ color: 'var(--text)' }}>3x minimum</strong> · All plans exceed target.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}