import type { CollectionConfig } from 'payload';

// Editor accounts. Nini's and Lauren's are created by the seed from environment variables;
// nobody can sign themselves up (creating users requires being logged in).
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Editor', plural: 'Editors' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email'], group: 'Settings' },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 14, // stay signed in for two weeks
    maxLoginAttempts: 10,
    lockTime: 10 * 60 * 1000,
  },
  fields: [{ name: 'name', type: 'text', required: true }],
};
