import * as migration_20261117_154932_initial from './20261117_154932_initial';
import * as migration_20261117_163348_content from './20261117_163348_content';
import * as migration_20261117_164116_admin_tools from './20261117_164116_admin_tools';
import * as migration_20261119_144801_blob_object_key from './20261119_144801_blob_object_key';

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
    name: '20261117_164116_admin_tools',
  },
  {
    up: migration_20261119_144801_blob_object_key.up,
    down: migration_20261119_144801_blob_object_key.down,
    name: '20261119_144801_blob_object_key'
  },
];
