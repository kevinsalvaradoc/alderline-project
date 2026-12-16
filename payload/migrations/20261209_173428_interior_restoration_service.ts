import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_services_service_id" ADD VALUE 'interior-restoration';
  ALTER TYPE "public"."enum_projects_service" ADD VALUE 'interior-restoration';
  ALTER TYPE "public"."enum_reviews_service" ADD VALUE 'interior-restoration';
  ALTER TYPE "public"."enum_site_settings_core_services_service_id" ADD VALUE 'interior-restoration';
  ALTER TYPE "public"."enum_photo_library_work_photos_service" ADD VALUE 'interior-restoration';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" ALTER COLUMN "service_id" SET DATA TYPE text;
  DROP TYPE "public"."enum_services_service_id";
  CREATE TYPE "public"."enum_services_service_id" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  ALTER TABLE "services" ALTER COLUMN "service_id" SET DATA TYPE "public"."enum_services_service_id" USING "service_id"::"public"."enum_services_service_id";
  ALTER TABLE "projects" ALTER COLUMN "service" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_service";
  CREATE TYPE "public"."enum_projects_service" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  ALTER TABLE "projects" ALTER COLUMN "service" SET DATA TYPE "public"."enum_projects_service" USING "service"::"public"."enum_projects_service";
  ALTER TABLE "reviews" ALTER COLUMN "service" SET DATA TYPE text;
  DROP TYPE "public"."enum_reviews_service";
  CREATE TYPE "public"."enum_reviews_service" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  ALTER TABLE "reviews" ALTER COLUMN "service" SET DATA TYPE "public"."enum_reviews_service" USING "service"::"public"."enum_reviews_service";
  ALTER TABLE "site_settings_core_services" ALTER COLUMN "service_id" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_core_services_service_id";
  CREATE TYPE "public"."enum_site_settings_core_services_service_id" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  ALTER TABLE "site_settings_core_services" ALTER COLUMN "service_id" SET DATA TYPE "public"."enum_site_settings_core_services_service_id" USING "service_id"::"public"."enum_site_settings_core_services_service_id";
  ALTER TABLE "photo_library_work_photos" ALTER COLUMN "service" SET DATA TYPE text;
  DROP TYPE "public"."enum_photo_library_work_photos_service";
  CREATE TYPE "public"."enum_photo_library_work_photos_service" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  ALTER TABLE "photo_library_work_photos" ALTER COLUMN "service" SET DATA TYPE "public"."enum_photo_library_work_photos_service" USING "service"::"public"."enum_photo_library_work_photos_service";`)
}
