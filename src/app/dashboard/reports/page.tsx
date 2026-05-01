'use client';

import { useToast } from '@/lib/toast';

const REPORTS = [
  { name: 'Monthly MRR Summary',  type: 'Revenue',   schedule: '1st of month',  lastRun: 'Apr 1, 2026'  },
  { name: 'Weekly Churn Report',  type: 'Customers', schedule: 'Every Monday',  lastRun: 'Apr 28, 2026' },
  { name: 'Funnel Analysis Q2',   type: 'Analytics', schedule: 'On demand',     lastRun: 'Apr 15, 2026' },
  { name: 'Investor KPI Pack',    type: 'Executive', schedule: 'Quarterly',     lastRun: 'Mar 31, 2026' },
];

const TEMPLATES = [
  { emoji: '📊', title: 'Revenue overview',  sub: 'MRR, ARR, churn'      },
  { emoji: '👥', title: 'Customer health',   sub: 'NPS, retention, LTV'  },
  { emoji: '🔭', title: 'Funnel analysis',   sub: 'Acquisition → paid'   },
];

export default function ReportsPage() {
  const { showToast } = useToast();

  return (
    <>
      <div className="table-card" style={{ marginBottom: 24 }}>
        <div className="chart-header" style={{ marginBottom: 14 }}>
          <div>
            <div className="chart-title">Saved reports</div>
            <div className="chart-sub">Scheduled and on-demand exports</div>
          </div>
          <button
            className="header-btn primary"
            style={{ fontSize: 12, padding: '6px 12px' }}
            onClick={() => showToast('New report created!', '📋')}
          >
            + New report
          </button>
        </div>
        <table>
          <thead><tr><th>Name</th><th>Type</th><th>Schedule</th><th>Last run</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {REPORTS.map(r => (
              <tr key={r.name}>
                <td><strong>{r.name}</strong></td>
                <td><span className="tag">{r.type}</span></td>
                <td style={{ color: 'var(--muted)' }}>{r.schedule}</td>
                <td style={{ color: 'var(--muted)' }}>{r.lastRun}</td>
                <td><span className={`status-badge ${r.schedule === 'Quarterly' ? 'trial' : 'active'}`}>{r.schedule === 'Quarterly' ? 'Scheduled' : 'Delivered'}</span></td>
                <td>
                  <button className="chart-menu" onClick={() => showToast('Downloading…', '📥')}>Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="chart-card">
        <div className="chart-header"><div><div className="chart-title">Report templates</div><div className="chart-sub">Start from a pre-built layout</div></div></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          {TEMPLATES.map(t => (
            <div
              key={t.title}
              style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: 16, cursor: 'pointer', transition: 'border-color .2s' }}
              onClick={() => showToast('Template loaded!', '✦')}
              onMouseOver={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
              onMouseOut={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <div style={{ fontSize: 20, marginBottom: 8 }}>{t.emoji}</div>
              <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 4 }}>{t.title}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{t.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}