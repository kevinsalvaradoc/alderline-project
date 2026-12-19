import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN "google_write_review_url" varchar;
  ALTER TABLE "photo_library" ADD COLUMN "home_roofing_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "home_siding_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "siding_hero_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "siding_install_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "siding_repair_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "projects_hero_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "gutter_guard_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "roof_repair_work_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "gutters_hero_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "gutter_seamless_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "fascia_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "soffit_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "interior_room_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "ceiling_repair_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "painting_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "flooring_id" integer;
  ALTER TABLE "photo_library" ADD COLUMN "trim_carpentry_id" integer;
  ALTER TABLE "home" ADD COLUMN "reviews_lead" varchar;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_home_roofing_id_media_id_fk" FOREIGN KEY ("home_roofing_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_home_siding_id_media_id_fk" FOREIGN KEY ("home_siding_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_hero_id_media_id_fk" FOREIGN KEY ("siding_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_install_id_media_id_fk" FOREIGN KEY ("siding_install_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_repair_id_media_id_fk" FOREIGN KEY ("siding_repair_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_projects_hero_id_media_id_fk" FOREIGN KEY ("projects_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_gutter_guard_id_media_id_fk" FOREIGN KEY ("gutter_guard_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_roof_repair_work_id_media_id_fk" FOREIGN KEY ("roof_repair_work_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_gutters_hero_id_media_id_fk" FOREIGN KEY ("gutters_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_gutter_seamless_id_media_id_fk" FOREIGN KEY ("gutter_seamless_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_fascia_id_media_id_fk" FOREIGN KEY ("fascia_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_soffit_id_media_id_fk" FOREIGN KEY ("soffit_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_interior_room_id_media_id_fk" FOREIGN KEY ("interior_room_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_ceiling_repair_id_media_id_fk" FOREIGN KEY ("ceiling_repair_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_painting_id_media_id_fk" FOREIGN KEY ("painting_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_flooring_id_media_id_fk" FOREIGN KEY ("flooring_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_trim_carpentry_id_media_id_fk" FOREIGN KEY ("trim_carpentry_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "photo_library_home_roofing_idx" ON "photo_library" USING btree ("home_roofing_id");
  CREATE INDEX "photo_library_home_siding_idx" ON "photo_library" USING btree ("home_siding_id");
  CREATE INDEX "photo_library_siding_hero_idx" ON "photo_library" USING btree ("siding_hero_id");
  CREATE INDEX "photo_library_siding_install_idx" ON "photo_library" USING btree ("siding_install_id");
  CREATE INDEX "photo_library_siding_repair_idx" ON "photo_library" USING btree ("siding_repair_id");
  CREATE INDEX "photo_library_projects_hero_idx" ON "photo_library" USING btree ("projects_hero_id");
  CREATE INDEX "photo_library_gutter_guard_idx" ON "photo_library" USING btree ("gutter_guard_id");
  CREATE INDEX "photo_library_roof_repair_work_idx" ON "photo_library" USING btree ("roof_repair_work_id");
  CREATE INDEX "photo_library_gutters_hero_idx" ON "photo_library" USING btree ("gutters_hero_id");
  CREATE INDEX "photo_library_gutter_seamless_idx" ON "photo_library" USING btree ("gutter_seamless_id");
  CREATE INDEX "photo_library_fascia_idx" ON "photo_library" USING btree ("fascia_id");
  CREATE INDEX "photo_library_soffit_idx" ON "photo_library" USING btree ("soffit_id");
  CREATE INDEX "photo_library_interior_room_idx" ON "photo_library" USING btree ("interior_room_id");
  CREATE INDEX "photo_library_ceiling_repair_idx" ON "photo_library" USING btree ("ceiling_repair_id");
  CREATE INDEX "photo_library_painting_idx" ON "photo_library" USING btree ("painting_id");
  CREATE INDEX "photo_library_flooring_idx" ON "photo_library" USING btree ("flooring_id");
  CREATE INDEX "photo_library_trim_carpentry_idx" ON "photo_library" USING btree ("trim_carpentry_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_home_roofing_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_home_siding_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_siding_hero_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_siding_install_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_siding_repair_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_projects_hero_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_gutter_guard_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_roof_repair_work_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_gutters_hero_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_gutter_seamless_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_fascia_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_soffit_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_interior_room_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_ceiling_repair_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_painting_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_flooring_id_media_id_fk";
  
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_trim_carpentry_id_media_id_fk";
  
  DROP INDEX "photo_library_home_roofing_idx";
  DROP INDEX "photo_library_home_siding_idx";
  DROP INDEX "photo_library_siding_hero_idx";
  DROP INDEX "photo_library_siding_install_idx";
  DROP INDEX "photo_library_siding_repair_idx";
  DROP INDEX "photo_library_projects_hero_idx";
  DROP INDEX "photo_library_gutter_guard_idx";
  DROP INDEX "photo_library_roof_repair_work_idx";
  DROP INDEX "photo_library_gutters_hero_idx";
  DROP INDEX "photo_library_gutter_seamless_idx";
  DROP INDEX "photo_library_fascia_idx";
  DROP INDEX "photo_library_soffit_idx";
  DROP INDEX "photo_library_interior_room_idx";
  DROP INDEX "photo_library_ceiling_repair_idx";
  DROP INDEX "photo_library_painting_idx";
  DROP INDEX "photo_library_flooring_idx";
  DROP INDEX "photo_library_trim_carpentry_idx";
  ALTER TABLE "site_settings" DROP COLUMN "google_write_review_url";
  ALTER TABLE "photo_library" DROP COLUMN "home_roofing_id";
  ALTER TABLE "photo_library" DROP COLUMN "home_siding_id";
  ALTER TABLE "photo_library" DROP COLUMN "siding_hero_id";
  ALTER TABLE "photo_library" DROP COLUMN "siding_install_id";
  ALTER TABLE "photo_library" DROP COLUMN "siding_repair_id";
  ALTER TABLE "photo_library" DROP COLUMN "projects_hero_id";
  ALTER TABLE "photo_library" DROP COLUMN "gutter_guard_id";
  ALTER TABLE "photo_library" DROP COLUMN "roof_repair_work_id";
  ALTER TABLE "photo_library" DROP COLUMN "gutters_hero_id";
  ALTER TABLE "photo_library" DROP COLUMN "gutter_seamless_id";
  ALTER TABLE "photo_library" DROP COLUMN "fascia_id";
  ALTER TABLE "photo_library" DROP COLUMN "soffit_id";
  ALTER TABLE "photo_library" DROP COLUMN "interior_room_id";
  ALTER TABLE "photo_library" DROP COLUMN "ceiling_repair_id";
  ALTER TABLE "photo_library" DROP COLUMN "painting_id";
  ALTER TABLE "photo_library" DROP COLUMN "flooring_id";
  ALTER TABLE "photo_library" DROP COLUMN "trim_carpentry_id";
  ALTER TABLE "home" DROP COLUMN "reviews_lead";`)
}
