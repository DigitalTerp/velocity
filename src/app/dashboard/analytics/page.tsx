'use client';

import dynamic from 'next/dynamic';
import KpiCard from '@/components/ui/KpiCard';
import DateFilter from '@/components/ui/DateFilter';
import { analyticsKpis } from '@/lib/data';

const WeeklyBarChart = dynamic(() => import('@/components/charts/AnalyticsChart').then(m => m.WeeklyBarChart), { ssr: false });
const FunnelChart    = dynamic(() => import('@/components/charts/AnalyticsChart').then(m => m.FunnelChart),    { ssr: false });

const DEVICES   = [{ label: 'Desktop', pct: 62, color: '#6c63ff' }, { label: 'Mobile', pct: 29, color: '#2dd4bf' }, { label: 'Tablet', pct: 9, color: '#fbbf24' }];
const COUNTRIES = [{ flag: '🇺🇸', label: 'United States', pct: 44 }, { flag: '🇬🇧', label: 'United Kingdom', pct: 18 }, { flag: '🇩🇪', label: 'Germany', pct: 12 }, { flag: '🇨🇦', label: 'Canada', pct: 9 }, { flag: '🌍', label: 'Other', pct: 17 }];

export default function AnalyticsPage() {
  return (
    <>
      <DateFilter />
      <div className="kpi-grid">
        {analyticsKpis.map(kpi => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <div className="charts-grid">
        <WeeklyBarChart />

        <div className="chart-card">
          <div className="chart-header"><div><div className="chart-title">Device breakdown</div><div className="chart-sub">Sessions by device type</div></div></div>
          <div style={{ marginTop: 8 }}>
            {DEVICES.map(d => (
              <div className="stat-row" key={d.label}>
                <span className="stat-label">{d.label}</span>
                <div className="stat-bar"><div className="stat-fill" style={{ width: `${d.pct}%`, background: d.color }} /></div>
                <span className="stat-val">{d.pct}%</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <div className="chart-title" style={{ marginBottom: 12, fontSize: 13 }}>Top countries</div>
            {COUNTRIES.map(c => (
              <div className="stat-row" key={c.label}>
                <span className="stat-label">{c.flag} {c.label}</span>
                <div className="stat-bar"><div className="stat-fill" style={{ width: `${c.pct}%`, background: 'rgba(108,99,255,.5)' }} /></div>
                <span className="stat-val">{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FunnelChart />
    </>
  );
}