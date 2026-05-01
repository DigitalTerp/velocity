'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div id="app" className="visible">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="main">
        <Header onMenuToggle={() => setMobileOpen(prev => !prev)} />
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  );
}