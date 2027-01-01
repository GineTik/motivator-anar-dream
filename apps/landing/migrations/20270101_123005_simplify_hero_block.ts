import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" DROP CONSTRAINT "pages_blocks_hero_badge_icon_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_hero" DROP CONSTRAINT "pages_blocks_hero_person_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_hero" DROP CONSTRAINT "_pages_v_blocks_hero_badge_icon_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_hero" DROP CONSTRAINT "_pages_v_blocks_hero_person_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_hero_badge_badge_icon_idx";
  DROP INDEX "pages_blocks_hero_person_image_idx";
  DROP INDEX "_pages_v_blocks_hero_badge_badge_icon_idx";
  DROP INDEX "_pages_v_blocks_hero_person_image_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "badge_icon_id";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "person_image_id";
  ALTER TABLE "pages_blocks_hero_locales" DROP COLUMN "badge_text";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "badge_icon_id";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "person_image_id";
  ALTER TABLE "_pages_v_blocks_hero_locales" DROP COLUMN "badge_text";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" ADD COLUMN "badge_icon_id" integer;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "person_image_id" integer;
  ALTER TABLE "pages_blocks_hero_locales" ADD COLUMN "badge_text" varchar DEFAULT 'Space for inner awakening';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "badge_icon_id" integer;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "person_image_id" integer;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD COLUMN "badge_text" varchar DEFAULT 'Space for inner awakening';
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_badge_icon_id_media_id_fk" FOREIGN KEY ("badge_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_person_image_id_media_id_fk" FOREIGN KEY ("person_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_badge_icon_id_media_id_fk" FOREIGN KEY ("badge_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_person_image_id_media_id_fk" FOREIGN KEY ("person_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_badge_badge_icon_idx" ON "pages_blocks_hero" USING btree ("badge_icon_id");
  CREATE INDEX "pages_blocks_hero_person_image_idx" ON "pages_blocks_hero" USING btree ("person_image_id");
  CREATE INDEX "_pages_v_blocks_hero_badge_badge_icon_idx" ON "_pages_v_blocks_hero" USING btree ("badge_icon_id");
  CREATE INDEX "_pages_v_blocks_hero_person_image_idx" ON "_pages_v_blocks_hero" USING btree ("person_image_id");`)
}
