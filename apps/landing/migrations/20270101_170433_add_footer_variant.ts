import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_footer_variant" AS ENUM('sky', 'classic');
  CREATE TYPE "public"."enum__pages_v_blocks_footer_variant" AS ENUM('sky', 'classic');
  ALTER TABLE "pages_blocks_footer" ADD COLUMN "variant" "enum_pages_blocks_footer_variant" DEFAULT 'sky';
  ALTER TABLE "_pages_v_blocks_footer" ADD COLUMN "variant" "enum__pages_v_blocks_footer_variant" DEFAULT 'sky';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_footer" DROP COLUMN "variant";
  ALTER TABLE "_pages_v_blocks_footer" DROP COLUMN "variant";
  DROP TYPE "public"."enum_pages_blocks_footer_variant";
  DROP TYPE "public"."enum__pages_v_blocks_footer_variant";`)
}
