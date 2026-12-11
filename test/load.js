import http from 'k6/http';
import {check, sleep} from 'k6';

// konfigurasi skenario simulasi bertahap
export const options = {
    stages: [
        {duration: "30s", target: 10}, // naik dari 0 ke 10 pengunjung aktif
        {duration: "1m", target: 30}, // menahan di 30 pengunjung selama 1 menit
        {duration: "20s", target: 0}, // menurun kan ke 0 secara bertahap
    ],
    // batas kelulusan
    thresholds: {
        http_req_duration: ['p(95)<800'], // 95 request harus selesai di bawah 800ms
        http_req_failed: ['rate<0.01'],   // Tingkat error harus di bawah 1%
    }
};

const BASE_URL =  __ENV.BASE_URL || "http://localhost:3000";

export default function (){
    //  1. halaman beranda 
    const resHome = http.get(`${BASE_URL}/`);
    check(resHome, {'Beranda 200': (r) => r.status === 200});
    sleep(1);

    // 2. halaman kepengurusan (test query prisma)
    const resKepengurusan = http.get(`${BASE_URL}/kepengurusan`);
    check(resKepengurusan, {'Kepengurusan 200': (r) => r.status === 200});
    sleep(1);

    // 3. halaman berita dan fitur pencarian 
    const resBerita = http.get(`${BASE_URL}/berita`);
    check(resBerita, {'Berita 200': (r) => r.status === 200});
    sleep(1);

    const resPencarian = http.get(`${BASE_URL}/berita?q=mahasiswa`);
    check(resPencarian, {'Pencarian berita 200': (r) => r.status === 200});
    sleep(2)
} 