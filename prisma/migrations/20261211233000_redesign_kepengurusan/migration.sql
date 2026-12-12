-- Remove only the legacy organization tables and reset the legacy division list.
ALTER TABLE "DivisiPeriode" DROP CONSTRAINT "DivisiPeriode_periodeId_fkey";
ALTER TABLE "DivisiPeriode" DROP CONSTRAINT "DivisiPeriode_divisiId_fkey";
ALTER TABLE "PenugasanPengurus" DROP CONSTRAINT "PenugasanPengurus_periodeId_fkey";
ALTER TABLE "PenugasanPengurus" DROP CONSTRAINT "PenugasanPengurus_pengurusId_fkey";
ALTER TABLE "PenugasanPengurus" DROP CONSTRAINT "PenugasanPengurus_divisiId_fkey";
ALTER TABLE "PenugasanPengurus" DROP CONSTRAINT "PenugasanPengurus_divisiPeriodeId_fkey";

DROP TABLE "PenugasanPengurus";
DROP TABLE "DivisiPeriode";
DROP TABLE "Pengurus";
DROP TABLE "PeriodeKepengurusan";

TRUNCATE TABLE "Divisi";

CREATE TABLE "Anggota" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "fotoUrl" TEXT,
    "deskripsi" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Anggota_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Periode" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "tahunMulai" INTEGER NOT NULL,
    "tahunSelesai" INTEGER NOT NULL,
    "isAktif" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Periode_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Kepengurusan" (
    "id" TEXT NOT NULL,
    "anggotaId" TEXT NOT NULL,
    "periodeId" TEXT NOT NULL,
    "divisiId" TEXT,
    "jabatan" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Kepengurusan_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Periode_slug_key" ON "Periode"("slug");
CREATE INDEX "Periode_tahunMulai_tahunSelesai_idx" ON "Periode"("tahunMulai", "tahunSelesai");
CREATE UNIQUE INDEX "Periode_isAktif_true_key" ON "Periode"("isAktif") WHERE "isAktif" = true;

CREATE INDEX "Divisi_urutan_nama_idx" ON "Divisi"("urutan", "nama");

CREATE INDEX "Kepengurusan_periodeId_divisiId_urutan_idx" ON "Kepengurusan"("periodeId", "divisiId", "urutan");
CREATE INDEX "Kepengurusan_anggotaId_idx" ON "Kepengurusan"("anggotaId");
CREATE INDEX "Kepengurusan_divisiId_idx" ON "Kepengurusan"("divisiId");
CREATE UNIQUE INDEX "Kepengurusan_anggotaId_periodeId_divisiId_jabatan_key"
    ON "Kepengurusan"("anggotaId", "periodeId", "divisiId", "jabatan");
CREATE UNIQUE INDEX "Kepengurusan_bph_anggota_periode_jabatan_key"
    ON "Kepengurusan"("anggotaId", "periodeId", "jabatan")
    WHERE "divisiId" IS NULL;

ALTER TABLE "Kepengurusan"
    ADD CONSTRAINT "Kepengurusan_anggotaId_fkey"
    FOREIGN KEY ("anggotaId") REFERENCES "Anggota"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Kepengurusan"
    ADD CONSTRAINT "Kepengurusan_periodeId_fkey"
    FOREIGN KEY ("periodeId") REFERENCES "Periode"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Kepengurusan"
    ADD CONSTRAINT "Kepengurusan_divisiId_fkey"
    FOREIGN KEY ("divisiId") REFERENCES "Divisi"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
