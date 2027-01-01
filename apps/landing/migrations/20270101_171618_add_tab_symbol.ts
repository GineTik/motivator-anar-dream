import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_process_tabs_symbol" AS ENUM('anxiety', 'feelings', 'thoughts', 'tension', 'zest', 'clarity');
  CREATE TYPE "public"."enum__pages_v_blocks_process_tabs_symbol" AS ENUM('anxiety', 'feelings', 'thoughts', 'tension', 'zest', 'clarity');
  ALTER TABLE "pages_blocks_process_tabs" ADD COLUMN "symbol" "enum_pages_blocks_process_tabs_symbol";
  ALTER TABLE "_pages_v_blocks_process_tabs" ADD COLUMN "symbol" "enum__pages_v_blocks_process_tabs_symbol";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_process_tabs" DROP COLUMN "symbol";
  ALTER TABLE "_pages_v_blocks_process_tabs" DROP COLUMN "symbol";
  DROP TYPE "public"."enum_pages_blocks_process_tabs_symbol";
  DROP TYPE "public"."enum__pages_v_blocks_process_tabs_symbol";`)
}
