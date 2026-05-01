
// Replace these with real API calls

import type { Customer, KpiCard, ActivityEvent, TrafficSource, MrrMovement } from '@/types';

export const overviewKpis: KpiCard[] = [
  { label: 'MRR',          value: '$84,230', delta: '+12.4% vs last month', direction: 'up',   color: 'green'  },
  { label: 'Active Users', value: '12,847',  delta: '+8.1% vs last month',  direction: 'up',   color: 'purple' },
  { label: 'Churn Rate',   value: '2.4%',    delta: '−0.3% vs last month',  direction: 'down', color: 'amber'  },
  { label: 'Avg. Session', value: '4m 38s',  delta: '+22s vs last month',   direction: 'up',   color: 'teal'   },
];

export const analyticsKpis: KpiCard[] = [
  { label: 'Total Visits',    value: '103,670', delta: '+17.2% vs last month', direction: 'up',   color: 'green'  },
  { label: 'Signups',         value: '3,184',   delta: '+6.5% vs last month',  direction: 'up',   color: 'purple' },
  { label: 'Activation Rate', value: '58.1%',   delta: '+3.2pp vs last month', direction: 'up',   color: 'teal'   },
  { label: 'Paid Conv.',      value: '28.9%',   delta: '−1.1pp vs last month', direction: 'down', color: 'amber'  },
];

export const revenueKpis: KpiCard[] = [
  { label: 'ARR',      value: '$1.01M',  delta: '+14.8% YoY',           direction: 'up',   color: 'green'  },
  { label: 'ARPU',     value: '$65.60',  delta: '+5.9% vs last month',  direction: 'up',   color: 'purple' },
  { label: 'LTV (avg)',value: '$2,733',  delta: '+8.2% vs last quarter', direction: 'up',   color: 'teal'   },
  { label: 'CAC',      value: '$184',    delta: '−$12 vs last month',   direction: 'down', color: 'amber'  },
];

export const customers: Customer[] = [
  { id: '1', company: 'Acme Corp',      email: 'sarah@acme.io',       plan: 'Enterprise', mrr: 2400, users: 142, since: 'Jan 2023', status: 'active'   },
  { id: '2', company: 'Wavesync',       email: 'mira@wavesync.io',    plan: 'Pro',        mrr: 499,  users: 28,  since: 'Mar 2024', status: 'active'   },
  { id: '3', company: 'BuildStack LLC', email: 'ops@buildstack.co',   plan: 'Pro',        mrr: 499,  users: 19,  since: 'Aug 2024', status: 'past-due' },
  { id: '4', company: 'Orbital Dev',    email: 'dev@orbital.dev',     plan: 'Starter',    mrr: 99,   users: 4,   since: 'Apr 2026', status: 'trial'    },
  { id: '5', company: 'Northgate Labs', email: 'hello@northgate.io',  plan: 'Enterprise', mrr: 2400, users: 88,  since: 'Nov 2022', status: 'active'   },
  { id: '6', company: 'Pineview AI',    email: 'team@pineview.ai',    plan: 'Pro',        mrr: 499,  users: 31,  since: 'Feb 2025', status: 'active'   },
  { id: '7', company: 'Halo Software',  email: 'info@halosw.com',     plan: 'Starter',    mrr: 99,   users: 7,   since: 'Mar 2026', status: 'trial'    },
  { id: '8', company: 'Juno Analytics', email: 'hi@juno.io',          plan: 'Starter',    mrr: 0,    users: 3,   since: 'Jan 2025', status: 'churned'  },
];

export const activityFeed: ActivityEvent[] = [
  { id: '1', type: 'new',     emoji: '🎉', title: 'Acme Corp upgraded',      description: 'Starter → Enterprise · $1,200/mo', time: '2m ago'  },
  { id: '2', type: 'upgrade', emoji: '⚡', title: 'New signup · Mira Patel',  description: 'Pro plan · mira@wavesync.io',       time: '14m ago' },
  { id: '3', type: 'alert',   emoji: '⚠️', title: 'Payment failed',           description: 'BuildStack LLC · Retry scheduled',  time: '31m ago' },
  { id: '4', type: 'cancel',  emoji: '✕',  title: 'Subscription cancelled',   description: 'Juno Analytics · Reason: Cost',     time: '1h ago'  },
  { id: '5', type: 'new',     emoji: '🎉', title: 'New signup · Dev Sharma',  description: 'Starter plan · dev@orbital.dev',    time: '2h ago'  },
];

export const trafficSources: TrafficSource[] = [
  { label: 'Organic', visits: 42310, conversion: 3.2, share: 41, variant: 'organic' },
  { label: 'Paid',    visits: 28740, conversion: 5.8, share: 28, variant: 'paid'    },
  { label: 'Social',  visits: 18920, conversion: 2.1, share: 18, variant: 'social'  },
  { label: 'Email',   visits: 13490, conversion: 7.4, share: 13, variant: 'email'   },
  { label: 'Direct',  visits:  8210, conversion: 1.9, share:  8, variant: 'direct'  },
];

export const mrrMovements: MrrMovement[] = [
  { type: 'New Business', count: 48, amount:  4752, color: 'var(--green)'  },
  { type: 'Expansion',    count: 23, amount:  2187, color: '#a78bfa'       },
  { type: 'Reactivation', count:  7, amount:   693, color: 'var(--teal)'   },
  { type: 'Contraction',  count: 11, amount:  -880, color: 'var(--amber)'  },
  { type: 'Churn',        count: 18, amount: -1782, color: 'var(--red)'    },
];

// Chart data
export const revenueChartData = {
  labels: ['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'],
  mrr:    [55200,58400,60100,63800,66200,69500,71400,74200,77800,80100,82500,84230],
  newRev: [8200, 9100, 7800,10200,11400,12100,10800,13500,14200,12800,15100,16400],
};

export const planChartData = {
  labels: ['Enterprise', 'Pro', 'Starter'],
  data:   [38, 35, 27],
  colors: ['#6c63ff', '#2dd4bf', '#fbbf24'],
};

export const weeklyBarData = {
  labels:   ['Wk 1','Wk 2','Wk 3','Wk 4','Wk 5','Wk 6','Wk 7','Wk 8'],
  newUsers: [312, 428, 380, 510, 476, 590, 620, 548],
  churned:  [28,  34,  22,  41,  30,  25,  38,  29 ],
};

export const funnelData = {
  labels: ['Visited','Signed up','Activated','Paid','Retained'],
  data:   [10000, 3200, 1850, 920, 740],
};

export const stackedAreaData = {
  labels:     ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  enterprise: [18000,19200,21000,22500,24000,26000,27500,29000,30500,31800,33000,34200],
  pro:        [14000,15000,16200,17000,18500,19200,20000,21000,22500,23500,24500,25000],
  starter:    [8000, 8800, 9200, 9800,10500,11000,11500,12000,12800,13200,14000,15000],
};