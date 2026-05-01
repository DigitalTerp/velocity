'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
);

export const TOOLTIP_DEFAULTS = {
  backgroundColor: '#1a1e28',
  borderColor: 'rgba(255,255,255,0.1)',
  borderWidth: 1,
  titleColor: '#e8eaf0',
  bodyColor: '#7a7f8e',
  padding: 10,
  cornerRadius: 8,
} as const;

export const GRID_COLOR = 'rgba(255,255,255,0.04)';
export const TICK_COLOR = '#7a7f8e';
export const TICK_FONT  = { size: 11, family: "'DM Sans', sans-serif" } as const;