import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "timer_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"invitation_url" varchar DEFAULT 'https://omnethea.com/?ref=824232938579' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "timer_page_locales" (
  	"invitation_heading" varchar,
  	"invitation_button_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "timer_page_locales" ADD CONSTRAINT "timer_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."timer_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "timer_page_locales_locale_parent_id_unique" ON "timer_page_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "timer_page" CASCADE;
  DROP TABLE "timer_page_locales" CASCADE;`)
}
