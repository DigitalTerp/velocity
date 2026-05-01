'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { StatusBadge } from '@/components/ui/Badges';
import { customers } from '@/lib/data';
import type { CustomerStatus } from '@/types';

const ScatterChart = dynamic(() => import('@/components/charts/AnalyticsChart').then(m => m.ScatterChart), { ssr: false });

type Filter = 'all' | CustomerStatus;
const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' }, { label: 'Active', value: 'active' },
  { label: 'Trial', value: 'trial' }, { label: 'Past due', value: 'past-due' },
];

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = customers.filter(c => {
    const matchesSearch = c.company.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, gap: 12, flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ maxWidth: 320 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" placeholder="Search accounts…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {FILTERS.map(f => (
            <button key={f.value} className={`date-chip ${filter === f.value ? 'active' : ''}`} onClick={() => setFilter(f.value)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="table-card" style={{ marginBottom: 24 }}>
        <table>
          <thead>
            <tr><th>Company</th><th>Plan</th><th>MRR</th><th>Users</th><th>Customer since</th><th>Status</th></tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td>
                  <strong>{c.company}</strong>
                  <br /><span style={{ fontSize: 11, color: 'var(--muted)' }}>{c.email}</span>
                </td>
                <td><span className="tag">{c.plan}</span></td>
                <td>{c.mrr > 0 ? `$${c.mrr.toLocaleString()}` : '—'}</td>
                <td>{c.users}</td>
                <td style={{ color: 'var(--muted)' }}>{c.since}</td>
                <td><StatusBadge status={c.status} /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)', padding: '24px 0' }}>No customers match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <ScatterChart />
    </>
  );
}