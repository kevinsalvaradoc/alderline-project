import * as migration_20261117_154932_initial from './20261117_154932_initial';
import * as migration_20261117_163348_content from './20261117_163348_content';
import * as migration_20261117_164116_admin_tools from './20261117_164116_admin_tools';
import * as migration_20261119_144801_blob_object_key from './20261119_144801_blob_object_key';
import * as migration_20261209_163017_home_cta_heading from './20261209_163017_home_cta_heading';
import * as migration_20261209_173428_interior_restoration_service from './20261209_173428_interior_restoration_service';
import * as migration_20261209_174953_project_condition_result from './20261209_174953_project_condition_result';
import * as migration_20261209_175859_lead_form_v2 from './20261209_175859_lead_form_v2';
import * as migration_20261210_191129_home_v3 from './20261210_191129_home_v3';
import * as migration_20261210_191130_roofing_sections from './20261210_191130_roofing_sections';
import * as migration_20261210_191131_final_fields from './20261210_191131_final_fields';
import * as migration_20261210_191140_redesign_v2_copy from './20261210_191140_redesign_v2_copy';
import * as migration_20261210_191141_interior_restoration_page from './20261210_191141_interior_restoration_page';
import * as migration_20261210_191142_services_v2_copy from './20261210_191142_services_v2_copy';
import * as migration_20261210_191143_about_v2_copy from './20261210_191143_about_v2_copy';
import * as migration_20261210_191144_contact_towns_v2 from './20261210_191144_contact_towns_v2';
import * as migration_20261210_191145_landing_pages_v2 from './20261210_191145_landing_pages_v2';
import * as migration_20261210_191200_home_v3_copy from './20261210_191200_home_v3_copy';
import * as migration_20261213_155100_roofing_v3 from './20261213_155100_roofing_v3';
import * as migration_20261216_100000_services_v3 from './20261216_100000_services_v3';
import * as migration_20261218_120100_final_wording from './20261218_120100_final_wording';
import * as migration_20261218_120200_final_photos from './20261218_120200_final_photos';
import * as migration_20261220_120000_dec20_revisions from './20261220_120000_dec20_revisions';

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
    name: '20261119_144801_blob_object_key',
  },
  {
    up: migration_20261209_163017_home_cta_heading.up,
    down: migration_20261209_163017_home_cta_heading.down,
    name: '20261209_163017_home_cta_heading',
  },
  {
    up: migration_20261209_173428_interior_restoration_service.up,
    down: migration_20261209_173428_interior_restoration_service.down,
    name: '20261209_173428_interior_restoration_service',
  },
  {
    up: migration_20261209_174953_project_condition_result.up,
    down: migration_20261209_174953_project_condition_result.down,
    name: '20261209_174953_project_condition_result',
  },
  {
    up: migration_20261209_175859_lead_form_v2.up,
    down: migration_20261209_175859_lead_form_v2.down,
    name: '20261209_175859_lead_form_v2',
  },
  {
    up: migration_20261210_191129_home_v3.up,
    down: migration_20261210_191129_home_v3.down,
    name: '20261210_191129_home_v3',
  },
  {
    up: migration_20261210_191130_roofing_sections.up,
    down: migration_20261210_191130_roofing_sections.down,
    name: '20261210_191130_roofing_sections',
  },
  {
    up: migration_20261210_191131_final_fields.up,
    down: migration_20261210_191131_final_fields.down,
    name: '20261210_191131_final_fields',
  },
  {
    up: migration_20261210_191140_redesign_v2_copy.up,
    down: migration_20261210_191140_redesign_v2_copy.down,
    name: '20261210_191140_redesign_v2_copy',
  },
  {
    up: migration_20261210_191141_interior_restoration_page.up,
    down: migration_20261210_191141_interior_restoration_page.down,
    name: '20261210_191141_interior_restoration_page',
  },
  {
    up: migration_20261210_191142_services_v2_copy.up,
    down: migration_20261210_191142_services_v2_copy.down,
    name: '20261210_191142_services_v2_copy',
  },
  {
    up: migration_20261210_191143_about_v2_copy.up,
    down: migration_20261210_191143_about_v2_copy.down,
    name: '20261210_191143_about_v2_copy',
  },
  {
    up: migration_20261210_191144_contact_towns_v2.up,
    down: migration_20261210_191144_contact_towns_v2.down,
    name: '20261210_191144_contact_towns_v2',
  },
  {
    up: migration_20261210_191145_landing_pages_v2.up,
    down: migration_20261210_191145_landing_pages_v2.down,
    name: '20261210_191145_landing_pages_v2',
  },
  {
    up: migration_20261210_191200_home_v3_copy.up,
    down: migration_20261210_191200_home_v3_copy.down,
    name: '20261210_191200_home_v3_copy',
  },
  {
    up: migration_20261213_155100_roofing_v3.up,
    down: migration_20261213_155100_roofing_v3.down,
    name: '20261213_155100_roofing_v3',
  },
  {
    up: migration_20261216_100000_services_v3.up,
    down: migration_20261216_100000_services_v3.down,
    name: '20261216_100000_services_v3',
  },
  {
    up: migration_20261218_120100_final_wording.up,
    down: migration_20261218_120100_final_wording.down,
    name: '20261218_120100_final_wording',
  },
  {
    up: migration_20261218_120200_final_photos.up,
    down: migration_20261218_120200_final_photos.down,
    name: '20261218_120200_final_photos',
  },
  {
    up: migration_20261220_120000_dec20_revisions.up,
    down: migration_20261220_120000_dec20_revisions.down,
    name: '20261220_120000_dec20_revisions',
  },
];
