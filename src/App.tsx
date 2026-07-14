import { useCallback, useState } from 'react';
import type { Campus, StudentGroup } from './data/scheduleData';
import { BentoDashboard } from './components/BentoDashboard';
import { FilterControls } from './components/FilterControls';
import { Hero } from './components/Hero';
import { TimelineStream } from './components/TimelineStream';
import { VenueDrawer } from './components/VenueDrawer';
import { inferActiveWeek, useLiveSchedule } from './hooks/useLiveSchedule';

function App() {
  const [campus, setCampus] = useState<Campus>('Sector 62');
  const [group, setGroup] = useState<StudentGroup>(1);
  const [week, setWeek] = useState<1 | 2 | 3>(() => inferActiveWeek(new Date()));
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);

  const {
    now,
    currentEvent,
    nextEvent,
    countdown,
    filteredEvents,
    programStarted,
    programEnded,
  } = useLiveSchedule(campus, group, week);

  const handleVenueClick = useCallback((venue: string) => {
    setSelectedVenue(venue);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedVenue(null);
  }, []);

  return (
    <div className="app">
      <main className="app-main">
        <Hero now={now} campus={campus} group={group} />
        <FilterControls
          campus={campus}
          group={group}
          onCampusChange={setCampus}
          onGroupChange={setGroup}
        />
        <BentoDashboard
          currentEvent={currentEvent}
          nextEvent={nextEvent}
          countdown={countdown}
          campus={campus}
          onVenueClick={handleVenueClick}
          programStarted={programStarted}
          programEnded={programEnded}
        />
        <TimelineStream
          events={filteredEvents}
          week={week}
          onWeekChange={setWeek}
          campus={campus}
          now={now}
          onVenueClick={handleVenueClick}
        />
      </main>

      <VenueDrawer
        venue={selectedVenue}
        campus={campus}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}

export default App;
