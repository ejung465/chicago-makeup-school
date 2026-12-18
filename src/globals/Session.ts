import type { GlobalConfig } from 'payload';
import { revalidateSite } from '../lib/revalidate';
import { defaults } from '../lib/defaults';

const chicagoDay = (v: unknown) =>
  v ? new Date(String(v)).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/Chicago' }) : '';

// Dates and prices: every date, calendar and price on the site is worked out from these fields.
export const Session: GlobalConfig = {
  slug: 'session',
  // Every save is kept (last 50): the Versions tab compares and restores earlier ones.
  versions: { max: 50 },
  label: 'Dates & prices',
  admin: {
    group: 'Content',
    description: 'The next session’s dates and the tuition. Every date and price on the site updates from here.',
  },
  access: { read: () => true },
  fields: [
    {
      name: 'sessionName',
      label: 'Session name',
      type: 'text',
      required: true,
      defaultValue: defaults.session.sessionName,
      admin: { description: 'Season and year, e.g. “Winter 2027”. The first word is used in “Apply for Winter”.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          label: 'First class',
          type: 'date',
          required: true,
          defaultValue: defaults.session.startDate,
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'EEE, MMM d, yyyy' }, width: '50%' },
          validate: (v: unknown) =>
            !v || chicagoDay(v) === 'Tuesday' ? true : 'Classes run Tuesday to Thursday, so the first class should be a Tuesday.',
        },
        {
          name: 'endDate',
          label: 'Last class',
          type: 'date',
          required: true,
          defaultValue: defaults.session.endDate,
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'EEE, MMM d, yyyy' }, width: '50%' },
          validate: (v: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
            if (!v) return true;
            if (siblingData?.startDate && new Date(String(v)) <= new Date(String(siblingData.startDate)))
              return 'The last class has to be after the first class.';
            return true;
          },
        },
      ],
    },
    {
      name: 'weekOff',
      label: 'Week with no classes (optional)',
      type: 'number',
      min: 1,
      max: 20,
      admin: {
        description:
          'If the term has a break, enter its week number from the calendar on the Enrollment page (e.g. 7). Leave empty while it isn’t decided; the site then marks it “to be confirmed”.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tuition',
          label: 'Tuition ($)',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: defaults.session.tuition,
          admin: { width: '50%', step: 50 },
        },
        {
          name: 'deposit',
          label: 'Registration deposit ($)',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: defaults.session.deposit,
          admin: { width: '50%', step: 50 },
          validate: (v: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
            typeof v === 'number' && typeof siblingData?.tuition === 'number' && v > siblingData.tuition
              ? 'The deposit can’t be more than the tuition.'
              : true,
        },
      ],
    },
    {
      name: 'depositConfirmed',
      label: 'Deposit amount is confirmed',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Tick this to remove the “confirm amount” tag next to the deposit.' },
    },
    {
      name: 'openHouse',
      label: 'Open House dates (optional)',
      type: 'text',
      admin: { description: 'e.g. “Saturday, January 9, 11 AM – 2 PM”. Leave empty and the site says “to be confirmed”.' },
    },
  ],
  hooks: { afterChange: [() => revalidateSite()] },
};
