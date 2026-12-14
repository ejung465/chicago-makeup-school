import { defineCliConfig } from 'sanity/cli';
import { SANITY_PROJECT_ID, SANITY_DATASET } from './sanity.env';

export default defineCliConfig({
  api: { projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET },
  // The Studio is served by the site itself at /studio (not on sanity.studio).
  project: { basePath: '/studio' },
  deployment: { autoUpdates: false },
});
