import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_leads_services" ADD VALUE 'Interior Restoration' BEFORE 'Storm Damage & Restoration';
  ALTER TYPE "public"."enum_leads_services" ADD VALUE 'Not Sure' BEFORE 'Storm Damage & Restoration';
  ALTER TYPE "public"."enum_landing_pages_form_preset_service" ADD VALUE 'Interior Restoration' BEFORE 'Storm Damage & Restoration';
  ALTER TYPE "public"."enum_landing_pages_form_preset_service" ADD VALUE 'Not Sure' BEFORE 'Storm Damage & Restoration';
  ALTER TABLE "leads" ADD COLUMN "zip" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads_services" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_leads_services";
  CREATE TYPE "public"."enum_leads_services" AS ENUM('Roofing', 'Siding', 'Gutters', 'Storm Damage & Restoration', 'Other / Not Sure');
  ALTER TABLE "leads_services" ALTER COLUMN "value" SET DATA TYPE "public"."enum_leads_services" USING "value"::"public"."enum_leads_services";
  ALTER TABLE "landing_pages" ALTER COLUMN "form_preset_service" SET DATA TYPE text;
  DROP TYPE "public"."enum_landing_pages_form_preset_service";
  CREATE TYPE "public"."enum_landing_pages_form_preset_service" AS ENUM('Roofing', 'Siding', 'Gutters', 'Storm Damage & Restoration', 'Other / Not Sure');
  ALTER TABLE "landing_pages" ALTER COLUMN "form_preset_service" SET DATA TYPE "public"."enum_landing_pages_form_preset_service" USING "form_preset_service"::"public"."enum_landing_pages_form_preset_service";
  ALTER TABLE "leads" DROP COLUMN "zip";`)
}
