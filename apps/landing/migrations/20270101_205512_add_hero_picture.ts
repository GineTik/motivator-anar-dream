import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_picture" AS ENUM('aboveWater', 'ownImage');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_picture" AS ENUM('aboveWater', 'ownImage');
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "picture" "enum_pages_blocks_hero_picture" DEFAULT 'aboveWater';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "picture" "enum__pages_v_blocks_hero_picture" DEFAULT 'aboveWater';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" DROP COLUMN "picture";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "picture";
  DROP TYPE "public"."enum_pages_blocks_hero_picture";
  DROP TYPE "public"."enum__pages_v_blocks_hero_picture";`)
}
