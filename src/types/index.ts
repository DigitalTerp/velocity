// ─────────────────────────────────────────
// Velo — Shared TypeScript Types
// ─────────────────────────────────────────

export type Plan = 'Enterprise' | 'Pro' | 'Starter';

export type CustomerStatus = 'active' | 'trial' | 'past-due' | 'churned';

export interface Customer {
  id: string;
  company: string;
  email: string;
  plan: Plan;
  mrr: number;
  users: number;
  since: string;
  status: CustomerStatus;
}

export interface KpiCard {
  label: string;
  value: string;
  delta: string;
  direction: 'up' | 'down' | 'neutral';
  color: 'green' | 'purple' | 'amber' | 'teal' | 'red';
}

export interface ActivityEvent {
  id: string;
  type: 'new' | 'upgrade' | 'cancel' | 'alert';
  title: string;
  description: string;
  time: string;
  emoji: string;
}

export interface NavItem {
  label: string;
  page: string;
  href: string;
  badge?: number;
  icon: string;
}

export interface TrafficSource {
  label: string;
  visits: number;
  conversion: number;
  share: number;
  variant: 'organic' | 'paid' | 'social' | 'email' | 'direct';
}

export interface MrrMovement {
  type: string;
  count: number;
  amount: number;
  color: string;
}