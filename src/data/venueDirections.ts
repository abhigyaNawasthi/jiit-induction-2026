import type { Campus } from './scheduleData';

export interface VenueRoute {
  name: string;
  campus: Campus | 'Both';
  steps: string[];
  landmark: string;
}

const venueRoutes: VenueRoute[] = [
  {
    name: 'Auditorium, Sector 62',
    campus: 'Sector 62',
    landmark: 'Central Academic Block — Ground Floor',
    steps: [
      'Enter through the main gate on A-10 Block road.',
      'Walk straight past the fountain plaza toward the Academic Block.',
      'The Auditorium entrance is on the ground floor, marked with signage near the reception lobby.',
      'Follow the corridor left at reception — Auditorium doors are ahead.',
    ],
  },
  {
    name: 'Auditorium Sector 62 Campus',
    campus: 'Sector 62',
    landmark: 'Central Academic Block — Ground Floor',
    steps: [
      'From the main campus entrance, proceed to the Academic Block central lobby.',
      'Take the ground-floor corridor toward the east wing.',
      'Auditorium double doors are on your right, adjacent to the seminar hall.',
    ],
  },
  {
    name: 'MPH, Sector 128',
    campus: 'Sector 128',
    landmark: 'Multi-Purpose Hall — Block A',
    steps: [
      'Enter Sector 128 campus via the primary vehicle gate.',
      'Walk toward Block A — the administrative building on the left.',
      'MPH is on the ground floor, directly behind the reception desk.',
      'Follow the "Multi-Purpose Hall" directional signs.',
    ],
  },
  {
    name: 'Annapurna Cafeteria',
    campus: 'Both',
    landmark: 'Hostel Block vicinity — Sector 62',
    steps: [
      'From the Academic Block, exit toward the hostel complex via the covered walkway.',
      'Annapurna Cafeteria is the large dining hall on the ground floor of the hostel block.',
      'Look for the "Annapurna" sign above the main dining entrance.',
    ],
  },
  {
    name: 'Ground / Campus Peripheral Road',
    campus: 'Sector 62',
    landmark: 'Outer campus ring road',
    steps: [
      'Exit your hostel block and head to the campus peripheral road.',
      'Assembly point is at the flag pole near the sports ground entrance.',
      'Follow mentor/staff instructions for the day\'s route.',
    ],
  },
  {
    name: 'Ground / Peripheral Road',
    campus: 'Sector 62',
    landmark: 'Outer campus ring road',
    steps: [
      'Exit your hostel block and head to the campus peripheral road.',
      'Assembly point is at the flag pole near the sports ground entrance.',
    ],
  },
  {
    name: 'Sports Facility',
    campus: 'Sector 62',
    landmark: 'JIIT Sports Complex — Sector 62',
    steps: [
      'From the Academic Block, walk south toward the sports complex.',
      'Pass the basketball courts — the main sports facility building is ahead.',
      'Enter through the main sports hall doors; check the notice board for your activity zone.',
    ],
  },
  {
    name: 'Sports Facility, Sector 62',
    campus: 'Sector 62',
    landmark: 'JIIT Sports Complex',
    steps: [
      'From the Academic Block, walk south toward the sports complex.',
      'Enter through the main sports hall doors.',
    ],
  },
  {
    name: 'Sports Facility, Sector 128',
    campus: 'Sector 128',
    landmark: 'Sector 128 Sports Ground',
    steps: [
      'From Block A, walk toward the rear campus boundary.',
      'The sports ground and indoor facility are behind the academic blocks.',
      'Follow signage to your assigned court or hall.',
    ],
  },
  {
    name: 'Class Rooms',
    campus: 'Sector 62',
    landmark: 'Academic Blocks A, B, C',
    steps: [
      'Check your section timetable for the assigned block and room number.',
      'Academic blocks are labeled A-1 through C-4 on campus maps at each block entrance.',
      'Room numbers follow the format: Block-Floor-Room (e.g., A-2-301).',
    ],
  },
  {
    name: 'Assigned Class Rooms',
    campus: 'Sector 62',
    landmark: 'Academic Blocks A, B, C',
    steps: [
      'Refer to your institutional timetable for the specific room assignment.',
      'Navigate to the indicated academic block using campus signage.',
      'Room numbers are posted on each floor\'s corridor directory board.',
    ],
  },
  {
    name: 'Class rooms',
    campus: 'Sector 62',
    landmark: 'Academic Blocks A, B, C',
    steps: [
      'Refer to your section timetable for room assignment.',
      'Academic blocks are accessible from the central campus walkway.',
    ],
  },
  {
    name: 'Class Rooms (As per individual section timetable)',
    campus: 'Sector 62',
    landmark: 'Section-specific rooms',
    steps: [
      'Your mentor will share the exact room number for today\'s session.',
      'Navigate to the assigned academic block using the campus directory at reception.',
    ],
  },
  {
    name: 'Classrooms decided and notified by respective departments',
    campus: 'Sector 62',
    landmark: 'Department-specific labs & classrooms',
    steps: [
      'Check department notice boards or WhatsApp groups for room assignments.',
      'CSE/IT labs are in Block B; ECE in Block A; Biotech in Block C.',
      'Department coordinators will be at the Auditorium lobby for guidance.',
    ],
  },
  {
    name: 'Class Rooms decided and notified by respective departments',
    campus: 'Sector 62',
    landmark: 'Department-specific labs & classrooms',
    steps: [
      'Check department notice boards for today\'s room assignment.',
      'Department coordinators are available at the Academic Block lobby.',
    ],
  },
  {
    name: 'As per structural route map layout',
    campus: 'Sector 62',
    landmark: 'Campus-wide guided tour',
    steps: [
      'Meet your mentor at the Academic Block central lobby at the scheduled time.',
      'Follow the printed route map distributed during Week 2 orientation.',
      'Tour covers: LRC → Labs → Dispensary → Sports → AToZ Store.',
    ],
  },
  {
    name: 'As per route map blueprint',
    campus: 'Sector 62',
    landmark: 'Campus facilities tour — Group 2',
    steps: [
      'Assemble at the Academic Block lobby with your mentor group.',
      'Route: LRC (Block A) → Computer Labs (Block B) → Dispensary → Swimming Pool → Gym → AToZ Store.',
      'Follow mentor instructions and stay with your group of 30.',
    ],
  },
];

function normalizeKey(venue: string): string {
  return venue.toLowerCase().replace(/\s+/g, ' ').trim();
}

export function getVenueDirections(venue: string, campus: Campus): VenueRoute {
  const exact = venueRoutes.find(
    (r) => normalizeKey(r.name) === normalizeKey(venue) && (r.campus === campus || r.campus === 'Both'),
  );
  if (exact) return exact;

  const partial = venueRoutes.find(
    (r) =>
      (normalizeKey(venue).includes(normalizeKey(r.name)) ||
        normalizeKey(r.name).includes(normalizeKey(venue))) &&
      (r.campus === campus || r.campus === 'Both'),
  );
  if (partial) return { ...partial, name: venue };

  const auditoriumMatch =
    venue.toLowerCase().includes('auditorium') && campus === 'Sector 62'
      ? venueRoutes.find((r) => r.name === 'Auditorium, Sector 62')
      : venue.toLowerCase().includes('auditorium') && campus === 'Sector 128'
        ? venueRoutes.find((r) => r.name === 'MPH, Sector 128')
        : undefined;
  if (auditoriumMatch) return { ...auditoriumMatch, name: venue };

  return {
    name: venue,
    campus,
    landmark: `${campus} Campus`,
    steps: [
      `Navigate to "${venue}" on ${campus} campus.`,
      'Ask any campus volunteer or security personnel wearing JIIT induction badges for directions.',
      'Campus maps are available at the main reception desk and each block entrance.',
    ],
  };
}
