'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/lib/toast';

const NOTIFICATIONS = [
  { key: 'churn',     label: 'Churn alerts',     sub: 'Email when a customer cancels',          default: true  },
  { key: 'payment',   label: 'Payment failures',  sub: 'Notify on failed payment attempts',      default: true  },
  { key: 'digest',    label: 'Weekly digest',     sub: 'Summary every Monday morning',           default: false },
  { key: 'milestone', label: 'MRR milestones',    sub: 'Celebrate each $10k MRR gained',         default: true  },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [name, setName]   = useState(user?.name ?? 'Alex Johnson');
  const [email, setEmail] = useState(user?.email ?? 'admin@velo.io');
  const [notifs, setNotifs] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFICATIONS.map(n => [n.key, n.default]))
  );

  return (
    <>
      <div className="bottom-grid">
        {/* Profile */}
        <div className="chart-card">
          <div className="chart-title" style={{ marginBottom: 16 }}>Profile</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
            <div className="user-avatar" style={{ width: 52, height: 52, fontSize: 16, flexShrink: 0 }}>{user?.initials ?? 'AJ'}</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500 }}>{user?.name}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>{user?.email}</div>
            </div>
            <button className="header-btn" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={() => showToast('Photo upload coming soon', '🖼️')}>
              Change photo
            </button>
          </div>
          <div className="field"><label>Full name</label><input type="text" value={name} onChange={e => setName(e.target.value)} /></div>
          <div className="field"><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div className="field"><label>Role</label><input type="text" value={user?.role ?? 'Admin'} disabled style={{ opacity: .5 }} /></div>
          <button className="btn-login" style={{ marginTop: 6 }} onClick={() => showToast('Profile saved!', '✓')}>Save changes</button>
        </div>

        {/* Billing */}
        <div className="chart-card">
          <div className="chart-title" style={{ marginBottom: 16 }}>Billing</div>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>Enterprise Plan</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Billed annually · $2,400/yr</div>
              </div>
              <span className="status-badge active">Active</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Next billing date: <strong style={{ color: 'var(--text)' }}>May 1, 2027</strong></div>
          </div>
          {[['Payment method','Visa •••• 4242'],['Seats used','47 / 100'],['Data retention','24 months']].map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--muted)' }}>{label}</span><span>{val}</span>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button className="header-btn" style={{ flex: 1, justifyContent: 'center' }} onClick={() => showToast('Invoice emailed!', '📧')}>Download invoice</button>
            <button className="header-btn primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => showToast('Plan management coming soon', '💳')}>Manage plan</button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="chart-card">
        <div className="chart-title" style={{ marginBottom: 16 }}>Notifications</div>
        {NOTIFICATIONS.map(n => (
          <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>{n.label}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{n.sub}</div>
            </div>
            <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--muted)' }}>
              <input
                type="checkbox"
                checked={notifs[n.key]}
                onChange={e => setNotifs(prev => ({ ...prev, [n.key]: e.target.checked }))}
                style={{ accentColor: 'var(--accent)' }}
              />
              Email
            </label>
          </div>
        ))}
        <button className="btn-login" style={{ marginTop: 16 }} onClick={() => showToast('Notification settings saved!', '✓')}>
          Save preferences
        </button>
      </div>
    </>
  );
}