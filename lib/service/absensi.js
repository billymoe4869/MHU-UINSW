import {prisma} from "@/lib/prisma";
import { hitungPersentase } from "../utils/absensi";




// mengambil anggota unik di periode tertentu
export async function getAnggotaPeriodeUnik(periodeId){
    const rows = await prisma.kepengurusan.findMany({
        where: {periodeId},
        select: {
            anggotaId: true,
            jabatan: true,
            divisi: {select: {nama: true, urutan: true}},
            anggota: {select: {id: true, nama: true, fotoUrl: true}}
        },
        orderBy: [{divisi: {urutan: "asc"}}, {urutan: "asc"}]
    });

    const map = new Map();

    for (const row of rows){
        if(!map.has(row.anggotaId)){
            map.set(row.anggotaId, {
                id: row.anggota.id,
                nama: row.anggota.nama,
                fotoUrl: row.anggota.fotoUrl,
                jabatanList: [row.jabatan],
                divisiList: row.divisi ? [row.divisi.nama] : ["BPH"],
            })
        } else {
            const item = map.get(row.anggotaId);

            item.jabatanList.push(row.jabatan);

            const namaDivisi = row.divisi?.nama ?? "BPH";

            if(!item.divisiList.includes(namaDivisi)){
                item.divisiList.push(namaDivisi)
            }
        }
    }

    return Array.from(map.values())
}

// Overview Presentase Rapat ke Rapat untuk tren dan Daftar Sesi
export async function getAbsensiOverview(periodeId){
    const [sesiList, grouped] = await Promise.all([
        prisma.sesiAbsensi.findMany({
            where: {periodeId},
            orderBy: {tanggal: "asc"},
            select: {
                id: true,
                judul: true,
                tanggal: true,
                catatan: true,
                createdBy: {select: {name: true}}
            }
        }),

        prisma.logAbsensi.groupBy({
            by: ["sesiId", "status"],
            where: {sesi: {periodeId}},
            _count: {_all: true}
        })
    ]);

    const statsMap = new Map();
    for (const g of grouped){
        if(!statsMap.has(g.sesiId)){
            statsMap.set(g.sesiId, {HADIR: 0, SAKIT: 0, IZIN: 0, ALPA: 0})
        }
        statsMap.get(g.sesiId)[g.status] = g._count._all
    }

    const sesiWithStats = sesiList.map((sesi) => {
        const counts = statsMap.get(sesi.id) ?? {HADIR: 0, SAKIT: 0, IZIN: 0, ALPA: 0};
        const rekap = {
            hadir: counts.HADIR,
            sakit: counts.SAKIT,
            izin: counts.IZIN,
            alpa: counts.ALPA
        };
        return {
            ...sesi,
            rekap,
            totalAnggota: rekap.hadir + rekap.izin + rekap.sakit + rekap.alpa,
            persentase: hitungPersentase(rekap)
        }
    });

    const rataRataPeriode = sesiWithStats.length === 0 ? 0 : Number((sesiWithStats.reduce((sum, s) => sum + s.persentase, 0) / sesiWithStats.length).toFixed(1));

    return {
        totalSesi: sesiWithStats.length,
        rataRataPeriode,
        sesiList: sesiWithStats
    }
} 

// Rekap Presentase per Anggota
export async function getRekapAnggota(periodeId) {
    const [anggotaList, grouped, totalSesi] = await Promise.all([
        getAnggotaPeriodeUnik(periodeId),
        prisma.logAbsensi.groupBy({
            by: ["anggotaId", "status"],
            where: {sesi: {periodeId}},
            _count: {_all: true}
        }),
        prisma.sesiAbsensi.count({where: {periodeId}})
    ]);


    const statsMap = new Map();

    for (const g of grouped) {
        if(!statsMap.has(g.anggotaId)){
            statsMap.set(g.anggotaId, {HADIR: 0, IZIN: 0, SAKIT: 0, ALPA: 0});
        }
        statsMap.get(g.anggotaId)[g.status] = g._count._all
    }

    return {
        totalSesi,
        anggotaRekap: anggotaList.map((anggota) => {
            const counts = statsMap.get(anggota.id) ?? {HADIR: 0, IZIN: 0, SAKIT: 0, ALPA: 0};
            const rekap = {
                hadir: counts.HADIR,
                izin: counts.IZIN,
                sakit: counts.SAKIT,
                alpa: counts.ALPA
            };

            return {
                ...anggota,
                rekap,
                totalTerCatat: rekap.hadir + rekap.izin + rekap.sakit + rekap.alpa,
                persentase: hitungPersentase(rekap)
            }
        })
    }
}
