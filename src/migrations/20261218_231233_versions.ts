import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "_faculty_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar NOT NULL,
  	"version_role" varchar NOT NULL,
  	"version_credit" varchar,
  	"version_bio" varchar,
  	"version_headshot_id" integer,
  	"version_featured" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_session_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_session_name" varchar DEFAULT 'Winter 2027' NOT NULL,
  	"version_start_date" timestamp(3) with time zone DEFAULT '2027-01-26T12:00:00.000Z' NOT NULL,
  	"version_end_date" timestamp(3) with time zone DEFAULT '2027-04-22T12:00:00.000Z' NOT NULL,
  	"version_week_off" numeric,
  	"version_tuition" numeric DEFAULT 6500 NOT NULL,
  	"version_deposit" numeric DEFAULT 1000 NOT NULL,
  	"version_deposit_confirmed" boolean DEFAULT false,
  	"version_open_house" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_home_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_intro" varchar DEFAULT 'A makeup-only school, founded and taught by working Chicago artists. The 12-week Professional Makeup Career Program covers the fundamentals, every corner of the industry, and the business it takes to get booked.' NOT NULL,
  	"version_hero_photo_id" integer,
  	"version_hero_caption" varchar DEFAULT 'Photo: the school.',
  	"version_quote" varchar DEFAULT 'We built this school to close the gaps in Chicago’s makeup education and give artists exactly what they need to succeed.' NOT NULL,
  	"version_story" varchar DEFAULT 'Chicago Makeup School is more than a school, it’s a concept. Founded and taught by working artists, we prepare students with creative mastery, career focus, business tools, and a community that supports them long after they graduate.' NOT NULL,
  	"version_tagline" varchar DEFAULT 'All levels. All backgrounds. Come learn with us.',
  	"version_story_photo_id" integer,
  	"version_story_caption" varchar DEFAULT 'Graduates with their certificates. Photo: the school.',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_program_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_intro" varchar DEFAULT 'For people who want to learn makeup properly, make it a career, or take the skills they already have further. No experience needed.' NOT NULL,
  	"version_class_day" varchar DEFAULT 'Chicago Makeup School is in person because makeup is learned with an instructor in the room: lecture and demonstration, then guided hands-on practice for every student. Some business classes are held over Zoom.' NOT NULL,
  	"version_class_photo_id" integer,
  	"version_class_caption" varchar DEFAULT 'Hands-on practice in the studio. Photo: the school.',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "_faculty_v" ADD CONSTRAINT "_faculty_v_parent_id_faculty_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faculty"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faculty_v" ADD CONSTRAINT "_faculty_v_version_headshot_id_media_id_fk" FOREIGN KEY ("version_headshot_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_hero_photo_id_media_id_fk" FOREIGN KEY ("version_hero_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_story_photo_id_media_id_fk" FOREIGN KEY ("version_story_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_program_page_v" ADD CONSTRAINT "_program_page_v_version_class_photo_id_media_id_fk" FOREIGN KEY ("version_class_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "_faculty_v_parent_idx" ON "_faculty_v" USING btree ("parent_id");
  CREATE INDEX "_faculty_v_version_version__order_idx" ON "_faculty_v" USING btree ("version__order");
  CREATE INDEX "_faculty_v_version_version_headshot_idx" ON "_faculty_v" USING btree ("version_headshot_id");
  CREATE INDEX "_faculty_v_version_version_updated_at_idx" ON "_faculty_v" USING btree ("version_updated_at");
  CREATE INDEX "_faculty_v_version_version_created_at_idx" ON "_faculty_v" USING btree ("version_created_at");
  CREATE INDEX "_faculty_v_created_at_idx" ON "_faculty_v" USING btree ("created_at");
  CREATE INDEX "_faculty_v_updated_at_idx" ON "_faculty_v" USING btree ("updated_at");
  CREATE INDEX "_session_v_created_at_idx" ON "_session_v" USING btree ("created_at");
  CREATE INDEX "_session_v_updated_at_idx" ON "_session_v" USING btree ("updated_at");
  CREATE INDEX "_home_page_v_version_version_hero_photo_idx" ON "_home_page_v" USING btree ("version_hero_photo_id");
  CREATE INDEX "_home_page_v_version_version_story_photo_idx" ON "_home_page_v" USING btree ("version_story_photo_id");
  CREATE INDEX "_home_page_v_created_at_idx" ON "_home_page_v" USING btree ("created_at");
  CREATE INDEX "_home_page_v_updated_at_idx" ON "_home_page_v" USING btree ("updated_at");
  CREATE INDEX "_program_page_v_version_version_class_photo_idx" ON "_program_page_v" USING btree ("version_class_photo_id");
  CREATE INDEX "_program_page_v_created_at_idx" ON "_program_page_v" USING btree ("created_at");
  CREATE INDEX "_program_page_v_updated_at_idx" ON "_program_page_v" USING btree ("updated_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "_faculty_v" CASCADE;
  DROP TABLE "_session_v" CASCADE;
  DROP TABLE "_home_page_v" CASCADE;
  DROP TABLE "_program_page_v" CASCADE;`)
}
