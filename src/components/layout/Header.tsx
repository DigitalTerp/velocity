'use client';

import { usePathname } from 'next/navigation';
import { useToast } from '@/lib/toast';

const PAGE_META: Record<string, { title: string; sub: string }> = {
  '/dashboard':           { title: 'Overview',   sub: 'Your business at a glance'        },
  '/dashboard/analytics': { title: 'Analytics',  sub: 'Acquisition & activation funnels' },
  '/dashboard/customers': { title: 'Customers',  sub: 'Accounts and subscriptions'       },
  '/dashboard/revenue':   { title: 'Revenue',    sub: 'MRR breakdown by plan'            },
  '/dashboard/reports':   { title: 'Reports',    sub: 'Saved and scheduled reports'      },
  '/dashboard/settings':  { title: 'Settings',   sub: 'Workspace & billing preferences'  },
};

interface HeaderProps {
  onMenuToggle: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const pathname = usePathname();
  const { showToast } = useToast();
  const meta = PAGE_META[pathname] ?? { title: 'Dashboard', sub: '' };

  return (
    <header className="header">

      <div className="header-desktop">
        <div className="header-left">
          <h1>{meta.title}</h1>
          <p>{meta.sub}</p>
        </div>
        <div className="header-right">
          <div className="search-bar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Search…" />
          </div>
          <button className="header-btn" onClick={() => showToast('Export started — check your email shortly.', '📤')}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>
            </svg>
            Export
          </button>
          <button className="header-btn primary" onClick={() => showToast('New report wizard coming soon!', '✦')}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Report
          </button>
        </div>
      </div>

      <div className="header-mobile">
        <div className="header-mobile-top">
                      <button className="hamburger-btn" onClick={onMenuToggle} aria-label="Open menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6"  x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          <div className="header-mobile-logo">
            <div className="sidebar-logo-icon" style={{ width: 24, height: 24, borderRadius: 6 }}>
              <svg viewBox="0 0 24 24" style={{ width: 12, height: 12, fill: 'white' }}>
                <path d="M13 3L4 14h8l-1 7 9-11h-8z"/>
              </svg>
            </div>
            <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.3px' }}>Velocity</span>
          </div>
          <div className="header-mobile-actions">
            <button className="header-btn" onClick={() => showToast('Export started!', '📤')}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>
              </svg>
            </button>
            <button className="header-btn primary" onClick={() => showToast('New report wizard coming soon!', '✦')}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="header-mobile-title">
          <h1>{meta.title}</h1>
          <p>{meta.sub}</p>
        </div>
      </div>

    </header>
  );
}