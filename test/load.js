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
}