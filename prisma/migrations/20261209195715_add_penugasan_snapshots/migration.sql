ALTER TABLE "PenugasanPengurus"
ADD COLUMN "nama" TEXT,
ADD COLUMN "deskripsi" TEXT;

UPDATE "PenugasanPengurus" AS penugasan
SET "nama" = pengurus."nama"
FROM "Pengurus" AS pengurus
WHERE penugasan."pengurusId" = pengurus."id"
  AND penugasan."nama" IS NULL;

ALTER TABLE "PenugasanPengurus"
ALTER COLUMN "nama" SET NOT NULL;
