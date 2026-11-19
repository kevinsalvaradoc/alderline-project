import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_service_id" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  CREATE TYPE "public"."enum_projects_service" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  CREATE TYPE "public"."enum_projects_property_type" AS ENUM('Residential', 'Commercial');
  CREATE TYPE "public"."enum_reviews_source" AS ENUM('Google', 'Direct');
  CREATE TYPE "public"."enum_reviews_service" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  CREATE TYPE "public"."enum_articles_topic" AS ENUM('Roofing', 'Flat Roofing', 'Siding', 'Gutters', 'Storm Damage', 'Exterior Maintenance');
  CREATE TYPE "public"."enum_landing_pages_form_preset_service" AS ENUM('Roofing', 'Siding', 'Gutters', 'Storm Damage & Restoration', 'Other / Not Sure');
  CREATE TYPE "public"."enum_landing_pages_form_preset_roof_type" AS ENUM('Roof Replacement', 'Roof Repair', 'Flat Roofing', 'Not Sure');
  CREATE TYPE "public"."enum_site_settings_trust_points_icon" AS ENUM('craft', 'talk', 'doc', 'shield', 'pin', 'building');
  CREATE TYPE "public"."enum_site_settings_core_services_service_id" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  CREATE TYPE "public"."enum_photo_library_work_photos_service" AS ENUM('roofing', 'siding', 'gutters', 'storm-damage-restoration');
  CREATE TABLE "services_sections_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "services_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "services_materials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_options_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "services_difference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_sales_deliverables_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_sales_protection_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "services_sales_unexpected_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "services_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"pending" boolean
  );
  
  CREATE TABLE "services_storm_damage_types_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_storm_assessment_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_storm_documentation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_storm_after_storm_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"path" varchar NOT NULL,
  	"service_id" "enum_services_service_id" NOT NULL,
  	"name" varchar NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"card_summary" varchar,
  	"hero_heading" varchar NOT NULL,
  	"hero_intro" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"stops_label" varchar,
  	"materials_eyebrow" varchar,
  	"materials_heading" varchar,
  	"materials_intro" varchar,
  	"options_eyebrow" varchar,
  	"options_heading" varchar,
  	"options_intro" varchar,
  	"options_note" varchar,
  	"applications_note" varchar,
  	"sales_proof_eyebrow" varchar,
  	"sales_proof_heading" varchar,
  	"sales_proof_lead" varchar,
  	"sales_proof_project_slug" varchar,
  	"sales_deliverables_eyebrow" varchar,
  	"sales_deliverables_heading" varchar,
  	"sales_deliverables_lead" varchar,
  	"sales_protection_heading" varchar,
  	"sales_unexpected_heading" varchar,
  	"sales_unexpected_policy" varchar,
  	"process_heading_title" varchar,
  	"process_heading_lead" varchar,
  	"faq_title" varchar,
  	"cta_title" varchar,
  	"cta_text" varchar,
  	"storm_damage_types_heading" varchar,
  	"storm_damage_types_lead" varchar,
  	"storm_assessment_heading" varchar,
  	"storm_assessment_body" varchar,
  	"storm_assessment_note" varchar,
  	"storm_documentation_heading" varchar,
  	"storm_documentation_body" varchar,
  	"storm_documentation_decisions_title" varchar,
  	"storm_documentation_decisions_text" varchar,
  	"storm_after_storm_heading" varchar,
  	"storm_repair_or_replace_heading" varchar,
  	"storm_repair_or_replace_body" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "towns_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "towns_housing_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "towns_housing_issues" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "towns_weather_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "towns_permits_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "towns_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"pending" boolean
  );
  
  CREATE TABLE "towns" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"heading" varchar NOT NULL,
  	"housing_heading" varchar,
  	"weather_heading" varchar,
  	"permits_heading" varchar,
  	"service_notes_roofing" varchar,
  	"service_notes_siding" varchar,
  	"service_notes_gutters" varchar,
  	"service_notes_storm_damage_restoration" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "towns_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_description" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "projects_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "projects_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before_id" integer NOT NULL,
  	"after_id" integer NOT NULL,
  	"caption" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"service" "enum_projects_service" NOT NULL,
  	"town" varchar,
  	"completed" varchar,
  	"duration" varchar,
  	"property_type" "enum_projects_property_type",
  	"featured" boolean,
  	"summary" varchar NOT NULL,
  	"cover_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"rating" numeric NOT NULL,
  	"text" varchar NOT NULL,
  	"date" varchar NOT NULL,
  	"source" "enum_reviews_source",
  	"url" varchar,
  	"service" "enum_reviews_service",
  	"town" varchar,
  	"published" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "articles_blocks_p" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_h2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_h3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_related" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"topic" "enum_articles_topic" NOT NULL,
  	"published" varchar NOT NULL,
  	"updated" varchar,
  	"reading_minutes" numeric NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"excerpt" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "articles_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"placeholder" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "landing_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"service_path" varchar NOT NULL,
  	"form_preset_service" "enum_landing_pages_form_preset_service" NOT NULL,
  	"form_preset_roof_type" "enum_landing_pages_form_preset_roof_type",
  	"hero_eyebrow" varchar,
  	"hero_intro" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"form_heading" varchar NOT NULL,
  	"form_text" varchar,
  	"faq_count" numeric DEFAULT 5,
  	"closing_heading" varchar NOT NULL,
  	"closing_text" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "landing_pages_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_trust_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_site_settings_trust_points_icon" NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_project_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_core_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"service_id" "enum_site_settings_core_services_service_id" NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"summary" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"legal_name" varchar NOT NULL,
  	"phone_display" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"address_street" varchar,
  	"address_city" varchar,
  	"address_region" varchar,
  	"address_postal_code" varchar,
  	"address_public" boolean,
  	"hours" varchar,
  	"service_area_text" varchar NOT NULL,
  	"base_location" varchar,
  	"mission" varchar,
  	"license_number" varchar,
  	"licensee_name" varchar,
  	"warranty_text" varchar,
  	"credentials_insured" boolean,
  	"credentials_insurance_text" varchar,
  	"google_review_url" varchar,
  	"features_instant_estimator" boolean,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "photo_library_work_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer NOT NULL,
  	"service" "enum_photo_library_work_photos_service" NOT NULL
  );
  
  CREATE TABLE "photo_library" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_id" integer,
  	"roofing_id" integer,
  	"roof_replacement_id" integer,
  	"roof_repair_id" integer,
  	"flat_roofing_id" integer,
  	"siding_id" integer,
  	"gutters_id" integer,
  	"storm_id" integer,
  	"about_id" integer,
  	"contact_id" integer,
  	"evening_id" integer,
  	"estate_id" integer,
  	"storm_damage_id" integer,
  	"gutter_detail_id" integer,
  	"gutter_home_id" integer,
  	"siding_vinyl_id" integer,
  	"siding_fiber_cement_id" integer,
  	"flat_parapet_id" integer,
  	"siding_wood_id" integer,
  	"siding_metal_id" integer,
  	"siding_stone_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_craft_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_eyebrow" varchar,
  	"hero_intro" varchar NOT NULL,
  	"hero_image" varchar,
  	"hero_secondary_label" varchar,
  	"hero_secondary_href" varchar,
  	"proof_eyebrow" varchar,
  	"proof_heading" varchar,
  	"proof_lead" varchar,
  	"proof_project_slug" varchar,
  	"services_eyebrow" varchar,
  	"services_heading" varchar,
  	"services_lead" varchar,
  	"standard_eyebrow" varchar,
  	"standard_heading" varchar,
  	"standard_lead" varchar,
  	"process_eyebrow" varchar,
  	"process_heading" varchar,
  	"process_lead" varchar,
  	"craft_eyebrow" varchar,
  	"craft_heading" varchar,
  	"craft_text" varchar,
  	"projects_eyebrow" varchar,
  	"projects_heading" varchar,
  	"projects_lead" varchar,
  	"reviews_eyebrow" varchar,
  	"reviews_heading" varchar,
  	"areas_eyebrow" varchar,
  	"areas_heading" varchar,
  	"areas_lead" varchar,
  	"resources_eyebrow" varchar,
  	"resources_heading" varchar,
  	"resources_lead" varchar,
  	"cta_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_story_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "about_coordinated_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"p" varchar NOT NULL
  );
  
  CREATE TABLE "about_coordinated_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "about_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"bio" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"intro" varchar NOT NULL,
  	"story_eyebrow" varchar,
  	"story_heading" varchar,
  	"coordinated_eyebrow" varchar,
  	"coordinated_heading" varchar,
  	"mission" varchar,
  	"areas" varchar,
  	"team_eyebrow" varchar,
  	"team_heading" varchar,
  	"team_intro" varchar,
  	"credentials_eyebrow" varchar,
  	"credentials_heading" varchar,
  	"cta_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"pending" boolean
  );
  
  CREATE TABLE "contact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"intro" varchar NOT NULL,
  	"form_heading" varchar,
  	"form_text" varchar,
  	"service_area" varchar,
  	"thanks_heading" varchar,
  	"thanks_text" varchar,
  	"confirmation_email_subject" varchar,
  	"confirmation_email_heading" varchar,
  	"confirmation_email_text" varchar,
  	"confirmation_email_summary_label" varchar,
  	"confirmation_email_urgent" varchar,
  	"confirmation_email_signoff" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "insights" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"intro" varchar,
  	"cta_title" varchar,
  	"cta_text" varchar,
  	"article_cta_title" varchar,
  	"article_cta_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "insights_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "service_areas_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "service_areas_climate_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "service_areas_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"pending" boolean
  );
  
  CREATE TABLE "service_areas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_intro" varchar,
  	"cities_eyebrow" varchar,
  	"cities_heading" varchar,
  	"cities_lead" varchar,
  	"cities_note" varchar,
  	"services_eyebrow" varchar,
  	"services_heading" varchar,
  	"climate_eyebrow" varchar,
  	"climate_heading" varchar,
  	"climate_lead" varchar,
  	"permits_heading" varchar,
  	"permits_text" varchar,
  	"cta_title" varchar,
  	"cta_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "coverage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "coverage_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "towns_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "reviews_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "articles_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "landing_pages_id" integer;
  ALTER TABLE "services_sections_body" ADD CONSTRAINT "services_sections_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_sections_points" ADD CONSTRAINT "services_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_sections" ADD CONSTRAINT "services_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_sections" ADD CONSTRAINT "services_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_materials_items" ADD CONSTRAINT "services_materials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_benefits" ADD CONSTRAINT "services_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_options_items" ADD CONSTRAINT "services_options_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_options_items" ADD CONSTRAINT "services_options_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_difference" ADD CONSTRAINT "services_difference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_sales_deliverables_items" ADD CONSTRAINT "services_sales_deliverables_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_sales_protection_body" ADD CONSTRAINT "services_sales_protection_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_sales_unexpected_body" ADD CONSTRAINT "services_sales_unexpected_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process" ADD CONSTRAINT "services_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faqs" ADD CONSTRAINT "services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_storm_damage_types_items" ADD CONSTRAINT "services_storm_damage_types_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_storm_assessment_items" ADD CONSTRAINT "services_storm_assessment_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_storm_documentation_items" ADD CONSTRAINT "services_storm_documentation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_storm_after_storm_steps" ADD CONSTRAINT "services_storm_after_storm_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_texts" ADD CONSTRAINT "services_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns_intro" ADD CONSTRAINT "towns_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns_housing_body" ADD CONSTRAINT "towns_housing_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns_housing_issues" ADD CONSTRAINT "towns_housing_issues_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns_weather_body" ADD CONSTRAINT "towns_weather_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns_permits_body" ADD CONSTRAINT "towns_permits_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns_faqs" ADD CONSTRAINT "towns_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "towns" ADD CONSTRAINT "towns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "towns_texts" ADD CONSTRAINT "towns_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_description" ADD CONSTRAINT "projects_description_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_challenges" ADD CONSTRAINT "projects_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_before_after" ADD CONSTRAINT "projects_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_before_after" ADD CONSTRAINT "projects_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_before_after" ADD CONSTRAINT "projects_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_texts" ADD CONSTRAINT "projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_p" ADD CONSTRAINT "articles_blocks_p_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_h2" ADD CONSTRAINT "articles_blocks_h2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_h3" ADD CONSTRAINT "articles_blocks_h3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_list" ADD CONSTRAINT "articles_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_callout" ADD CONSTRAINT "articles_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_related" ADD CONSTRAINT "articles_related_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_texts" ADD CONSTRAINT "articles_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "landing_pages" ADD CONSTRAINT "landing_pages_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "landing_pages_texts" ADD CONSTRAINT "landing_pages_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."landing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social" ADD CONSTRAINT "site_settings_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_trust_points" ADD CONSTRAINT "site_settings_trust_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_project_process" ADD CONSTRAINT "site_settings_project_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_values" ADD CONSTRAINT "site_settings_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_core_services" ADD CONSTRAINT "site_settings_core_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_texts" ADD CONSTRAINT "site_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "photo_library_work_photos" ADD CONSTRAINT "photo_library_work_photos_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library_work_photos" ADD CONSTRAINT "photo_library_work_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."photo_library"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_hero_id_media_id_fk" FOREIGN KEY ("hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_roofing_id_media_id_fk" FOREIGN KEY ("roofing_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_roof_replacement_id_media_id_fk" FOREIGN KEY ("roof_replacement_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_roof_repair_id_media_id_fk" FOREIGN KEY ("roof_repair_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_flat_roofing_id_media_id_fk" FOREIGN KEY ("flat_roofing_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_id_media_id_fk" FOREIGN KEY ("siding_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_gutters_id_media_id_fk" FOREIGN KEY ("gutters_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_storm_id_media_id_fk" FOREIGN KEY ("storm_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_about_id_media_id_fk" FOREIGN KEY ("about_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_contact_id_media_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_evening_id_media_id_fk" FOREIGN KEY ("evening_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_estate_id_media_id_fk" FOREIGN KEY ("estate_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_storm_damage_id_media_id_fk" FOREIGN KEY ("storm_damage_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_gutter_detail_id_media_id_fk" FOREIGN KEY ("gutter_detail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_gutter_home_id_media_id_fk" FOREIGN KEY ("gutter_home_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_vinyl_id_media_id_fk" FOREIGN KEY ("siding_vinyl_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_fiber_cement_id_media_id_fk" FOREIGN KEY ("siding_fiber_cement_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_flat_parapet_id_media_id_fk" FOREIGN KEY ("flat_parapet_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_wood_id_media_id_fk" FOREIGN KEY ("siding_wood_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_metal_id_media_id_fk" FOREIGN KEY ("siding_metal_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "photo_library" ADD CONSTRAINT "photo_library_siding_stone_id_media_id_fk" FOREIGN KEY ("siding_stone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_craft_points" ADD CONSTRAINT "home_craft_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_texts" ADD CONSTRAINT "home_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_story_body" ADD CONSTRAINT "about_story_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_coordinated_body" ADD CONSTRAINT "about_coordinated_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_coordinated_capabilities" ADD CONSTRAINT "about_coordinated_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_team_members" ADD CONSTRAINT "about_team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_team_members" ADD CONSTRAINT "about_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_next" ADD CONSTRAINT "contact_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_faqs" ADD CONSTRAINT "contact_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_texts" ADD CONSTRAINT "insights_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_areas_services_items" ADD CONSTRAINT "service_areas_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_areas_climate_items" ADD CONSTRAINT "service_areas_climate_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_areas_faqs" ADD CONSTRAINT "service_areas_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "coverage_texts" ADD CONSTRAINT "coverage_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."coverage"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_sections_body_order_idx" ON "services_sections_body" USING btree ("_order");
  CREATE INDEX "services_sections_body_parent_id_idx" ON "services_sections_body" USING btree ("_parent_id");
  CREATE INDEX "services_sections_points_order_idx" ON "services_sections_points" USING btree ("_order");
  CREATE INDEX "services_sections_points_parent_id_idx" ON "services_sections_points" USING btree ("_parent_id");
  CREATE INDEX "services_sections_order_idx" ON "services_sections" USING btree ("_order");
  CREATE INDEX "services_sections_parent_id_idx" ON "services_sections" USING btree ("_parent_id");
  CREATE INDEX "services_sections_image_idx" ON "services_sections" USING btree ("image_id");
  CREATE INDEX "services_materials_items_order_idx" ON "services_materials_items" USING btree ("_order");
  CREATE INDEX "services_materials_items_parent_id_idx" ON "services_materials_items" USING btree ("_parent_id");
  CREATE INDEX "services_benefits_order_idx" ON "services_benefits" USING btree ("_order");
  CREATE INDEX "services_benefits_parent_id_idx" ON "services_benefits" USING btree ("_parent_id");
  CREATE INDEX "services_options_items_order_idx" ON "services_options_items" USING btree ("_order");
  CREATE INDEX "services_options_items_parent_id_idx" ON "services_options_items" USING btree ("_parent_id");
  CREATE INDEX "services_options_items_image_idx" ON "services_options_items" USING btree ("image_id");
  CREATE INDEX "services_difference_order_idx" ON "services_difference" USING btree ("_order");
  CREATE INDEX "services_difference_parent_id_idx" ON "services_difference" USING btree ("_parent_id");
  CREATE INDEX "services_sales_deliverables_items_order_idx" ON "services_sales_deliverables_items" USING btree ("_order");
  CREATE INDEX "services_sales_deliverables_items_parent_id_idx" ON "services_sales_deliverables_items" USING btree ("_parent_id");
  CREATE INDEX "services_sales_protection_body_order_idx" ON "services_sales_protection_body" USING btree ("_order");
  CREATE INDEX "services_sales_protection_body_parent_id_idx" ON "services_sales_protection_body" USING btree ("_parent_id");
  CREATE INDEX "services_sales_unexpected_body_order_idx" ON "services_sales_unexpected_body" USING btree ("_order");
  CREATE INDEX "services_sales_unexpected_body_parent_id_idx" ON "services_sales_unexpected_body" USING btree ("_parent_id");
  CREATE INDEX "services_process_order_idx" ON "services_process" USING btree ("_order");
  CREATE INDEX "services_process_parent_id_idx" ON "services_process" USING btree ("_parent_id");
  CREATE INDEX "services_faqs_order_idx" ON "services_faqs" USING btree ("_order");
  CREATE INDEX "services_faqs_parent_id_idx" ON "services_faqs" USING btree ("_parent_id");
  CREATE INDEX "services_storm_damage_types_items_order_idx" ON "services_storm_damage_types_items" USING btree ("_order");
  CREATE INDEX "services_storm_damage_types_items_parent_id_idx" ON "services_storm_damage_types_items" USING btree ("_parent_id");
  CREATE INDEX "services_storm_assessment_items_order_idx" ON "services_storm_assessment_items" USING btree ("_order");
  CREATE INDEX "services_storm_assessment_items_parent_id_idx" ON "services_storm_assessment_items" USING btree ("_parent_id");
  CREATE INDEX "services_storm_documentation_items_order_idx" ON "services_storm_documentation_items" USING btree ("_order");
  CREATE INDEX "services_storm_documentation_items_parent_id_idx" ON "services_storm_documentation_items" USING btree ("_parent_id");
  CREATE INDEX "services_storm_after_storm_steps_order_idx" ON "services_storm_after_storm_steps" USING btree ("_order");
  CREATE INDEX "services_storm_after_storm_steps_parent_id_idx" ON "services_storm_after_storm_steps" USING btree ("_parent_id");
  CREATE INDEX "services__order_idx" ON "services" USING btree ("_order");
  CREATE UNIQUE INDEX "services_path_idx" ON "services" USING btree ("path");
  CREATE INDEX "services_hero_hero_image_idx" ON "services" USING btree ("hero_image_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services_texts_order_parent" ON "services_texts" USING btree ("order","parent_id");
  CREATE INDEX "towns_intro_order_idx" ON "towns_intro" USING btree ("_order");
  CREATE INDEX "towns_intro_parent_id_idx" ON "towns_intro" USING btree ("_parent_id");
  CREATE INDEX "towns_housing_body_order_idx" ON "towns_housing_body" USING btree ("_order");
  CREATE INDEX "towns_housing_body_parent_id_idx" ON "towns_housing_body" USING btree ("_parent_id");
  CREATE INDEX "towns_housing_issues_order_idx" ON "towns_housing_issues" USING btree ("_order");
  CREATE INDEX "towns_housing_issues_parent_id_idx" ON "towns_housing_issues" USING btree ("_parent_id");
  CREATE INDEX "towns_weather_body_order_idx" ON "towns_weather_body" USING btree ("_order");
  CREATE INDEX "towns_weather_body_parent_id_idx" ON "towns_weather_body" USING btree ("_parent_id");
  CREATE INDEX "towns_permits_body_order_idx" ON "towns_permits_body" USING btree ("_order");
  CREATE INDEX "towns_permits_body_parent_id_idx" ON "towns_permits_body" USING btree ("_parent_id");
  CREATE INDEX "towns_faqs_order_idx" ON "towns_faqs" USING btree ("_order");
  CREATE INDEX "towns_faqs_parent_id_idx" ON "towns_faqs" USING btree ("_parent_id");
  CREATE INDEX "towns__order_idx" ON "towns" USING btree ("_order");
  CREATE UNIQUE INDEX "towns_slug_idx" ON "towns" USING btree ("slug");
  CREATE INDEX "towns_image_idx" ON "towns" USING btree ("image_id");
  CREATE INDEX "towns_updated_at_idx" ON "towns" USING btree ("updated_at");
  CREATE INDEX "towns_created_at_idx" ON "towns" USING btree ("created_at");
  CREATE INDEX "towns_texts_order_parent" ON "towns_texts" USING btree ("order","parent_id");
  CREATE INDEX "projects_description_order_idx" ON "projects_description" USING btree ("_order");
  CREATE INDEX "projects_description_parent_id_idx" ON "projects_description" USING btree ("_parent_id");
  CREATE INDEX "projects_challenges_order_idx" ON "projects_challenges" USING btree ("_order");
  CREATE INDEX "projects_challenges_parent_id_idx" ON "projects_challenges" USING btree ("_parent_id");
  CREATE INDEX "projects_before_after_order_idx" ON "projects_before_after" USING btree ("_order");
  CREATE INDEX "projects_before_after_parent_id_idx" ON "projects_before_after" USING btree ("_parent_id");
  CREATE INDEX "projects_before_after_before_idx" ON "projects_before_after" USING btree ("before_id");
  CREATE INDEX "projects_before_after_after_idx" ON "projects_before_after" USING btree ("after_id");
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_cover_idx" ON "projects" USING btree ("cover_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects_texts_order_parent" ON "projects_texts" USING btree ("order","parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "reviews__order_idx" ON "reviews" USING btree ("_order");
  CREATE INDEX "reviews_updated_at_idx" ON "reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");
  CREATE INDEX "articles_blocks_p_order_idx" ON "articles_blocks_p" USING btree ("_order");
  CREATE INDEX "articles_blocks_p_parent_id_idx" ON "articles_blocks_p" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_p_path_idx" ON "articles_blocks_p" USING btree ("_path");
  CREATE INDEX "articles_blocks_h2_order_idx" ON "articles_blocks_h2" USING btree ("_order");
  CREATE INDEX "articles_blocks_h2_parent_id_idx" ON "articles_blocks_h2" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_h2_path_idx" ON "articles_blocks_h2" USING btree ("_path");
  CREATE INDEX "articles_blocks_h3_order_idx" ON "articles_blocks_h3" USING btree ("_order");
  CREATE INDEX "articles_blocks_h3_parent_id_idx" ON "articles_blocks_h3" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_h3_path_idx" ON "articles_blocks_h3" USING btree ("_path");
  CREATE INDEX "articles_blocks_list_order_idx" ON "articles_blocks_list" USING btree ("_order");
  CREATE INDEX "articles_blocks_list_parent_id_idx" ON "articles_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_list_path_idx" ON "articles_blocks_list" USING btree ("_path");
  CREATE INDEX "articles_blocks_callout_order_idx" ON "articles_blocks_callout" USING btree ("_order");
  CREATE INDEX "articles_blocks_callout_parent_id_idx" ON "articles_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_callout_path_idx" ON "articles_blocks_callout" USING btree ("_path");
  CREATE INDEX "articles_related_order_idx" ON "articles_related" USING btree ("_order");
  CREATE INDEX "articles_related_parent_id_idx" ON "articles_related" USING btree ("_parent_id");
  CREATE INDEX "articles__order_idx" ON "articles" USING btree ("_order");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_image_idx" ON "articles" USING btree ("image_id");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles_texts_order_parent" ON "articles_texts" USING btree ("order","parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "landing_pages__order_idx" ON "landing_pages" USING btree ("_order");
  CREATE UNIQUE INDEX "landing_pages_slug_idx" ON "landing_pages" USING btree ("slug");
  CREATE INDEX "landing_pages_hero_hero_image_idx" ON "landing_pages" USING btree ("hero_image_id");
  CREATE INDEX "landing_pages_updated_at_idx" ON "landing_pages" USING btree ("updated_at");
  CREATE INDEX "landing_pages_created_at_idx" ON "landing_pages" USING btree ("created_at");
  CREATE INDEX "landing_pages_texts_order_parent" ON "landing_pages_texts" USING btree ("order","parent_id");
  CREATE INDEX "site_settings_social_order_idx" ON "site_settings_social" USING btree ("_order");
  CREATE INDEX "site_settings_social_parent_id_idx" ON "site_settings_social" USING btree ("_parent_id");
  CREATE INDEX "site_settings_trust_points_order_idx" ON "site_settings_trust_points" USING btree ("_order");
  CREATE INDEX "site_settings_trust_points_parent_id_idx" ON "site_settings_trust_points" USING btree ("_parent_id");
  CREATE INDEX "site_settings_project_process_order_idx" ON "site_settings_project_process" USING btree ("_order");
  CREATE INDEX "site_settings_project_process_parent_id_idx" ON "site_settings_project_process" USING btree ("_parent_id");
  CREATE INDEX "site_settings_values_order_idx" ON "site_settings_values" USING btree ("_order");
  CREATE INDEX "site_settings_values_parent_id_idx" ON "site_settings_values" USING btree ("_parent_id");
  CREATE INDEX "site_settings_core_services_order_idx" ON "site_settings_core_services" USING btree ("_order");
  CREATE INDEX "site_settings_core_services_parent_id_idx" ON "site_settings_core_services" USING btree ("_parent_id");
  CREATE INDEX "site_settings_texts_order_parent" ON "site_settings_texts" USING btree ("order","parent_id");
  CREATE INDEX "photo_library_work_photos_order_idx" ON "photo_library_work_photos" USING btree ("_order");
  CREATE INDEX "photo_library_work_photos_parent_id_idx" ON "photo_library_work_photos" USING btree ("_parent_id");
  CREATE INDEX "photo_library_work_photos_photo_idx" ON "photo_library_work_photos" USING btree ("photo_id");
  CREATE INDEX "photo_library_hero_idx" ON "photo_library" USING btree ("hero_id");
  CREATE INDEX "photo_library_roofing_idx" ON "photo_library" USING btree ("roofing_id");
  CREATE INDEX "photo_library_roof_replacement_idx" ON "photo_library" USING btree ("roof_replacement_id");
  CREATE INDEX "photo_library_roof_repair_idx" ON "photo_library" USING btree ("roof_repair_id");
  CREATE INDEX "photo_library_flat_roofing_idx" ON "photo_library" USING btree ("flat_roofing_id");
  CREATE INDEX "photo_library_siding_idx" ON "photo_library" USING btree ("siding_id");
  CREATE INDEX "photo_library_gutters_idx" ON "photo_library" USING btree ("gutters_id");
  CREATE INDEX "photo_library_storm_idx" ON "photo_library" USING btree ("storm_id");
  CREATE INDEX "photo_library_about_idx" ON "photo_library" USING btree ("about_id");
  CREATE INDEX "photo_library_contact_idx" ON "photo_library" USING btree ("contact_id");
  CREATE INDEX "photo_library_evening_idx" ON "photo_library" USING btree ("evening_id");
  CREATE INDEX "photo_library_estate_idx" ON "photo_library" USING btree ("estate_id");
  CREATE INDEX "photo_library_storm_damage_idx" ON "photo_library" USING btree ("storm_damage_id");
  CREATE INDEX "photo_library_gutter_detail_idx" ON "photo_library" USING btree ("gutter_detail_id");
  CREATE INDEX "photo_library_gutter_home_idx" ON "photo_library" USING btree ("gutter_home_id");
  CREATE INDEX "photo_library_siding_vinyl_idx" ON "photo_library" USING btree ("siding_vinyl_id");
  CREATE INDEX "photo_library_siding_fiber_cement_idx" ON "photo_library" USING btree ("siding_fiber_cement_id");
  CREATE INDEX "photo_library_flat_parapet_idx" ON "photo_library" USING btree ("flat_parapet_id");
  CREATE INDEX "photo_library_siding_wood_idx" ON "photo_library" USING btree ("siding_wood_id");
  CREATE INDEX "photo_library_siding_metal_idx" ON "photo_library" USING btree ("siding_metal_id");
  CREATE INDEX "photo_library_siding_stone_idx" ON "photo_library" USING btree ("siding_stone_id");
  CREATE INDEX "home_craft_points_order_idx" ON "home_craft_points" USING btree ("_order");
  CREATE INDEX "home_craft_points_parent_id_idx" ON "home_craft_points" USING btree ("_parent_id");
  CREATE INDEX "home_texts_order_parent" ON "home_texts" USING btree ("order","parent_id");
  CREATE INDEX "about_story_body_order_idx" ON "about_story_body" USING btree ("_order");
  CREATE INDEX "about_story_body_parent_id_idx" ON "about_story_body" USING btree ("_parent_id");
  CREATE INDEX "about_coordinated_body_order_idx" ON "about_coordinated_body" USING btree ("_order");
  CREATE INDEX "about_coordinated_body_parent_id_idx" ON "about_coordinated_body" USING btree ("_parent_id");
  CREATE INDEX "about_coordinated_capabilities_order_idx" ON "about_coordinated_capabilities" USING btree ("_order");
  CREATE INDEX "about_coordinated_capabilities_parent_id_idx" ON "about_coordinated_capabilities" USING btree ("_parent_id");
  CREATE INDEX "about_team_members_order_idx" ON "about_team_members" USING btree ("_order");
  CREATE INDEX "about_team_members_parent_id_idx" ON "about_team_members" USING btree ("_parent_id");
  CREATE INDEX "about_team_members_photo_idx" ON "about_team_members" USING btree ("photo_id");
  CREATE INDEX "contact_next_order_idx" ON "contact_next" USING btree ("_order");
  CREATE INDEX "contact_next_parent_id_idx" ON "contact_next" USING btree ("_parent_id");
  CREATE INDEX "contact_faqs_order_idx" ON "contact_faqs" USING btree ("_order");
  CREATE INDEX "contact_faqs_parent_id_idx" ON "contact_faqs" USING btree ("_parent_id");
  CREATE INDEX "insights_texts_order_parent" ON "insights_texts" USING btree ("order","parent_id");
  CREATE INDEX "service_areas_services_items_order_idx" ON "service_areas_services_items" USING btree ("_order");
  CREATE INDEX "service_areas_services_items_parent_id_idx" ON "service_areas_services_items" USING btree ("_parent_id");
  CREATE INDEX "service_areas_climate_items_order_idx" ON "service_areas_climate_items" USING btree ("_order");
  CREATE INDEX "service_areas_climate_items_parent_id_idx" ON "service_areas_climate_items" USING btree ("_parent_id");
  CREATE INDEX "service_areas_faqs_order_idx" ON "service_areas_faqs" USING btree ("_order");
  CREATE INDEX "service_areas_faqs_parent_id_idx" ON "service_areas_faqs" USING btree ("_parent_id");
  CREATE INDEX "coverage_texts_order_parent" ON "coverage_texts" USING btree ("order","parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_towns_fk" FOREIGN KEY ("towns_id") REFERENCES "public"."towns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_landing_pages_fk" FOREIGN KEY ("landing_pages_id") REFERENCES "public"."landing_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_towns_id_idx" ON "payload_locked_documents_rels" USING btree ("towns_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_landing_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("landing_pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_sections_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_materials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_options_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_difference" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_sales_deliverables_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_sales_protection_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_sales_unexpected_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_storm_damage_types_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_storm_assessment_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_storm_documentation_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_storm_after_storm_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_housing_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_housing_issues" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_weather_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_permits_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "towns_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_description" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_challenges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_before_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_p" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_h2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_h3" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_callout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_related" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "landing_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "landing_pages_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_social" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_trust_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_project_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_core_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "photo_library_work_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "photo_library" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_craft_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_story_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_coordinated_body" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_coordinated_capabilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_next" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_areas_services_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_areas_climate_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_areas_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "coverage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "coverage_texts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services_sections_body" CASCADE;
  DROP TABLE "services_sections_points" CASCADE;
  DROP TABLE "services_sections" CASCADE;
  DROP TABLE "services_materials_items" CASCADE;
  DROP TABLE "services_benefits" CASCADE;
  DROP TABLE "services_options_items" CASCADE;
  DROP TABLE "services_difference" CASCADE;
  DROP TABLE "services_sales_deliverables_items" CASCADE;
  DROP TABLE "services_sales_protection_body" CASCADE;
  DROP TABLE "services_sales_unexpected_body" CASCADE;
  DROP TABLE "services_process" CASCADE;
  DROP TABLE "services_faqs" CASCADE;
  DROP TABLE "services_storm_damage_types_items" CASCADE;
  DROP TABLE "services_storm_assessment_items" CASCADE;
  DROP TABLE "services_storm_documentation_items" CASCADE;
  DROP TABLE "services_storm_after_storm_steps" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_texts" CASCADE;
  DROP TABLE "towns_intro" CASCADE;
  DROP TABLE "towns_housing_body" CASCADE;
  DROP TABLE "towns_housing_issues" CASCADE;
  DROP TABLE "towns_weather_body" CASCADE;
  DROP TABLE "towns_permits_body" CASCADE;
  DROP TABLE "towns_faqs" CASCADE;
  DROP TABLE "towns" CASCADE;
  DROP TABLE "towns_texts" CASCADE;
  DROP TABLE "projects_description" CASCADE;
  DROP TABLE "projects_challenges" CASCADE;
  DROP TABLE "projects_before_after" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_texts" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "reviews" CASCADE;
  DROP TABLE "articles_blocks_p" CASCADE;
  DROP TABLE "articles_blocks_h2" CASCADE;
  DROP TABLE "articles_blocks_h3" CASCADE;
  DROP TABLE "articles_blocks_list" CASCADE;
  DROP TABLE "articles_blocks_callout" CASCADE;
  DROP TABLE "articles_related" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "articles_texts" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "landing_pages" CASCADE;
  DROP TABLE "landing_pages_texts" CASCADE;
  DROP TABLE "site_settings_social" CASCADE;
  DROP TABLE "site_settings_trust_points" CASCADE;
  DROP TABLE "site_settings_project_process" CASCADE;
  DROP TABLE "site_settings_values" CASCADE;
  DROP TABLE "site_settings_core_services" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  DROP TABLE "photo_library_work_photos" CASCADE;
  DROP TABLE "photo_library" CASCADE;
  DROP TABLE "home_craft_points" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_texts" CASCADE;
  DROP TABLE "about_story_body" CASCADE;
  DROP TABLE "about_coordinated_body" CASCADE;
  DROP TABLE "about_coordinated_capabilities" CASCADE;
  DROP TABLE "about_team_members" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "contact_next" CASCADE;
  DROP TABLE "contact_faqs" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "insights" CASCADE;
  DROP TABLE "insights_texts" CASCADE;
  DROP TABLE "service_areas_services_items" CASCADE;
  DROP TABLE "service_areas_climate_items" CASCADE;
  DROP TABLE "service_areas_faqs" CASCADE;
  DROP TABLE "service_areas" CASCADE;
  DROP TABLE "coverage" CASCADE;
  DROP TABLE "coverage_texts" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_towns_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_reviews_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_articles_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_landing_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_towns_id_idx";
  DROP INDEX "payload_locked_documents_rels_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_reviews_id_idx";
  DROP INDEX "payload_locked_documents_rels_articles_id_idx";
  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  DROP INDEX "payload_locked_documents_rels_landing_pages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "towns_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "reviews_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "articles_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "landing_pages_id";
  DROP TYPE "public"."enum_services_service_id";
  DROP TYPE "public"."enum_projects_service";
  DROP TYPE "public"."enum_projects_property_type";
  DROP TYPE "public"."enum_reviews_source";
  DROP TYPE "public"."enum_reviews_service";
  DROP TYPE "public"."enum_articles_topic";
  DROP TYPE "public"."enum_landing_pages_form_preset_service";
  DROP TYPE "public"."enum_landing_pages_form_preset_roof_type";
  DROP TYPE "public"."enum_site_settings_trust_points_icon";
  DROP TYPE "public"."enum_site_settings_core_services_service_id";
  DROP TYPE "public"."enum_photo_library_work_photos_service";`)
}
