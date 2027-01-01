import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_header_style" AS ENUM('default', 'minimal');
  ALTER TABLE "header" ADD COLUMN "style" "enum_header_style" DEFAULT 'default' NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "header" DROP COLUMN "style";
  DROP TYPE "public"."enum_header_style";`)
}
