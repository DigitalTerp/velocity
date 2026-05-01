import type { CustomerStatus } from '@/types';

export function StatusBadge({ status }: { status: CustomerStatus }) {
  const labels: Record<CustomerStatus, string> = {
    'active':   'Active',
    'trial':    'Trial',
    'past-due': 'Past due',
    'churned':  'Churned',
  };
  return <span className={`status-badge ${status}`}>{labels[status]}</span>;
}

type SourceVariant = 'organic' | 'paid' | 'social' | 'email' | 'direct';

export function SourceBadge({ variant, label }: { variant: SourceVariant; label: string }) {
  return <span className={`source-badge ${variant}`}>● {label}</span>;
}