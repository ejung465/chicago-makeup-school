import type { GlobalConfig } from 'payload';
import { revalidateSite } from '../lib/revalidate';
import { defaults } from '../lib/defaults';

const d = defaults.program;

export const ProgramPage: GlobalConfig = {
  slug: 'program-page',
  // Every save is kept (last 50): the Versions tab compares and restores earlier ones.
  versions: { max: 50 },
  label: 'Program page',
  admin: { group: 'Content', description: 'Text and the class photo on the Program page.' },
  access: { read: () => true },
  fields: [
    { name: 'intro', label: 'Intro paragraph', type: 'textarea', required: true, defaultValue: d.intro },
    { name: 'classDay', label: '“A class day” paragraph', type: 'textarea', required: true, defaultValue: d.classDay },
    { name: 'classPhoto', label: 'Class photo', type: 'upload', relationTo: 'media' },
    { name: 'classCaption', label: 'Class photo caption', type: 'text', defaultValue: d.classCaption },
  ],
  hooks: { afterChange: [() => revalidateSite()] },
};
