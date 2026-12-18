import * as migration_20261216_142928_initial from './20261216_142928_initial';
import * as migration_20261218_222519_storage_r2_fields from './20261218_222519_storage_r2_fields';
import * as migration_20261218_223704_user_roles from './20261218_223704_user_roles';
import * as migration_20261218_231233_versions from './20261218_231233_versions';

export const migrations = [
  {
    up: migration_20261216_142928_initial.up,
    down: migration_20261216_142928_initial.down,
    name: '20261216_142928_initial',
  },
  {
    up: migration_20261218_222519_storage_r2_fields.up,
    down: migration_20261218_222519_storage_r2_fields.down,
    name: '20261218_222519_storage_r2_fields',
  },
  {
    up: migration_20261218_223704_user_roles.up,
    down: migration_20261218_223704_user_roles.down,
    name: '20261218_223704_user_roles',
  },
  {
    up: migration_20261218_231233_versions.up,
    down: migration_20261218_231233_versions.down,
    name: '20261218_231233_versions'
  },
];
