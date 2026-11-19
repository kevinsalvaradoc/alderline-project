import * as migration_20261117_154932_initial from './20261117_154932_initial';
import * as migration_20261117_163348_content from './20261117_163348_content';
import * as migration_20261117_164116_admin_tools from './20261117_164116_admin_tools';

export const migrations = [
  {
    up: migration_20261117_154932_initial.up,
    down: migration_20261117_154932_initial.down,
    name: '20261117_154932_initial',
  },
  {
    up: migration_20261117_163348_content.up,
    down: migration_20261117_163348_content.down,
    name: '20261117_163348_content',
  },
  {
    up: migration_20261117_164116_admin_tools.up,
    down: migration_20261117_164116_admin_tools.down,
    name: '20261117_164116_admin_tools'
  },
];
