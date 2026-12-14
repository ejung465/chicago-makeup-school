import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { programSettings } from './studio/schema/programSettings';
import { structure } from './studio/structure';
import { SANITY_PROJECT_ID, SANITY_DATASET, SETTINGS_ID } from './sanity.env';

export default defineConfig({
  name: 'cms-demo',
  title: 'Chicago Makeup School',
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  basePath: '/studio',
  plugins: [structureTool({ structure, title: 'Content' })],
  schema: {
    types: [programSettings],
  },
  document: {
    // Singleton: no duplicate or delete.
    actions: (actions, ctx) =>
      ctx.schemaType === 'programSettings'
        ? actions.filter((a) => !['duplicate', 'delete', 'unpublish'].includes(a.action ?? ''))
        : actions,
    newDocumentOptions: (opts) => opts.filter((o) => o.templateId !== 'programSettings'),
  },
});

export { SETTINGS_ID };
