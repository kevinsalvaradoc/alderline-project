import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_services_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"image" varchar
  );
  
  CREATE TABLE "home_standard_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"pending" boolean
  );
  
  ALTER TABLE "photo_library" ADD COLUMN "interior_id" integer;
  ALTER TABLE "home" ADD COLUMN "interior_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "interior_text" varchar;
  ALTER TABLE "home" ADD COLUMN "interior_href" varchar;
  ALTER TABLE "home" ADD COLUMN "interior_image" varchar;
  ALTER TABLE "home" ADD COLUMN "areas_languages" varchar;
  ALTER TABLE "home_services_cards" ADD CONSTRAINT "home_services_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_standard_points" ADD CONSTRAINT "home_standard_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_faqs" ADD CONSTRAINT "home_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_services_cards_order_idx" ON "home_services_cards" USING btree ("_order");
  CREATE INDEX "home_services_cards_parent_id_idx" ON "home_services_cards" USING btree ("_parent_id");
  CREATE INDEX "home_standard_points_order_idx" ON "home_standard_points" USING btree ("_order");
  CREATE INDEX "home_standard_points_parent_id_idx" ON "home_standard_points" USING btree ("_parent_id");
  CREATE INDEX "home_faqs_order_idx" ON "home_faqs" USING btree ("_order");
  CREATE INDEX "home_faqs_parent_id_idx" ON "home_faqs" USING btree ("_parent_id");
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_interior_id_media_id_fk" FOREIGN KEY ("interior_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "photo_library_interior_idx" ON "photo_library" USING btree ("interior_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_services_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_standard_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_faqs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "home_services_cards" CASCADE;
  DROP TABLE "home_standard_points" CASCADE;
  DROP TABLE "home_faqs" CASCADE;
  ALTER TABLE "photo_library" DROP CONSTRAINT "photo_library_interior_id_media_id_fk";
  
  DROP INDEX "photo_library_interior_idx";
  ALTER TABLE "photo_library" DROP COLUMN "interior_id";
  ALTER TABLE "home" DROP COLUMN "interior_heading";
  ALTER TABLE "home" DROP COLUMN "interior_text";
  ALTER TABLE "home" DROP COLUMN "interior_href";
  ALTER TABLE "home" DROP COLUMN "interior_image";
  ALTER TABLE "home" DROP COLUMN "areas_languages";`)
}
