import type { KpiCard as KpiCardType } from '@/types';
import { JSX } from 'react';

const ICONS: Record<string, JSX.Element> = {
  green:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  purple: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  amber:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>,
  teal:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  red:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>,
};

const UP_ARROW   = <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l8 8H4z"/></svg>;
const DOWN_ARROW = <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20L4 12h16z"/></svg>;

export default function KpiCard({ label, value, delta, direction, color }: KpiCardType) {
  return (
    <div className={`kpi-card ${color}`}>
      <div className="kpi-label">
        {label}
        <div className={`kpi-icon ${color}`}>{ICONS[color]}</div>
      </div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-delta ${direction}`}>
        {direction === 'up' ? UP_ARROW : direction === 'down' ? DOWN_ARROW : null}
        {delta}
      </div>
    </div>
  );
}