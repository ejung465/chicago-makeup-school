// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Starting values for everything editable in Payload: the copy as it stands in the approved mockup.
// Used as field defaults, by the seed, and as the fallback if the database isn't reachable.
import { faculty, program, session, tuition } from '../data/school';

export const defaults = {
  session: {
    sessionName: session.name,
    // Noon UTC = morning in Chicago, so the calendar day is the same in every US time zone.
    startDate: `${session.start.iso}T12:00:00.000Z`,
    endDate: `${session.end.iso}T12:00:00.000Z`,
    weekOff: null as number | null,
    tuition: tuition.total,
    deposit: tuition.deposit,
    depositConfirmed: !tuition.depositTbc,
    openHouse: '',
  },
  home: {
    heroIntro: `A makeup-only school, founded and taught by working Chicago artists. The 12-week ${program.name} covers the fundamentals, every corner of the industry, and the business it takes to get booked.`,
    heroCaption: 'Photo: the school.',
    quote:
      'We built this school to close the gaps in Chicago’s makeup education and give artists exactly what they need to succeed.',
    story:
      'Chicago Makeup School is more than a school, it’s a concept. Founded and taught by working artists, we prepare students with creative mastery, career focus, business tools, and a community that supports them long after they graduate.',
    tagline: 'All levels. All backgrounds. Come learn with us.',
    storyCaption: 'Graduates with their certificates. Photo: the school.',
    storyAlt: 'A graduating class sits together in the studio lounge, each holding a framed certificate.',
  },
  program: {
    intro:
      'For people who want to learn makeup properly, make it a career, or take the skills they already have further. No experience needed.',
    classDay:
      'Chicago Makeup School is in person because makeup is learned with an instructor in the room: lecture and demonstration, then guided hands-on practice for every student. Some business classes are held over Zoom.',
    classCaption: 'Hands-on practice in the studio. Photo: the school.',
    classAlt: 'A student in gloves works on a classmate at the lit mirrors in the studio.',
  },
  faculty: faculty.map((f, i) => ({ ...f, bio: '', featured: i < 7 })),
};
