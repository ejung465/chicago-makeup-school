import * as migration_20261216_142928_initial from './20261216_142928_initial';
import * as migration_20261218_222519_storage_r2_fields from './20261218_222519_storage_r2_fields';

export const migrations = [
  {
    up: migration_20261216_142928_initial.up,
    down: migration_20261216_142928_initial.down,
    name: '20261216_142928_initial',
  },
  {
    up: migration_20261218_222519_storage_r2_fields.up,
    down: migration_20261218_222519_storage_r2_fields.down,
    name: '20261218_222519_storage_r2_fields'
  },
];
