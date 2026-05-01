import type { ActivityEvent } from '@/types';

interface Props {
  events: ActivityEvent[];
}

export default function ActivityFeed({ events }: Props) {
  return (
    <div className="activity-card">
      <div className="chart-header" style={{ marginBottom: 14 }}>
        <div>
          <div className="chart-title">Recent activity</div>
          <div className="chart-sub">Live account events</div>
        </div>
        <span className="live-dot" />
      </div>
      <div className="activity-list">
        {events.map(event => (
          <div className="activity-item" key={event.id}>
            <div className={`activity-dot ${event.type}`}>{event.emoji}</div>
            <div className="activity-info">
              <div className="activity-name">{event.title}</div>
              <div className="activity-desc">{event.description}</div>
            </div>
            <div className="activity-time">{event.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}