import type { Access, CollectionConfig, FieldAccess } from 'payload';

// Editor accounts. Nini's, Lauren's and JPX's are created by the seed from environment variables;
// nobody can sign themselves up (creating users requires an admin).
//
// Two roles:
//   admin  - JPX. Manages accounts: creates, edits and deletes editors and sets roles.
//   editor - Nini and Lauren. Edit all site content and their own account (name, email, password),
//            but can't see other accounts, create or delete accounts, or change anyone's role.

type Role = 'admin' | 'editor';
const isAdmin = (user: unknown): boolean => (user as { role?: Role } | null)?.role === 'admin';

const adminOnly: Access = ({ req: { user } }) => isAdmin(user);
const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  if (isAdmin(user)) return true;
  return { id: { equals: user.id } };
};
// An admin can change other people's roles, but not their own: no accidental self-lockout.
const roleUpdate: FieldAccess = ({ req: { user }, id }) => isAdmin(user) && String(id) !== String(user?.id);

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Editor', plural: 'Editors' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Settings',
    // Editors reach their own login from the account menu (top right); the list is for admins.
    hidden: ({ user }) => !isAdmin(user),
  },
  auth: {
    // Signed out after 10 minutes without activity (mouse, keys, page changes). A "Stay logged in?"
    // prompt appears a minute before; any activity before then quietly extends the session.
    tokenExpiration: 10 * 60,
    maxLoginAttempts: 10,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: adminOnly,
    read: adminOrSelf,
    update: adminOrSelf,
    delete: adminOnly,
    unlock: adminOnly,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Admin (manages accounts)', value: 'admin' },
        { label: 'Editor (edits the website)', value: 'editor' },
      ],
      access: { create: ({ req: { user } }) => isAdmin(user), update: roleUpdate },
      admin: {
        position: 'sidebar',
        description: 'Editors change the website. Only admins can add, remove or change accounts.',
      },
    },
  ],
};
