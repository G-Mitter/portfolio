import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "google_reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"oculta" boolean DEFAULT false,
  	"nome" varchar,
  	"estrelas" numeric,
  	"comentario" varchar,
  	"publicado_em" timestamp(3) with time zone,
  	"review_id" varchar NOT NULL,
  	"foto_url" varchar,
  	"link" varchar,
  	"atualizado_em" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "google_reviews_id" integer;
  CREATE INDEX "google_reviews__order_idx" ON "google_reviews" USING btree ("_order");
  CREATE UNIQUE INDEX "google_reviews_review_id_idx" ON "google_reviews" USING btree ("review_id");
  CREATE INDEX "google_reviews_updated_at_idx" ON "google_reviews" USING btree ("updated_at");
  CREATE INDEX "google_reviews_created_at_idx" ON "google_reviews" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_google_reviews_fk" FOREIGN KEY ("google_reviews_id") REFERENCES "public"."google_reviews"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_google_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("google_reviews_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "google_reviews" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "google_reviews" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_google_reviews_fk";
  
  DROP INDEX "payload_locked_documents_rels_google_reviews_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "google_reviews_id";`)
}
