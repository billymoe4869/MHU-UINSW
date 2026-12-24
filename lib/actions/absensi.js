"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "../auth/require-admin";
import { prisma } from "../prisma";
import { getAnggotaPeriodeUnik } from "../service/absensi";


const VALID_STATUS = new Set(["HADIR", "SAKIT", "IZIN", "ALPA"]);


// 1. Membuat sesi rapat + auto-generate baris LogAbsensi semua anggota unik periode aktif
export async function createSesiAbsensi({judul, tanggal, catatan}){
    const user = await requireAdmin();

    if(!judul?.trim()) throw new Error("Judul rapat wajib diisi!");

    const parseDate = new Date(tanggal);
    if(Number.isNaN(parseDate.getTime())) throw new Error("Tanggal rapat tidak valid.");

    const periodeAktif = await prisma.periode.findFirst({
        where: {isAktif: true},
        select: {id: true}
    });
    if(!periodeAktif) throw new Error("Belum ada periode aktif");

    const anggotaList = await getAnggotaPeriodeUnik(periodeAktif.id);
    if(anggotaList.length === 0){
        throw new Error("Belum ada pengurus terdaftar dalam periode aktif")
    }

    const sesi = await prisma.$transaction(async (tx) => {
        const created = await tx.sesiAbsensi.create({
            data: {
                judul: judul.trim(),
                tanggal: parseDate,
                catatan: catatan?.trim() || null,
                periodeId: periodeAktif.id,
                createdById: user.id
            }
        });

        await tx.logAbsensi.createMany({
            data: anggotaList.map((a) => ({
                sesiId: created.id,
                anggotaId: a.id,
                status: "ALPA",
            }))
        });

        return created;
    })

    revalidatePath("/dashboard/absensi");
    return sesi;
}

// 2. menyimpan perubahan absensi dalam satu transaksi batch
export async function simpanBatchAbsensi(sesiId, entries){
    await requireAdmin();

    if(!sesiId || !Array.isArray(entries) || entries.length === 0){
        throw new Error("Data absensi tidak valid")
    }

    // mengelompokkan anggota tanpa keterangan berdasarkan status (maks 4 query updateMany)
    const groupedIds = {
        HADIR: [],
        IZIN: [],
        SAKIT: [],
        ALPA: []
    };

    const withNotes = [];

    for (const item of entries){
        if(!item.anggotaId || !VALID_STATUS.has(item.status)){
            throw new Error("status atau anggota tidak valid")
        }

        const keterangan = item.keterangan?.trim() || null;
        if(keterangan){
            withNotes.push({anggotaId: item.anggotaId, status: item.status, keterangan})
        } else {
            groupedIds[item.status].push(item.anggotaId)
        }
    }

    await prisma.$transaction(
        async (tx) => {
            // 1. update anggota tanpa keterangan (1 query per status yang terisi)
            for (const [status, ids] of Object.entries(groupedIds)){
               if(ids.length === 0) continue;

               await tx.logAbsensi.updateMany({
                where: {sesiId, anggotaId: {in: ids}},
                data: {status, keterangan: null}
               })
            }

            // 2. update individual hanya untuk baris yang punya keterangan
            for(const item of withNotes){
                await tx.logAbsensi.update({
                    where: {sesiId_anggotaId: {sesiId, anggotaId: item.anggotaId}},
                    data: {
                        status: item.status,
                        keterangan: item.keterangan,
                    }
                })
            }
        },
        {maxWait: 5000, timeout: 15000}
    )

    revalidatePath("/dashboard/absensi")
    revalidatePath(`/dashboard/absensi/${sesiId}`)

    return {success: true}
}

// 3. menghapus sesi rapat
export async function deleteSesiAbsensi(sesiId){
    const user = await requireAdmin();
    if(!sesiId) throw new Error("ID sesi tidak valid");

    await prisma.sesiAbsensi.delete({
        where: {id: sesiId}
    })

    revalidatePath("/dashboard/absensi");
    return {success: true}
}