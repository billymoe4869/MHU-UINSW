export const BOBOT_STATUS = {
  HADIR: 1,
  IZIN: 0.5,
  SAKIT: 0.75,
  ALPA: 0,
};

export function hitungPersentase({ hadir = 0, izin = 0, sakit = 0, alpa = 0 }) {
  const total = hadir + izin + sakit + alpa;
  if (total === 0) return 0;

  const skor =
    hadir * BOBOT_STATUS.HADIR +
    izin * BOBOT_STATUS.IZIN +
    sakit * BOBOT_STATUS.SAKIT +
    alpa * BOBOT_STATUS.ALPA;

  return Number(((skor / total) * 100).toFixed(1));
}