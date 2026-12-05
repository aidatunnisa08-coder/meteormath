// data.js - pengaturan dan data game MeteorMath
const CONFIG = {
  NYAWA_AWAL: 5,          // nyawa saat game mulai
  NYAWA_MAKS: 7,          // batas nyawa dari power-up hati
  METEOR_PER_LEVEL: 8,    // jumlah meteor hancur untuk naik level
  PELUANG_POWERUP: 0.07,  // peluang meteor emas (7%)
  DURASI_FREEZE: 5,       // lama efek perlambat waktu (detik)
  KUNCI_REKOR: 'mm_best'  // nama penyimpanan rekor di browser
};

const OPERASI = ['+', '−', '×', '÷', '²', '()'];  // urutan jenis soal, dari yang termudah
const POWERUP = ['💣', '❄️', '❤️'];               // bom, perlambat, tambah nyawa