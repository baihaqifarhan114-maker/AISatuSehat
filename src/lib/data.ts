// ─────────────────────────────────────────────
// data.ts — Mock data untuk CDSS Cockpit
// Semua data dummy, siap disambung ke API SatuSehat
// ─────────────────────────────────────────────

export interface Pasien {
  nama: string;
  usia: number;
  jenisKelamin: "Laki-laki" | "Perempuan";
  noRM: string;
  jaminan: string;
  jaminanAktif: boolean;
}

export interface TandaVital {
  label: string;
  nilai: string;
  satuan: string;
  status: "normal" | "warning" | "danger";
}

export interface Alergi {
  nama: string;
  tipe: string;
}

export interface RiwayatPenyakit {
  nama: string;
  durasi: string;
}

export interface ObatRutin {
  nama: string;
  dosis: string;
  frekuensi: string;
}

export interface DiagnosisBanding {
  id: string;
  nama: string;
  kodeICD: string;
  keyakinan: number;
  rasional: string;
}

export interface SaranResep {
  id: string;
  nama: string;
  dosis: string;
  frekuensi: string;
  isUsulanBaru: boolean;
}

export interface InteraksiObat {
  tingkat: "rendah" | "sedang" | "tinggi";
  pesan: string;
  obat1: string;
  obat2: string;
}

export interface SOAPDraft {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface TranskripLine {
  speaker: "dokter" | "pasien";
  text: string;
}

// ─── Data Pasien ───────────────────────────

export const dataPasien: Pasien = {
  nama: "Tn. Sukarya Wijaya",
  usia: 58,
  jenisKelamin: "Laki-laki",
  noRM: "00-24-1187",
  jaminan: "BPJS Kesehatan",
  jaminanAktif: true,
};

// ─── Tanda Vital ───────────────────────────

export const dataTandaVital: TandaVital[] = [
  { label: "Tekanan Darah", nilai: "158/96", satuan: "mmHg", status: "danger" },
  { label: "Nadi", nilai: "88", satuan: "x/mnt", status: "normal" },
  { label: "Suhu", nilai: "36,7", satuan: "°C", status: "normal" },
  { label: "Berat Badan", nilai: "78", satuan: "kg", status: "normal" },
  { label: "SpO₂", nilai: "98", satuan: "%", status: "normal" },
];

// ─── Alergi ────────────────────────────────

export const dataAlergi: Alergi[] = [
  { nama: "Penisilin", tipe: "Obat" },
];

// ─── Riwayat Penyakit ──────────────────────

export const dataRiwayat: RiwayatPenyakit[] = [
  { nama: "Hipertensi", durasi: "6 tahun" },
  { nama: "Diabetes Melitus tipe 2", durasi: "4 tahun" },
];

// ─── Obat Rutin ────────────────────────────

export const dataObatRutin: ObatRutin[] = [
  { nama: "Amlodipin", dosis: "10 mg", frekuensi: "1x sehari" },
  { nama: "Metformin", dosis: "500 mg", frekuensi: "2x sehari" },
];

// ─── Keluhan Utama ─────────────────────────

export const keluhanUtama =
  "Pusing berputar dan dada terasa tidak nyaman sejak 3 hari.";

// ─── Diagnosis Banding (AI) ────────────────

export const dataDiagnosis: DiagnosisBanding[] = [
  {
    id: "dx-1",
    nama: "Hipertensi tidak terkontrol",
    kodeICD: "I10",
    keyakinan: 82,
    rasional:
      "TD 158/96 mmHg melebihi target <140/90. Riwayat hipertensi 6 tahun dengan terapi Amlodipin 10 mg. Keluhan pusing berputar konsisten dengan hipertensi tidak terkontrol.",
  },
  {
    id: "dx-2",
    nama: "Angina pektoris stabil",
    kodeICD: "I20.8",
    keyakinan: 64,
    rasional:
      "Rasa tidak nyaman di dada pada pasien dengan faktor risiko kardiovaskular multipel (hipertensi, DM tipe 2, usia >55 tahun, laki-laki). Perlu evaluasi EKG dan enzim jantung.",
  },
  {
    id: "dx-3",
    nama: "Vertigo perifer",
    kodeICD: "H81.1",
    keyakinan: 41,
    rasional:
      "Keluhan pusing berputar, namun tanpa gejala otonom berat. Kemungkinan BPPV perlu dievaluasi dengan manuver Dix-Hallpike.",
  },
];

// ─── Skor Risiko Kardiovaskular ────────────

export const risikoASCVD = {
  skor: 21,
  kategori: "Risiko Tinggi" as const,
  catatan:
    "Mengacu kalkulator risiko ASCVD 10 tahun. Validasi oleh dokter.",
  evidens: "Evidens RCT JMIR 2025",
};

// ─── Interaksi Obat ────────────────────────

export const dataInteraksi: InteraksiObat[] = [
  {
    tingkat: "sedang",
    pesan: "Penambahan NSAID dapat menurunkan efek antihipertensi Amlodipin dan meningkatkan risiko gangguan ginjal pada pasien DM.",
    obat1: "NSAID (baru)",
    obat2: "Amlodipin 10 mg",
  },
];

// ─── Saran e-Resep ─────────────────────────

export const dataSaranResep: SaranResep[] = [
  {
    id: "rx-1",
    nama: "Amlodipin",
    dosis: "10 mg",
    frekuensi: "1x sehari (pagi)",
    isUsulanBaru: false,
  },
  {
    id: "rx-2",
    nama: "Metformin",
    dosis: "500 mg",
    frekuensi: "2x sehari (pagi & malam)",
    isUsulanBaru: false,
  },
  {
    id: "rx-3",
    nama: "Betahistin",
    dosis: "6 mg",
    frekuensi: "3x sehari",
    isUsulanBaru: true,
  },
];

// ─── Draft SOAP ────────────────────────────

export const draftSOAP: SOAPDraft = {
  subjective:
    "Pasien laki-laki, 58 tahun, datang dengan keluhan pusing berputar dan rasa tidak nyaman di dada sejak 3 hari yang lalu. Pusing dirasakan terutama saat perubahan posisi, disertai mual ringan. Nyeri dada tidak menjalar, tidak dipengaruhi aktivitas fisik berat. Pasien rutin minum Amlodipin 10 mg dan Metformin 500 mg. Riwayat hipertensi 6 tahun, DM tipe 2. Alergi Penisilin.",
  objective:
    "Keadaan umum: tampak sakit ringan, kompos mentis. TD: 158/96 mmHg (hipertensi grade II), Nadi: 88x/mnt reguler, Suhu: 36,7°C, BB: 78 kg, SpO₂: 98%. Kepala: tidak ada nistagmus spontan. Thoraks: cor S1 S2 reguler, murmur (-), gallop (-). Pulmo: vesikuler +/+, wheezing -/-, ronkhi -/-. Abdomen: supel, nyeri tekan epigastrium (-).",
  assessment:
    "1. Hipertensi tidak terkontrol (I10)\n2. Observasi angina pektoris stabil (I20.8) — perlu evaluasi lanjut\n3. Vertigo perifer (H81.1) — kemungkinan BPPV\n4. Diabetes Melitus tipe 2 (E11) — terkontrol dengan Metformin",
  plan:
    "1. Lanjutkan Amlodipin 10 mg 1x1 pagi — evaluasi respons TD dalam 2 minggu\n2. Lanjutkan Metformin 500 mg 2x1 pagi & malam\n3. Tambah Betahistin 6 mg 3x1 untuk vertigo\n4. Edukasi: diet rendah garam, pantau TD rutin\n5. Rencana EKG 12 lead dan cek profil lipid — r/ rujuk poli jantung jika EKG abnormal\n6. Kontrol ulang 2 minggu",
};

// ─── Transkrip Percakapan (Mock) ───────────

export const dataTranskrip: TranskripLine[] = [
  { speaker: "dokter", text: "Selamat pagi, Pak Sukarya. Apa keluhan yang dirasakan hari ini?" },
  { speaker: "pasien", text: "Pagi, Dok. Sudah tiga hari ini saya pusing berputar, terutama kalau bangun tidur. Dada juga terasa tidak enak." },
  { speaker: "dokter", text: "Pusing berputarnya seperti apa, Pak? Apakah terasa ruangan berputar atau bapak yang oleng?" },
  { speaker: "pasien", text: "Seperti ruangan yang berputar, Dok. Kadang sampai mual." },
  { speaker: "dokter", text: "Kalau rasa tidak nyaman di dadanya, apakah nyeri tajam atau seperti tertindih? Menjalar ke lengan atau rahang tidak?" },
  { speaker: "pasien", text: "Bukan nyeri tajam, Dok. Lebih seperti sesak gitu. Tidak menjalar." },
  { speaker: "dokter", text: "Apakah keluhan dada ini muncul saat aktivitas berat atau saat istirahat juga?" },
  { speaker: "pasien", text: "Saat istirahat juga kadang terasa, Dok. Tapi memang lebih terasa kalau habis jalan agak jauh." },
  { speaker: "dokter", text: "Baik. Obat rutin masih diminum teratur, Pak? Amlodipin dan Metformin?" },
  { speaker: "pasien", text: "Iya, Dok. Masih rutin setiap hari." },
  { speaker: "dokter", text: "Bagus. Saya lihat tekanan darah Bapak hari ini cukup tinggi, 158/96. Saya perlu periksa lebih lanjut dan kita diskusikan rencana penanganannya ya." },
  { speaker: "pasien", text: "Baik, Dok. Terima kasih." },
];

// ─── Data Dokter ───────────────────────────

export const dataDokter = {
  nama: "dr. Sinta Maharani",
  spesialisasi: "Dokter Umum",
  avatar: "SM",
};

// ─── Nama Klinik ───────────────────────────

export const namaKlinik = "Klinik Arjawinangun Sehat";
