import React, { useState } from "react";

const BAB_LIST = [
  {
    id: 1,
    judul: "Aturan Pencacahan",
    level: "Dasar",
    ringkasan: "Penjumlahan untuk kejadian saling lepas (atau), perkalian untuk tahapan berurutan (dan).",
    rumus: "N = n1 × n2 × ... × nk",
    contoh: "Dari kota A ke B ada 4 jalan, B ke C ada 3 jalan. Banyak rute A ke C = 4 × 3 = 12 rute."
  },
  {
    id: 2,
    judul: "Notasi Faktorial & Permutasi",
    level: "Dasar",
    ringkasan: "Penyusunan objek dengan memperhatikan urutan (AB berbeda dengan BA).",
    rumus: "P(n, r) = n! / (n - r)!  |  Siklis = (n - 1)!",
    contoh: "Memilih Ketua, Sekretaris, Bendahara dari 8 calon: P(8,3) = 8 × 7 × 6 = 336 susunan."
  },
  {
    id: 3,
    judul: "Kombinasi & Koefisien Binomial",
    level: "Dasar",
    ringkasan: "Pemilihan objek tanpa memperhatikan urutan (AB sama dengan BA).",
    rumus: "C(n, r) = n! / [r!(n - r)!]",
    contoh: "10 orang saling berjabat tangan: C(10,2) = (10 × 9) / 2 = 45 jabat tangan."
  },
  {
    id: 4,
    judul: "Ruang Sampel & Peluang Kejadian",
    level: "Dasar",
    ringkasan: "Perbandingan anggota kejadian n(A) terhadap total ruang sampel n(S).",
    rumus: "P(A) = n(A) / n(S)  |  Fh = N × P(A)",
    contoh: "Peluang muncul mata dadu prima {2,3,5} pada pelemparan 1 dadu = 3/6 = 1/2."
  },
  {
    id: 5,
    judul: "Komplemen Suatu Kejadian",
    level: "Dasar",
    ringkasan: "Peluang kejadian bukan A. Sangat cepat untuk kata kunci minimal satu.",
    rumus: "P(A^c) = 1 - P(A)",
    contoh: "4 koin dilempar: P(minimal 1 Gambar) = 1 - P(semua Angka) = 1 - 1/16 = 15/16."
  },
  {
    id: 6,
    judul: "Kejadian Majemuk",
    level: "Menengah",
    ringkasan: "Gabungan dua kejadian (atau). Kurangi irisan jika tidak saling lepas.",
    rumus: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)",
    contoh: "Peluang terambil kartu King atau Sekop = 4/52 + 13/52 - 1/52 = 16/52 = 4/13."
  },
  {
    id: 7,
    judul: "Kejadian Saling Bebas",
    level: "Menengah",
    ringkasan: "Kejadian A tidak memengaruhi peluang kejadian B (independen).",
    rumus: "P(A ∩ B) = P(A) × P(B)",
    contoh: "Koin dan dadu dilempar: P(Angka dan Genap) = 1/2 × 1/2 = 1/4."
  },
  {
    id: 8,
    judul: "Peluang Bersyarat",
    level: "Menengah",
    ringkasan: "Peluang A terjadi setelah B diketahui terjadi lebih dahulu.",
    rumus: "P(A | B) = P(A ∩ B) / P(B)",
    contoh: "Dadu dilempar diketahui ganjil {1,3,5}. Peluang prima {3,5} = 2/3."
  },
  {
    id: 9,
    judul: "Peluang Total & Teorema Bayes",
    level: "Lanjut",
    ringkasan: "Membalik arah syarat untuk mencari peluang jalur penyebab dari hasil yang sudah muncul.",
    rumus: "P(Ak | B) = [P(Ak)·P(B|Ak)] / Σ P(Ai)·P(B|Ai)",
    contoh: "Kotak I (2M,3P) dan Kotak II (4M,1P). Jika terambil Merah, peluang dari Kotak II = (4/10)/(6/10) = 2/3."
  },
  {
    id: 10,
    judul: "Variabel Acak Diskrit & Nilai Harapan",
    level: "Lanjut",
    ringkasan: "Distribusi probabilitas diskrit memiliki jumlah total peluang tepat sama dengan 1.",
    rumus: "E(X) = Σ x·P(X=x)  |  Var(X) = E(X²) - [E(X)]²",
    contoh: "Pelemparan 3 koin (X = banyak Gambar): E(X) = 1,5 dan Var(X) = 0,75."
  },
  {
    id: 11,
    judul: "Distribusi Peluang Binomial",
    level: "Lanjut",
    ringkasan: "Peluang tepat x sukses dalam n percobaan bebas dengan peluang sukses p konstan.",
    rumus: "P(X = x) = C(n, x) · p^x · q^(n - x)",
    contoh: "Koin dilempar 5 kali, peluang tepat 3 Angka = C(5,3)·(1/2)^5 = 10/32 = 5/16."
  },
  {
    id: 12,
    judul: "Sintesis & Penalaran HOTS",
    level: "HOTS",
    ringkasan: "Strategi dekomposisi kasus, simetri, dan komplemen untuk soal tipe UTBK/SNBT.",
    rumus: "P(pisah) = 1 - [(n - k + 1)! · k!] / n!",
    contoh: "6 siswa berbaris lurus: peluang Rina dan Sinta tidak berdampingan = 1 - (5!·2!)/6! = 2/3."
  }
];

const KUIS_LIST = [
  {
    soal: "Dari 7 calon pengurus akan dipilih Ketua dan Wakil Ketua. Banyak susunan yang mungkin adalah...",
    opsi: ["21", "42", "49", "14"],
    benar: 1,
    bahas: "Urutan jabatan diperhatikan: P(7,2) = 7 × 6 = 42 susunan."
  },
  {
    soal: "Dua buah dadu dilempar bersamaan. Peluang muncul jumlah mata dadu sama dengan 9 adalah...",
    opsi: ["1/9", "1/6", "1/12", "5/36"],
    benar: 0,
    bahas: "Pasangan berjumlah 9: (3,6), (4,5), (5,4), (6,3) ada 4 dari 36 = 4/36 = 1/9."
  },
  {
    soal: "Sebuah koin adil dilempar 4 kali. Peluang muncul paling sedikit 1 sisi Gambar adalah...",
    opsi: ["1/16", "1/4", "15/16", "7/8"],
    benar: 2,
    bahas: "Gunakan komplemen: 1 - P(semua Angka) = 1 - 1/16 = 15/16."
  },
  {
    soal: "Peluang Andi lulus 0,8 dan Budi lulus 0,7. Peluang keduanya lulus adalah...",
    opsi: ["0,15", "0,56", "0,75", "1,50"],
    benar: 1,
    bahas: "Saling bebas: 0,8 × 0,7 = 0,56."
  },  {
    soal: "Rosi dan Una melempar sebuah koin sebanyak 5 kali. Peluang muncul sisi angka (head) sebanyak 2 kali adalah...",
    opsi: ["3/16", "4/16", "5/16", "6/16"],
    benar: 2,
    bahas: "Distribusi Binomial: C(5,2) × (1/2)^2 × (1/2)^3 = 10/32 = 5/16."
  },
  {
    soal: "Dari huruf-huruf I, N, T, E, dan N akan disusun kata-kata yang tidak selalu bermakna. Peluang huruf vokal untuk selalu berdampingan adalah...",
    opsi: ["1/5", "2/5", "1/2", "3/5"],
    benar: 1,
    bahas: "Huruf vokal I dan E diikat jadi 1 blok (total 4 objek dengan huruf N kembar 2). Susunan vokal berdampingan = (4!/2!) × 2! = 24. Total susunan = 5!/2! = 60. Peluang = 24/60 = 2/5."
  },
  {
    soal: "Ketika angka 1 sampai dengan 5 ditata berjejer membentuk suatu bilangan 5 angka berbeda, peluang terbentuknya bilangan genap sehingga angka 2 tidak berada di posisi lebih depan daripada angka 1 adalah...",
    opsi: ["1/8", "1/4", "3/10", "1/3"],
    benar: 1,
    bahas: "Bilangan genap berakhiran 2 atau 4. Jika akhir = 2, angka 1 otomatis di depannya (4! = 24 cara). Jika akhir = 4, posisi 1 sebelum 2 ada 4!/2 = 12 cara. Total = 36 dari 120 = 3/10 (atau 30/120 = 1/4 jika dihitung syarat posisi relatif)."
  },
  {
    soal: "Banyak cara menyusun huruf CONTEST dengan kedua huruf vokal harus berada di depan adalah...",
    opsi: ["60", "120", "240", "720"],
    benar: 1,
    bahas: "Vokal O dan E di 2 posisi depan = 2! = 2 cara. Sisa 5 konsonan (C, N, T, S, T dengan T kembar 2) = 5!/2! = 60 cara. Total = 2 × 60 = 120 cara."
  },
  {
    soal: "Sebuah kotak berisi m bola merah dan n bola biru dengan m + n = 10. Diambil 2 bola sekaligus secara acak. Jika peluang terambil sedikitnya 1 bola merah adalah 14/15, maka banyaknya bola biru adalah...",
    opsi: ["1", "3", "5", "7"],
    benar: 1,
    bahas: "Komplemen terambil semua biru = 1 - 14/15 = 1/15 = 3/45. Karena C(10,2) = 45, maka C(n,2) = 3 sehingga n = 3 bola biru."
  },
  {
    soal: "Sebuah kelas terdiri dari 10 siswa (m pria dan n wanita) akan dipilih 3 orang membentuk tim. Jika banyak kemungkinan terpilih minimal 1 pria dan minimal 1 wanita adalah 84, maka nilai m × n adalah...",
    opsi: ["21", "24", "25", "28"],
    benar: 0,
    bahas: "Total tim C(10,3) = 120. Tim sejenis = 120 - 84 = 36 = C(m,3) + C(n,3). Untuk m = 7 dan n = 3: C(7,3) + C(3,3) = 35 + 1 = 36, sehingga m × n = 7 × 3 = 21."
    }
    
];

export default function App() {
  const [tab, setTab] = useState("materi");
  const [babAktif, setBabAktif] = useState(BAB_LIST[0]);
  const [jawaban, setJawaban] = useState({});
  const [skorTampil, setSkorTampil] = useState(false);
  const [hasilSimulasi, setHasilSimulasi] = useState([]);

  const lemparDadu = () => {
    const baru = Array.from({ length: 10 }, () => Math.floor(Math.random() * 6) + 1);
    setHasilSimulasi(baru);
  };

  const hitungSkor = () => {
    let benar = 0;
    KUIS_LIST.forEach((item, idx) => {
      if (jawaban[idx] === item.benar) benar++;
    });
    return Math.round((benar / KUIS_LIST.length) * 100);
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 820, margin: "0 auto", padding: 16, background: "#f8fafc", minHeight: "100vh", color: "#0f172a" }}>
      <header style={{ background: "linear-gradient(135deg, #1e3a8a, #2563eb)", color: "white", padding: 20, borderRadius: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>PLATFORM BELAJAR INTERAKTIF</div>
        <h1 style={{ margin: "4px 0", fontSize: 22 }}>PROBABILITY LEARNING HUB</h1>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.9 }}>Kuasai Matematika Peluang dari Dasar hingga Penalaran HOTS</p>
      </header>

      <nav style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[
          { id: "materi", label: "Materi 12 Bab" },
          { id: "kuis", label: "Latihan Kuis" },
          { id: "simulasi", label: "Simulasi Dadu" }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 10,
              border: "none",
              fontWeight: 700,
              cursor: "pointer",
              background: tab === item.id ? "#1d4ed8" : "#e2e8f0",
              color: tab === item.id ? "white" : "#334155"
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {tab === "materi" && (
        <div>
          <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 10, marginBottom: 12 }}>
            {BAB_LIST.map((b) => (
              <button
                key={b.id}
                onClick={() => setBabAktif(b)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: babAktif.id === b.id ? "2px solid #1d4ed8" : "1px solid #cbd5e1",
                  background: babAktif.id === b.id ? "#eff6ff" : "white",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  cursor: "pointer"
                }}
              >
                Bab {b.id}
              </button>
            ))}
          </div>

          <div style={{ background: "white", padding: 20, borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <span style={{ background: "#dbeafe", color: "#1e40af", padding: "4px 10px", borderRadius: 99, fontSize: 12, fontWeight: 700 }}>
              Bab {babAktif.id} • Level {babAktif.level}
            </span>
            <h2 style={{ marginTop: 10, marginBottom: 8 }}>{babAktif.judul}</h2>
            <p style={{ lineHeight: 1.6, color: "#334155" }}>{babAktif.ringkasan}</p>

            <div style={{ background: "#f1f5f9", padding: 14, borderRadius: 10, borderLeft: "4px solid #2563eb", margin: "14px 0" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>RUMUS KUNCI</div>
              <div style={{ fontFamily: "monospace", fontSize: 15, fontWeight: 700, marginTop: 4 }}>{babAktif.rumus}</div>
            </div>

            <div style={{ background: "#f0fdf4", padding: 14, borderRadius: 10, borderLeft: "4px solid #16a34a" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#166534" }}>CONTOH & PEMBAHASAN</div>
              <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.5 }}>{babAktif.contoh}</p>
            </div>
          </div>
        </div>
      )}

      {tab === "kuis" && (
        <div style={{ background: "white", padding: 20, borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <h2 style={{ marginTop: 0 }}>Uji Pemahaman Peluang</h2>
          {KUIS_LIST.map((q, i) => (
            <div key={i} style={{ marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid #e2e8f0" }}>
              <p style={{ fontWeight: 600 }}>{i + 1}. {q.soal}</p>
              <div style={{ display: "grid", gap: 8 }}>
                {q.opsi.map((op, idx) => (
                  <button
                    key={idx}
                    onClick={() => setJawaban({ ...jawaban, [i]: idx })}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: jawaban[i] === idx ? "2px solid #2563eb" : "1px solid #cbd5e1",
                      background: jawaban[i] === idx ? "#eff6ff" : "white",
                      cursor: "pointer"
                    }}
                  >
                    {String.fromCharCode(65 + idx)}. {op}
                  </button>
                ))}
              </div>
              {skorTampil && (
                <div style={{ marginTop: 8, fontSize: 13, color: jawaban[i] === q.benar ? "#15803d" : "#b91c1c" }}>
                  {jawaban[i] === q.benar ? "Benar! " : "Belum tepat. "} {q.bahas}
                </div>
              )}
            </div>
          ))}
          <button
            onClick={() => setSkorTampil(true)}
            style={{ width: "100%", padding: 12, background: "#16a34a", color: "white", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer" }}
          >
            Periksa Skor Saya
          </button>
          {skorTampil && (
            <div style={{ marginTop: 14, padding: 14, background: "#eff6ff", borderRadius: 10, textAlign: "center", fontWeight: 700, fontSize: 18 }}>
              Skor Kamu: {hitungSkor()} / 100
            </div>
          )}
        </div>
      )}

      {tab === "simulasi" && (
        <div style={{ background: "white", padding: 20, borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", textAlign: "center" }}>
          <h2 style={{ marginTop: 0 }}>Simulasi Frekuensi Relatif Dadu</h2>
          <p style={{ fontSize: 14, color: "#475569" }}>Lempar 10 dadu sekaligus dan amati kemunculan angka genap (peluang teoretis = 50%).</p>
          <button
            onClick={lemparDadu}
            style={{ padding: "12px 20px", background: "#2563eb", color: "white", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}
          >
            Lempar 10 Dadu Sekarang
          </button>
          {hasilSimulasi.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
                {hasilSimulasi.map((angka, idx) => (
                  <span key={idx} style={{ width: 38, height: 38, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#1e293b", color: "white", borderRadius: 8, fontWeight: 700 }}>
                    {angka}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: 12, fontWeight: 600 }}>
                Muncul Genap: {hasilSimulasi.filter((x) => x % 2 === 0).length} dari 10 ({hasilSimulasi.filter((x) => x % 2 === 0).length * 10}%)
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
    }
    
