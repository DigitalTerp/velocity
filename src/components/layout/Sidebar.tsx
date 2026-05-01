'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { JSX } from 'react';

const NAV = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard',           icon: 'grid'     },
      { label: 'Analytics', href: '/dashboard/analytics', icon: 'bar'      },
    ],
  },
  {
    section: 'Business',
    items: [
      { label: 'Customers', href: '/dashboard/customers', icon: 'users', badge: 3 },
      { label: 'Revenue',   href: '/dashboard/revenue',   icon: 'card'     },
      { label: 'Reports',   href: '/dashboard/reports',   icon: 'table'    },
    ],
  },
  {
    section: 'System',
    items: [
      { label: 'Settings',  href: '/dashboard/settings',  icon: 'settings' },
    ],
  },
];

const ICONS: Record<string, JSX.Element> = {
  grid:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
  bar:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  users:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  card:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
  table:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>,
  settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>,
  close:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
};

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navContent = (
    <>
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <svg viewBox="0 0 24 24"><path d="M13 3L4 14h8l-1 7 9-11h-8z"/></svg>
        </div>
        <span className="sidebar-logo-name">Velocity</span>
        <button className="sidebar-close-btn" onClick={onClose} aria-label="Close menu">
          {ICONS.close}
        </button>
      </div>

      {NAV.map(group => (
        <div className="nav-section" key={group.section}>
          <span className="nav-label">{group.section}</span>
          {group.items.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${pathname === item.href ? 'active' : ''}`}
              onClick={onClose}
            >
              {ICONS[item.icon]}
              {item.label}
              {item.badge && <span className="badge">{item.badge}</span>}
            </Link>
          ))}
        </div>
      ))}

      <div className="sidebar-footer">
        <button className="user-pill" onClick={() => { logout(); onClose(); }}>
          <div className="user-avatar">{user?.initials ?? 'AJ'}</div>
          <div className="user-info">
            <div className="user-name">{user?.name ?? 'Alex Johnson'}</div>
            <div className="user-role">{user?.role ?? 'Admin'} · Sign out</div>
          </div>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="sidebar">
        {navContent}
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={onClose} aria-hidden="true" />
      )}

      {/* Mobile drawer */}
      <nav className={`sidebar sidebar-mobile ${mobileOpen ? 'open' : ''}`}>
        {navContent}
      </nav>
    </>
  );
}