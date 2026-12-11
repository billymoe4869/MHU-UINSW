ALTER TABLE "Event" ADD COLUMN "slug" TEXT;

WITH event_slugs AS (
  SELECT
    "id",
    COALESCE(
      NULLIF(
        btrim(REGEXP_REPLACE(lower("title"), '[^a-z0-9]+', '-', 'g'), '-'),
        ''
      ),
      'kegiatan'
    ) AS "baseSlug"
  FROM "Event"
)
UPDATE "Event" AS event
SET "slug" = event_slugs."baseSlug" || '-' || event."id"
FROM event_slugs
WHERE event."id" = event_slugs."id";

ALTER TABLE "Event" ALTER COLUMN "slug" SET NOT NULL;

CREATE UNIQUE INDEX "Event_slug_key" ON "Event"("slug");
