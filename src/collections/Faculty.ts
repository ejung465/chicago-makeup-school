import type { CollectionConfig } from 'payload';
import { revalidateSite } from '../lib/revalidate';

// Instructors. Drag rows in the list to change the order they appear on the site.
export const Faculty: CollectionConfig = {
  slug: 'faculty',
  // Every save is kept (last 50): open an instructor, then the Versions tab, to compare or restore.
  versions: { maxPerDoc: 50 },
  labels: { singular: 'Instructor', plural: 'Faculty' },
  orderable: true,
  defaultSort: '_order',
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'featured'],
    description: 'Drag rows to reorder. “Show on home page” picks who appears in the home page list.',
  },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', label: 'What they teach', type: 'text', required: true },
    { name: 'credit', label: 'Credit line', type: 'text', admin: { description: 'Short, e.g. “IATSE Local 476”.' } },
    { name: 'bio', type: 'textarea', admin: { description: 'Shown when someone taps the name. Leave empty and the site says the bio is coming.' } },
    { name: 'headshot', type: 'upload', relationTo: 'media' },
    { name: 'featured', label: 'Show on home page', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
  hooks: { afterChange: [() => revalidateSite()], afterDelete: [() => revalidateSite()] },
};
