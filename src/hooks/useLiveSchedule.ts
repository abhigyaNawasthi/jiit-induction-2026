import { useEffect, useMemo, useState } from 'react';
import {
  filterEvents,
  parseEventDateTime,
  scheduleData,
  type Campus,
  type ScheduleEvent,
  type StudentGroup,
} from '../data/scheduleData';

export interface LiveScheduleState {
  now: Date;
  currentEvent: ScheduleEvent | null;
  nextEvent: ScheduleEvent | null;
  countdown: string;
  filteredEvents: ScheduleEvent[];
  programStarted: boolean;
  programEnded: boolean;
}

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

export function formatCountdown(targetMs: number): string {
  if (targetMs <= 0) return '00h 00m 00s';
  const totalSeconds = Math.floor(targetMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

function sortByStart(events: ScheduleEvent[]): ScheduleEvent[] {
  return [...events].sort((a, b) => {
    const aStart = parseEventDateTime(a.date, a.startTime).getTime();
    const bStart = parseEventDateTime(b.date, b.startTime).getTime();
    return aStart - bStart;
  });
}

function findLiveAndNext(
  events: ScheduleEvent[],
  now: Date,
): { current: ScheduleEvent | null; next: ScheduleEvent | null } {
  const sorted = sortByStart(events);
  const nowMs = now.getTime();

  let current: ScheduleEvent | null = null;
  let next: ScheduleEvent | null = null;

  for (const event of sorted) {
    const start = parseEventDateTime(event.date, event.startTime).getTime();
    const end = parseEventDateTime(event.date, event.endTime).getTime();

    if (nowMs >= start && nowMs < end) {
      current = event;
    } else if (nowMs < start && !next) {
      next = event;
    }
  }

  if (!current && !next) {
    const firstFuture = sorted.find(
      (e) => parseEventDateTime(e.date, e.startTime).getTime() > nowMs,
    );
    next = firstFuture ?? null;
  }

  return { current, next };
}

export function useLiveSchedule(
  campus: Campus,
  group: StudentGroup,
  week?: 1 | 2 | 3,
): LiveScheduleState {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const filteredEvents = useMemo(
    () => filterEvents(scheduleData.events, campus, group, week),
    [campus, group, week],
  );

  const allFiltered = useMemo(
    () => filterEvents(scheduleData.events, campus, group),
    [campus, group],
  );

  const { current, next } = useMemo(
    () => findLiveAndNext(allFiltered, now),
    [allFiltered, now],
  );

  const countdown = useMemo(() => {
    if (!next) return '—';
    const target = parseEventDateTime(next.date, next.startTime).getTime();
    return formatCountdown(target - now.getTime());
  }, [next, now]);

  const programBounds = useMemo(() => {
    const sorted = sortByStart(scheduleData.events);
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    return {
      start: parseEventDateTime(first.date, first.startTime),
      end: parseEventDateTime(last.date, last.endTime),
    };
  }, []);

  const nowMs = now.getTime();
  const programStarted = nowMs >= programBounds.start.getTime();
  const programEnded = nowMs >= programBounds.end.getTime();

  return {
    now,
    currentEvent: current,
    nextEvent: next,
    countdown,
    filteredEvents,
    programStarted,
    programEnded,
  };
}

export function formatLiveClock(date: Date): string {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function inferActiveWeek(now: Date): 1 | 2 | 3 {
  const july20 = new Date(2026, 6, 20);
  const july27 = new Date(2026, 6, 27);

  if (now < july20) return 1;
  if (now < july27) return 2;
  return 3;
}
