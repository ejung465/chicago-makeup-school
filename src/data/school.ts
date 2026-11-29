// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Single source of truth for every fact shown in the preview.
// Every value comes from chicagomakeupschool.com or its 2027 catalog (audited 2026-11-27).
// `tbc` marks values the school must confirm; the UI renders them with a "to be confirmed" tag.

export const school = {
  name: 'Chicago Makeup School',
  legalName: 'Chicago Makeup School LLC',
  address: {
    line1: '1770 W Berteau Ave, Suite 502',
    city: 'Chicago, IL 60613',
    mapsUrl: 'https://maps.google.com/?q=1770+W+Berteau+Ave+Suite+502+Chicago+IL+60613',
  },
  phone: { display: '224-587-5422', tel: '+12245875422' },
  email: 'info@chicagomakeupschool.com',
  admissions: { name: 'Lauren', role: 'Admissions', email: 'Lauren@ChicagoMakeupSchool.com' },
  instagram: { handle: '@chicago_makeup_school', url: 'https://www.instagram.com/chicago_makeup_school' },
  approval:
    'Approved by the Division of Private Business and Vocational Schools of the Illinois Board of Higher Education (IBHE).',
  transit: [
    { mode: 'CTA Brown Line', detail: 'Montrose or Irving Park, about a 7–10 minute walk' },
    { mode: 'CTA Bus', detail: 'Routes 50 (Damen) and 78 (Montrose)' },
    { mode: 'Metra', detail: 'Ravenswood (UP-North), about a 15–20 minute walk' },
    { mode: 'Parking', detail: 'Free street parking around the building' },
  ],
} as const;

export const program = {
  // Name as the owner uses it (client email, Nov 2026); the catalog and IBHE use catalogName.
  name: 'Professional Makeup Career Program',
  catalogName: 'Professional Artistry Program',
  label: 'Makeup Career Program',
  weeks: 12,
  daysPerWeek: 3,
  days: 'Tuesday, Wednesday & Thursday',
  daysShort: 'Tue · Wed · Thu',
  clockHours: 144,
  cohorts: [
    { id: 'day', name: 'Day', hours: '10:00 AM – 2:00 PM', short: '10a–2p' },
    { id: 'evening', name: 'Evening', hours: '6:00 PM – 10:00 PM', short: '6p–10p' },
  ],
  credential: 'Certificate of Completion',
  maxAbsences: 3,
} as const;

export const session = {
  name: 'Winter 2027',
  start: { iso: '2027-01-26', display: 'Tuesday, January 26, 2027', short: 'Jan 26' },
  // From the owner's email request (Nov 2026); not yet published on the school's site or calendar.
  end: { iso: '2027-04-22', display: 'Thursday, April 22, 2027', short: 'Apr 22', tbc: false },
  // Jan 26 → Apr 22 spans 13 calendar weeks for 12 weeks of class: one non-class week, not yet published.
  breakWeekTbc: true,
} as const;

export const tuition = {
  total: 6500,
  deposit: 1000, // Enroll page + catalog p.6. FAQ and refund policy say $800: confirm.
  depositTbc: true,
  balance: 5500,
  planProvider: 'Partial.ly',
  planFeeTbc: true, // $220 on the program page vs $300 in the catalog.
  methods: ['Cashier’s check', 'Card via Square (processing fees apply)', 'Monthly plan via Partial.ly (added fee)'],
  financialAid: false,
} as const;

export const included = [
  { item: 'Professional makeup kit', note: 'Curated pro kit' },
  { item: 'Brushes', note: 'Included with enrollment' },
  { item: 'Course handouts', note: 'Digital' },
  { item: 'Student headshots', note: 'Exit week' },
  { item: 'Portfolio photoshoot', note: 'With professional models' },
  { item: 'Mentorship', note: 'Mentor assigned on completion' },
  { item: 'Student discounts', note: 'With brand and supply partners' },
  { item: 'Alumni network', note: 'Resources and support' },
  { item: 'Certificate of Completion', note: 'On completing the program' },
] as const;

export type Module = 'fundamentals' | 'concentration' | 'business' | 'exit';

export const modules: Record<Module, { name: string; weeks: string; hours: number; blurb: string }> = {
  fundamentals: {
    name: 'Fundamentals',
    weeks: 'Weeks 1–4',
    hours: 48,
    blurb:
      'Where everyone starts. Color science, skin and complexion, structure, brows, lips and eyes, through to full glam, beauty over 50 and men’s grooming.',
  },
  concentration: {
    name: 'Areas of Concentration',
    weeks: 'Weeks 5–9',
    hours: 60,
    blurb:
      'A working week in each corner of the industry: bridal and red carpet, editorial and TV/film, tattoo coverage and SFX, stage and period, gender-affirming makeup and assisting.',
  },
  business: {
    name: 'Business & Marketing',
    weeks: 'Weeks 10–11',
    hours: 24,
    blurb:
      'Talent isn’t a business plan. Contracts and taxes, financial foundations, branding, content creation and your creative bio.',
  },
  exit: {
    name: 'Exit Week',
    weeks: 'Week 12',
    hours: 12,
    blurb: 'Photoshoot rehearsal, a portfolio shoot with pro models, student headshots and your certificate.',
  },
};

// Pigment for each pan of the 12-week palette.
export const curriculum: {
  week: number;
  module: Module;
  title: string;
  classes: string[];
  pigment: string;
  shade: string;
  dark?: boolean;
}[] = [
  { week: 1, module: 'fundamentals', title: 'Foundations', pigment: '#E9D3BE', shade: 'Bisque',
    classes: ['Inside the Industry + Kit Foundations', 'Color Science + Face Charts', 'Skin & Complexion + Color Matching'] },
  { week: 2, module: 'fundamentals', title: 'Complexion & Structure', pigment: '#C99A78', shade: 'Sand',
    classes: ['Complexion Mastery: Deep Skin Tones', 'Sculpt, Structure, Brow and Lips', 'Eye Fundamentals: Blending & Shape'] },
  { week: 3, module: 'fundamentals', title: 'Eyes & Glam', pigment: '#9C6647', shade: 'Toffee', dark: true,
    classes: ['Advanced Eye Techniques', 'Clean, Natural & Soft Glam', 'Full Glam Application'] },
  { week: 4, module: 'fundamentals', title: 'Range & Review', pigment: '#5E3A28', shade: 'Espresso', dark: true,
    classes: ['Beauty Over 50', 'Men’s Grooming', 'Test + Hands-on'] },
  { week: 5, module: 'concentration', title: 'Client-Focused Beauty', pigment: '#B5485A', shade: 'Rosewood', dark: true,
    classes: ['Bridal', 'Red Carpet Makeup', 'Fashion Week: Runway Essentials'] },
  { week: 6, module: 'concentration', title: 'Media Makeup', pigment: '#C9772E', shade: 'Saffron', dark: true,
    classes: ['Creative Editorial', 'Makeup for TV & Film', 'Camera Ready Live'] },
  { week: 7, module: 'concentration', title: 'Coverage & Basic SFX', pigment: '#5F6B3A', shade: 'Moss', dark: true,
    classes: ['Tattoo Coverage for Camera & Clients', 'Basic SFX (two days)'] },
  { week: 8, module: 'concentration', title: 'Stage, Character & Period', pigment: '#2F4A63', shade: 'Indigo', dark: true,
    classes: ['Theatrical Makeup (two days)', 'Period & Era-Inspired Makeup'] },
  { week: 9, module: 'concentration', title: 'Contextual Applications', pigment: '#6B3F6E', shade: 'Plum', dark: true,
    classes: ['Gender-Affirming Makeup', 'Assisting 101', 'Speed Challenge: Full Glam'] },
  { week: 10, module: 'business', title: 'Business Foundations', pigment: '#8B4A2B', shade: 'Umber', dark: true,
    classes: ['Industry & Business Foundations', 'Contracts + Taxes', 'Financial Foundations (guest industry speaker)'] },
  { week: 11, module: 'business', title: 'Brand & Marketing', pigment: '#6E1A28', shade: 'Oxblood', dark: true,
    classes: ['Branding & Marketing', 'Content Creation', 'Creative Bio Development'] },
  { week: 12, module: 'exit', title: 'Exit Week', pigment: '#16110F', shade: 'Ink', dark: true,
    classes: ['Photoshoot Rehearsal', 'Photoshoot Day', 'Student Headshots + Graduate Certificate'] },
];

export const faculty = [
  { name: 'Nini Jenkins', role: 'Owner & Educator', credit: 'IATSE Local 476' },
  { name: 'Lauren Taylor', role: 'Director of Education', credit: '20 years; partner, We Only Do Pretty (bridal)' },
  { name: 'Jackie van Riet', role: 'Color Science · Complexion', credit: 'Teaches nationally' },
  { name: 'Andrea Samuels', role: 'Red Carpet', credit: 'Celebrity artist, Los Angeles' },
  { name: 'Mo Drennon', role: 'Gender-Affirming Makeup', credit: 'Editorial, film, awards shows' },
  { name: 'Krista D’Agostino', role: 'Stage Makeup', credit: 'Wig & makeup crew, Lyric Opera of Chicago' },
  { name: 'Shannon Rodriguez', role: 'Fashion · Runway · Editorial', credit: 'New York' },
  { name: 'Melissa Musseau', role: 'Eyes · Face Sculpting', credit: 'Local 476; TV sets' },
  { name: 'Mercedes Small', role: 'Deep Skin Tones · Basic Hair', credit: 'Campaigns, commercials' },
  { name: 'Pia Macias', role: 'Special Effects', credit: 'TV incl. Chicago PD' },
  { name: 'Christopher Carmichael', role: 'Contracts', credit: 'Attorney, Chicago' },
  { name: 'Ayeisha King', role: 'Camera Ready Live', credit: 'Network news & broadcast' },
  { name: 'Sam Terri', role: 'Taxes for Freelancers', credit: 'MUA & tax specialist' },
] as const;

export const requirements = [
  'No prior makeup experience or course prerequisites.',
  'At least 18 years old at enrollment, with a driver’s license or state ID. Ages 15–17 may enroll with written parental consent or a letter from their high school.',
  'High-school-level reading proficiency.',
  'No criminal background check.',
] as const;

// Catalog 2027, p.14 (refund schedule, verbatim in substance).
export const refundSchedule = [
  { when: 'Within 5 business days of admission', refund: '100%', note: 'Of tuition paid; registration fee excluded where permitted by law' },
  { when: 'Later, but more than 45 days before the start', refund: '90%' },
  { when: '45 days to 8 days before the start', refund: '60%' },
  { when: '7 days or fewer before the start', refund: 'No refund', note: 'Except where required by law' },
  { when: 'After the program begins', refund: 'No refund', note: 'Hardship withdrawal policy applies' },
] as const;

// Catalog 2027, p.19: Institutional Disclosures, Jul 1 2025 – Jun 30 2026.
export const outcomes = {
  period: 'July 1, 2025 – June 30, 2026',
  admitted: 27,
  completed: 16,
  stillEnrolled: 11,
  placedInField: 13,
  avgStartingSalary: 35000,
} as const;

export const nav = [
  { href: '/program', label: 'Program' },
  { href: '/enroll', label: 'Dates & Enrollment' },
  { href: '/faculty', label: 'Faculty' },
  { href: '/gallery', label: 'Student Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Visit' },
] as const;

export const footerNav = [
  { href: '/workshops', label: 'Workshops' },
  { href: '/catalog', label: '2027 Catalog' },
  { href: '/disclosures', label: 'Disclosures & Complaints' },
  { href: '/privacy', label: 'Privacy' },
] as const;

export const money = (n: number) => `$${n.toLocaleString('en-US')}`;
