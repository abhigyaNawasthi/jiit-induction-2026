import { MapPin } from 'lucide-react';
import type { Campus, ScheduleEvent } from '../data/scheduleData';
import { resolveVenueLabel } from '../data/scheduleData';

interface BentoDashboardProps {
  currentEvent: ScheduleEvent | null;
  nextEvent: ScheduleEvent | null;
  countdown: string;
  campus: Campus;
  onVenueClick: (venue: string) => void;
  programStarted: boolean;
  programEnded: boolean;
}

function EventCardContent({
  event,
  campus,
  onVenueClick,
}: {
  event: ScheduleEvent;
  campus: Campus;
  onVenueClick: (venue: string) => void;
}) {
  const venue = resolveVenueLabel(event.venue, campus);

  return (
    <>
      <h3 className="bento-event-title">{event.activity}</h3>
      <p className="bento-event-time mono">
        {event.startTime} – {event.endTime}
      </p>
      {event.coordinatingStaff.length > 0 && (
        <p className="bento-event-staff">{event.coordinatingStaff.join(' · ')}</p>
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
    </>
  );
}

export function BentoDashboard({
  currentEvent,
  nextEvent,
  countdown,
  campus,
  onVenueClick,
  programStarted,
  programEnded,
}: BentoDashboardProps) {
  return (
    <section className="bento-dashboard" aria-label="Live schedule overview">
      <article className="bento-card bento-live">
        <div className="bento-card-header">
          <span className="live-indicator" aria-hidden="true">
            <span className="live-dot" />
          </span>
          <span className="bento-card-label live-label">Live Now</span>
        </div>

        {currentEvent ? (
          <EventCardContent
            event={currentEvent}
            campus={campus}
            onVenueClick={onVenueClick}
          />
        ) : (
          <div className="bento-empty">
            <p className="bento-empty-title">
              {!programStarted
                ? 'Induction begins soon'
                : programEnded
                  ? 'Induction program concluded'
                  : 'No session in progress'}
            </p>
            <p className="bento-empty-desc">
              {!programStarted
                ? 'Registration opens July 14 at 09:00.'
                : programEnded
                  ? 'Thank you for participating in JIIT Induction 2026.'
                  : 'Check the timeline below or wait for the next scheduled event.'}
            </p>
          </div>
        )}
      </article>

      <article className="bento-card bento-next">
        <div className="bento-card-header">
          <span className="bento-card-label">Next Up</span>
        </div>

        {nextEvent ? (
          <>
            <EventCardContent
              event={nextEvent}
              campus={campus}
              onVenueClick={onVenueClick}
            />
            <div className="countdown-block">
              <span className="meta-label">Starts in</span>
              <span className="countdown-value mono" aria-live="polite">
                {countdown}
              </span>
            </div>
          </>
        ) : (
          <div className="bento-empty">
            <p className="bento-empty-title">No upcoming events</p>
            <p className="bento-empty-desc">
              Your filtered schedule has no further sessions scheduled.
            </p>
          </div>
        )}
      </article>
    </section>
  );
}
