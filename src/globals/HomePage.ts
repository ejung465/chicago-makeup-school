import type { GlobalConfig } from 'payload';
import { revalidateSite } from '../lib/revalidate';
import { defaults } from '../lib/defaults';

const d = defaults.home;

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  // Every save is kept (last 50): the Versions tab compares and restores earlier ones.
  versions: { max: 50 },
  label: 'Home page',
  admin: { group: 'Content', description: 'Text and photos on the home page. Dates and prices come from “Dates & prices”.' },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Top of page',
          fields: [
            { name: 'heroIntro', label: 'Intro paragraph', type: 'textarea', required: true, defaultValue: d.heroIntro },
            {
              name: 'heroPhoto',
              label: 'Main photo',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Tall photo beside the headline. Until one is chosen, the site shows a labelled placeholder.' },
            },
            { name: 'heroCaption', label: 'Main photo caption', type: 'text', defaultValue: d.heroCaption },
          ],
        },
        {
          label: 'Our story',
          fields: [
            { name: 'quote', label: 'Centered quote', type: 'textarea', required: true, defaultValue: d.quote },
            { name: 'story', label: 'Story paragraph', type: 'textarea', required: true, defaultValue: d.story },
            { name: 'tagline', label: 'Short line under the story', type: 'text', defaultValue: d.tagline },
            { name: 'storyPhoto', label: 'Photo', type: 'upload', relationTo: 'media' },
            { name: 'storyCaption', label: 'Photo caption', type: 'text', defaultValue: d.storyCaption },
          ],
        },
      ],
    },
  ],
  hooks: { afterChange: [() => revalidateSite()] },
};
