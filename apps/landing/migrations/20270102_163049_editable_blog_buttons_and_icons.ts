import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_footer_social_links_icon_style" AS ENUM('drawn', 'uploaded');
  CREATE TYPE "public"."enum__pages_v_blocks_footer_social_links_icon_style" AS ENUM('drawn', 'uploaded');
  CREATE TABLE "blog_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"timer_url" varchar DEFAULT '/timer' NOT NULL,
  	"book_url" varchar DEFAULT 'https://omnethea.com/en/istina' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "blog_page_locales" (
  	"day1_title" varchar NOT NULL,
  	"day1_text" varchar NOT NULL,
  	"day1_button_text" varchar NOT NULL,
  	"day1_url" varchar NOT NULL,
  	"day2_title" varchar NOT NULL,
  	"day2_text" varchar NOT NULL,
  	"day2_button_text" varchar NOT NULL,
  	"day2_url" varchar NOT NULL,
  	"day3_title" varchar NOT NULL,
  	"day3_text" varchar NOT NULL,
  	"day3_button_text" varchar NOT NULL,
  	"day3_url" varchar NOT NULL,
  	"day4_title" varchar NOT NULL,
  	"day4_text" varchar NOT NULL,
  	"day4_button_text" varchar NOT NULL,
  	"day4_url" varchar NOT NULL,
  	"day5_title" varchar NOT NULL,
  	"day5_text" varchar NOT NULL,
  	"day5_button_text" varchar NOT NULL,
  	"day5_url" varchar NOT NULL,
  	"timer_heading" varchar NOT NULL,
  	"timer_text" varchar NOT NULL,
  	"timer_button_text" varchar NOT NULL,
  	"book_heading" varchar NOT NULL,
  	"book_text" varchar NOT NULL,
  	"book_button_text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  UPDATE "timer_page_locales" SET
  	"invitation_heading" = COALESCE("invitation_heading", CASE WHEN "_locale" = 'ru' THEN 'Не знаешь, с чего начать?' ELSE 'Not sure where to begin?' END),
  	"invitation_button_text" = COALESCE("invitation_button_text", CASE WHEN "_locale" = 'ru' THEN 'Пять бесплатных дней' ELSE 'Five free days' END);
  ALTER TABLE "timer_page_locales" ALTER COLUMN "invitation_heading" SET NOT NULL;
  ALTER TABLE "timer_page_locales" ALTER COLUMN "invitation_button_text" SET NOT NULL;
  ALTER TABLE "pages_blocks_footer_social_links" ADD COLUMN "icon_style" "enum_pages_blocks_footer_social_links_icon_style" DEFAULT 'drawn';
  ALTER TABLE "_pages_v_blocks_footer_social_links" ADD COLUMN "icon_style" "enum__pages_v_blocks_footer_social_links_icon_style" DEFAULT 'drawn';
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "blog_page_find" boolean DEFAULT false;
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "timer_page_find" boolean DEFAULT false;
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "payload_mcp_tool_update_blog_page" boolean DEFAULT true;
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "payload_mcp_tool_update_timer_page" boolean DEFAULT true;
  ALTER TABLE "blog_page_locales" ADD CONSTRAINT "blog_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "blog_page_locales_locale_parent_id_unique" ON "blog_page_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "blog_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "blog_page_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "blog_page" CASCADE;
  DROP TABLE "blog_page_locales" CASCADE;
  ALTER TABLE "timer_page_locales" ALTER COLUMN "invitation_heading" DROP NOT NULL;
  ALTER TABLE "timer_page_locales" ALTER COLUMN "invitation_button_text" DROP NOT NULL;
  ALTER TABLE "pages_blocks_footer_social_links" DROP COLUMN "icon_style";
  ALTER TABLE "_pages_v_blocks_footer_social_links" DROP COLUMN "icon_style";
  ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "blog_page_find";
  ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "timer_page_find";
  ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "payload_mcp_tool_update_blog_page";
  ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "payload_mcp_tool_update_timer_page";
  DROP TYPE "public"."enum_pages_blocks_footer_social_links_icon_style";
  DROP TYPE "public"."enum__pages_v_blocks_footer_social_links_icon_style";`)
}
