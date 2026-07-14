import { scheduleData } from '../data/scheduleData';
import { formatDisplayDate, formatLiveClock } from '../hooks/useLiveSchedule';

interface HeroProps {
  now: Date;
  campus: string;
  group: number;
}

export function Hero({ now, campus, group }: HeroProps) {
  const { meta } = scheduleData;

  return (
    <header className="hero">
      <div className="hero-badge">
        <span className="hero-badge-dot" aria-hidden="true" />
        Induction {meta.programYear}
      </div>

      <h1 className="hero-title">
        JIIT Student
        <br />
        <span className="hero-title-accent">Induction Companion</span>
      </h1>

      <p className="hero-subtitle">
        Your live schedule for Sector 62 &amp; Sector 128 — tailored to your campus
        and group.
      </p>

      <div className="hero-meta-grid">
        <div className="hero-meta-card">
          <span className="meta-label">Live Clock</span>
          <span className="meta-value mono">{formatLiveClock(now)}</span>
        </div>
        <div className="hero-meta-card">
          <span className="meta-label">Today</span>
          <span className="meta-value mono">{formatDisplayDate(now)}</span>
        </div>
        <div className="hero-meta-card">
          <span className="meta-label">Your View</span>
          <span className="meta-value">
            {campus} · Group {group}
          </span>
        </div>
        <div className="hero-meta-card">
          <span className="meta-label">Coordinator</span>
          <span className="meta-value">{meta.overallCoordinator}</span>
        </div>
      </div>
    </header>
  );
}
