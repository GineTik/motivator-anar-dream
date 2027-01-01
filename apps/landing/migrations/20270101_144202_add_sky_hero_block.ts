import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_sky_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"is_hidden" boolean DEFAULT false,
  	"cta_button_url" varchar,
  	"cta_button_open_in_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sky_hero_locales" (
  	"heading" varchar,
  	"subtitle" varchar,
  	"cta_button_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sky_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_hidden" boolean DEFAULT false,
  	"cta_button_url" varchar,
  	"cta_button_open_in_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sky_hero_locales" (
  	"heading" varchar,
  	"subtitle" varchar,
  	"cta_button_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "is_hidden" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "is_hidden" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_sky_hero" ADD CONSTRAINT "pages_blocks_sky_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sky_hero_locales" ADD CONSTRAINT "pages_blocks_sky_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sky_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sky_hero" ADD CONSTRAINT "_pages_v_blocks_sky_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sky_hero_locales" ADD CONSTRAINT "_pages_v_blocks_sky_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sky_hero"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_sky_hero_order_idx" ON "pages_blocks_sky_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_sky_hero_parent_id_idx" ON "pages_blocks_sky_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sky_hero_path_idx" ON "pages_blocks_sky_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sky_hero_locales_locale_parent_id_unique" ON "pages_blocks_sky_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sky_hero_order_idx" ON "_pages_v_blocks_sky_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sky_hero_parent_id_idx" ON "_pages_v_blocks_sky_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sky_hero_path_idx" ON "_pages_v_blocks_sky_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sky_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_sky_hero_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_sky_hero" CASCADE;
  DROP TABLE "pages_blocks_sky_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sky_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_sky_hero_locales" CASCADE;
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "is_hidden";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "is_hidden";`)
}
