import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import type { Campus, ScheduleEvent } from '../data/scheduleData';
import { parseEventDateTime, resolveVenueLabel } from '../data/scheduleData';
import { SegmentedControl } from './SegmentedControl';

interface TimelineStreamProps {
  events: ScheduleEvent[];
  week: 1 | 2 | 3;
  onWeekChange: (week: 1 | 2 | 3) => void;
  campus: Campus;
  now: Date;
  onVenueClick: (venue: string) => void;
}

function formatDateLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function groupByDate(events: ScheduleEvent[]): Map<string, ScheduleEvent[]> {
  const map = new Map<string, ScheduleEvent[]>();
  for (const event of events) {
    const existing = map.get(event.date) ?? [];
    existing.push(event);
    map.set(event.date, existing);
  }
  return map;
}

function getEventStatus(
  event: ScheduleEvent,
  now: Date,
): 'live' | 'past' | 'upcoming' {
  const start = parseEventDateTime(event.date, event.startTime);
  const end = parseEventDateTime(event.date, event.endTime);
  const nowMs = now.getTime();
  if (nowMs >= start.getTime() && nowMs < end.getTime()) return 'live';
  if (nowMs >= end.getTime()) return 'past';
  return 'upcoming';
}

export function TimelineStream({
  events,
  week,
  onWeekChange,
  campus,
  now,
  onVenueClick,
}: TimelineStreamProps) {
  const sorted = [...events].sort((a, b) => {
    const aStart = parseEventDateTime(a.date, a.startTime).getTime();
    const bStart = parseEventDateTime(b.date, b.startTime).getTime();
    return aStart - bStart;
  });

  const byDate = groupByDate(sorted);

  return (
    <section className="timeline-stream" aria-label="Schedule timeline">
      <div className="timeline-header">
        <h2 className="timeline-title">Schedule Timeline</h2>
        <SegmentedControl<1 | 2 | 3>
          ariaLabel="Select week"
          value={week}
          onChange={onWeekChange}
          options={[
            { value: 1, label: 'Week 1' },
            { value: 2, label: 'Week 2' },
            { value: 3, label: 'Week 3' },
          ]}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${week}-${campus}-${events.length}`}
          className="timeline-content"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {sorted.length === 0 ? (
            <p className="timeline-empty">
              No events match your campus and group filters for Week {week}.
            </p>
          ) : (
            Array.from(byDate.entries()).map(([date, dayEvents]) => (
              <div key={date} className="timeline-day">
                <h3 className="timeline-date mono">{formatDateLabel(date)}</h3>
                <ul className="timeline-list">
                  {dayEvents.map((event) => {
                    const status = getEventStatus(event, now);
                    const venue = resolveVenueLabel(event.venue, campus);

                    return (
                      <li
                        key={event.id}
                        className={`timeline-item timeline-item--${status}`}
                      >
                        <div className="timeline-time-col">
                          <span className="timeline-time mono">{event.startTime}</span>
                          <span className="timeline-time-end mono">{event.endTime}</span>
                        </div>

                        <article className="timeline-card">
                          {status === 'live' && (
                            <span className="timeline-live-badge">
                              <span className="live-dot" aria-hidden="true" />
                              Live
                            </span>
                          )}
                          <h4 className="timeline-activity">{event.activity}</h4>
                          {event.coordinatingStaff.length > 0 && (
                            <p className="timeline-staff">
                              {event.coordinatingStaff.join(' · ')}
                            </p>
                          )}
                          <button
                            type="button"
                            className="venue-badge"
                            onClick={() => onVenueClick(venue)}
                            aria-label={`Get directions to ${venue}`}
                          >
                            <MapPin size={14} aria-hidden="true" />
                            {venue}
                          </button>
                          {event.isHostellerOnly && (
                            <span className="hosteller-tag">Hostellers only</span>
                          )}
                        </article>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
