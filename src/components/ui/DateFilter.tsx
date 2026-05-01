'use client';

import { useState } from 'react';

const PERIODS = ['7d', '30d', '90d', 'YTD', 'Custom'];

interface Props {
  defaultPeriod?: string;
  onChange?: (period: string) => void;
}

export default function DateFilter({ defaultPeriod = '30d', onChange }: Props) {
  const [active, setActive] = useState(defaultPeriod);

  const handleClick = (period: string) => {
    setActive(period);
    onChange?.(period);
  };

  return (
    <div className="date-range">
      <span className="label">Period:</span>
      {PERIODS.map(p => (
        <button
          key={p}
          className={`date-chip ${active === p ? 'active' : ''}`}
          onClick={() => handleClick(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}