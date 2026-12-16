import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_sections" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_sections" ADD COLUMN "roof_type" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_sections" DROP COLUMN "anchor";
  ALTER TABLE "services_sections" DROP COLUMN "roof_type";`)
}
