import { defineField, defineType } from 'sanity';

// One document: the facts the school would change most often.
export const programSettings = defineType({
  name: 'programSettings',
  title: 'Dates, prices & photos',
  type: 'document',
  groups: [
    { name: 'dates', title: 'Session dates', default: true },
    { name: 'prices', title: 'Tuition' },
    { name: 'photos', title: 'Photos' },
  ],
  fields: [
    defineField({
      name: 'sessionName',
      title: 'Session name',
      description: 'Shown across the site, e.g. “Winter 2027”.',
      type: 'string',
      group: 'dates',
      initialValue: 'Winter 2027',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'startDate',
      title: 'First day of class',
      description: 'Classes meet Tuesday, Wednesday and Thursday. Pick the first Tuesday.',
      type: 'date',
      group: 'dates',
      initialValue: '2027-01-26',
      options: { dateFormat: 'dddd, MMMM D, YYYY' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'Last day of class',
      type: 'date',
      group: 'dates',
      initialValue: '2027-04-22',
      options: { dateFormat: 'dddd, MMMM D, YYYY' },
      validation: (r) =>
        r.required().custom((end, ctx) => {
          const start = (ctx.document as { startDate?: string })?.startDate;
          return !start || !end || end > start ? true : 'The last day must be after the first day.';
        }),
    }),
    defineField({
      name: 'tuition',
      title: 'Program tuition (USD)',
      description: 'The full price of the program, kit included.',
      type: 'number',
      group: 'prices',
      initialValue: 6500,
      validation: (r) => r.required().min(0).integer(),
    }),
    defineField({
      name: 'deposit',
      title: 'Registration deposit (USD)',
      description: 'Due with the enrollment forms; it comes off the tuition. The balance is worked out automatically.',
      type: 'number',
      group: 'prices',
      initialValue: 1000,
      validation: (r) =>
        r.required().min(0).integer().custom((dep, ctx) => {
          const t = (ctx.document as { tuition?: number })?.tuition;
          return t == null || dep == null || dep <= t ? true : 'The deposit can’t be more than the tuition.';
        }),
    }),
    ...(
      [
        ['heroPhoto', 'Home page: main photo', 'The large photo at the top of the home page.'],
        ['graduatesPhoto', 'Home page: graduates photo', 'Next to “Chicago Makeup School is more than a school…”.'],
        ['classPhoto', 'Program page: class-day photo', 'In the “A class day” section of the Program page.'],
      ] as const
    ).map(([name, title, description]) =>
      defineField({
        name,
        title,
        description,
        type: 'image',
        group: 'photos',
        options: { hotspot: true },
        fields: [
          defineField({
            name: 'alt',
            title: 'Describe the photo',
            description: 'For people using screen readers, e.g. “An instructor applies blush to a student at the mirrors.”',
            type: 'string',
          }),
        ],
      }),
    ),
  ],
  preview: { prepare: () => ({ title: 'Dates, prices & photos' }) },
});
