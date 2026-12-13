export const CURRICULUM_DATA = [
  {
    id: "bab-01",
    number: 1,
    slug: "aturan-pencacahan",
    title: "Aturan Pencacahan (Penjumlahan & Perkalian)",
    level: "Dasar",
    estimatedMinutes: 25,
    prerequisites: [],
    objectives: [
      "Membedakan kejadian saling lepas dan kejadian berurutan.",
      "Menghitung banyak susunan rute dan kode PIN secara sistematis."
    ],
    fromZeroExplanation: "Aturan pencacahan menghitung banyaknya cara peristiwa terjadi. Gunakan penjumlahan untuk pilihan saling lepas (atau), dan perkalian untuk tahapan berurutan (dan).",
    analogy: "3 kemeja dan 2 celana menghasilkan 3 x 2 = 6 pasang pakaian. Memilih 3 bus atau 2 kereta menghasilkan 3 + 2 = 5 cara berangkat.",
    whyFormulaWorks: "Setiap pilihan tahap pertama bercabang menjadi pilihan tahap kedua membentuk pohon keputusan.",
    formulas: [
      { name: "Aturan Penjumlahan", latex: "N = n_1 + n_2 + \\dots + n_k", notes: "Kejadian saling lepas (atau)." },
      { name: "Aturan Perkalian", latex: "N = n_1 \\times n_2 \\times \\dots \\times n_k", notes: "Tahapan berurutan (dan)." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dari kota A ke B ada 4 jalan, dari B ke C ada 3 jalan. Berapa rute dari A ke C melalui B?",
        steps: ["Tahap 1 = 4 jalan, Tahap 2 = 3 jalan.", "Total = $4 \\times 3 = 12$ rute."],
        answer: "$12$ rute."
      }
    ],
    commonMistakes: ["Lupa bahwa angka 0 tidak boleh di posisi paling depan bilangan."],
    summary: "Isi kotak dengan syarat paling ketat terlebih dahulu.",
    topicKey: "counting_rules"
  },
  {
    id: "bab-02",
    number: 2,
    slug: "permutasi",
    title: "Notasi Faktorial & Permutasi",
    level: "Dasar",
    estimatedMinutes: 30,
    prerequisites: ["Bab 1: Aturan Pencacahan"],
    objectives: ["Menghitung permutasi unsur berbeda, unsur sama, dan siklis."],
    fromZeroExplanation: "Permutasi adalah penyusunan objek yang memperhatikan urutan (AB berbeda dengan BA).",
    analogy: "Menyusun 3 buku berbeda di rak menghasilkan 3! = 6 susunan.",
    whyFormulaWorks: "Mengambil r slot pertama dari n! membagi habis sisa (n-r)! urutan di belakangnya.",
    formulas: [
      { name: "Permutasi r dari n", latex: "P(n, r) = \\frac{n!}{(n - r)!}", notes: "Urutan diperhatikan." },
      { name: "Permutasi Unsur Sama", latex: "P = \\frac{n!}{k_1! \\cdot k_2!}", notes: "Bagi dengan faktorial unsur kembar." },
      { name: "Permutasi Siklis", latex: "P_{\\text{siklis}} = (n - 1)!", notes: "Susunan melingkar." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dari 8 calon dipilih Ketua, Sekretaris, Bendahara. Berapa susunan pengurus?",
        steps: ["$P(8, 3) = \\frac{8!}{5!} = 8 \\times 7 \\times 6 = 336$."],
        answer: "$336$ susunan."
      }
    ],
    commonMistakes: ["Menggunakan permutasi saat urutan jabatan tidak dibedakan."],
    summary: "Gunakan permutasi bila urutan menentukan hasil.",
    topicKey: "permutation"
  },
  {
    id: "bab-03",
    number: 3,
    slug: "kombinasi",
    title: "Kombinasi & Koefisien Binomial",
    level: "Dasar",
    estimatedMinutes: 30,
    prerequisites: ["Bab 2: Permutasi"],
    objectives: ["Menghitung pemilihan kelompok tanpa memperhatikan urutan."],
    fromZeroExplanation: "Kombinasi adalah pemilihan r objek dari n objek tanpa memperhatikan urutan (AB sama dengan BA).",
    analogy: "Memilih Andi dan Budi sama saja dengan memilih Budi dan Andi (1 tim).",
    whyFormulaWorks: "Setiap kelompok r objek memiliki r! urutan identik sehingga P(n,r) dibagi r!.",
    formulas: [
      { name: "Kombinasi", latex: "C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}", notes: "Urutan diabaikan." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "10 orang saling berjabat tangan. Berapa banyak jabat tangan?",
        steps: ["$C(10, 2) = \\frac{10 \\times 9}{2} = 45$."],
        answer: "$45$ jabat tangan."
      }
    ],
    commonMistakes: ["Menjumlahkan kombinasi padahal membentuk satu kesatuan tim."],
    summary: "Gunakan kombinasi bila urutan pemilihan tidak mengubah makna.",
    topicKey: "combination"
  },
  {
    id: "bab-04",
    number: 4,
    slug: "peluang-kejadian",
    title: "Ruang Sampel & Peluang Kejadian",
    level: "Dasar",
    estimatedMinutes: 25,
    prerequisites: ["Bab 3: Kombinasi"],
    objectives: ["Menghitung peluang teoretis P(A) dan frekuensi harapan."],
    fromZeroExplanation: "Peluang kejadian A adalah perbandingan banyaknya anggota kejadian n(A) terhadap total ruang sampel n(S).",
    analogy: "Kotak berisi 3 bola merah dan 7 putih memberi peluang 3/10 untuk terambil merah.",
    whyFormulaWorks: "Proporsi hasil diharapkan terhadap total hasil simetris.",
    formulas: [
      { name: "Peluang Kejadian", latex: "P(A) = \\frac{n(A)}{n(S)}", notes: "Nilai 0 sampai 1." },
      { name: "Frekuensi Harapan", latex: "F_h(A) = N \\times P(A)", notes: "N = banyak percobaan." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Sebuah dadu dilempar sekali. Peluang muncul mata dadu prima?",
        steps: ["$S = \\{1,2,3,4,5,6\\}$, Prima $= \\{2,3,5\\}$.", "$P(A) = \\frac{3}{6} = \\frac{1}{2}$."],
        answer: "$\\frac{1}{2}$."
      }
    ],
    commonMistakes: ["Menganggap angka 1 sebagai bilangan prima."],
    summary: "Pastikan n(S) dihitung benar sebelum membagi n(A).",
    topicKey: "basic_probability"
  },
  {
    id: "bab-05",
    number: 5,
    slug: "komplemen-kejadian",
    title: "Komplemen Suatu Kejadian",
    level: "Dasar",
    estimatedMinutes: 25,
    prerequisites: ["Bab 4: Peluang Kejadian"],
    objectives: ["Menggunakan identitas komplemen P(A^c) = 1 - P(A)."],
    fromZeroExplanation: "Komplemen kejadian A adalah himpunan titik sampel di luar A.",
    analogy: "Jika peluang hujan 3/8, peluang tidak hujan adalah 1 - 3/8 = 5/8.",
    whyFormulaWorks: "A dan komplemennya saling asing dan membentuk seluruh ruang sampel.",
    formulas: [
      { name: "Peluang Komplemen", latex: "P(A^c) = 1 - P(A)", notes: "Efisien untuk soal minimal satu." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "4 koin dilempar serentak. Peluang muncul minimal 1 Gambar?",
        steps: ["Komplemennya adalah semua Angka ($1/16$).", "$P = 1 - \\frac{1}{16} = \\frac{15}{16}$."],
        answer: "$\\frac{15}{16}$."
      }
    ],
    commonMistakes: ["Menghitung kasus satu per satu padahal komplemennya hanya 1 kasus."],
    summary: "Gunakan 1 - P(lawan) untuk kata kunci minimal satu.",
    topicKey: "complement"
  },
  {
    id: "bab-06",
    number: 6,
    slug: "kejadian-majemuk",
    title: "Kejadian Majemuk",
    level: "Menengah",
    estimatedMinutes: 30,
    prerequisites: ["Bab 5: Komplemen"],
    objectives: ["Membedakan kejadian saling lepas dan tidak saling lepas."],
    fromZeroExplanation: "Kejadian majemuk menggabungkan dua kejadian dengan kata hubung atau.",
    analogy: "Kartu As (4) atau Hati (13) memiliki 1 irisan (As Hati) sehingga total 4 + 13 - 1 = 16.",
    whyFormulaWorks: "Prinsip inklusi-eksklusi mencegah irisan dihitung dua kali.",
    formulas: [
      { name: "Tidak Saling Lepas", latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)", notes: "Kurangi irisan." },
      { name: "Saling Lepas", latex: "P(A \\cup B) = P(A) + P(B)", notes: "Irisan = 0." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dadu dilempar sekali. Peluang muncul mata dadu 2 atau 5?",
        steps: ["Saling lepas: $\\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}$."],
        answer: "$\\frac{1}{3}$."
      }
    ],
    commonMistakes: ["Lupa mengurangi peluang irisan."],
    summary: "Kurangkan P(A irisan B) bila kedua kejadian dapat terjadi bersamaan.",
    topicKey: "compound_events"
  },
      {
    id: "bab-07",
    number: 7,
    slug: "saling-bebas",
    title: "Kejadian Saling Bebas",
    level: "Menengah",
    estimatedMinutes: 30,
    prerequisites: ["Bab 6: Kejadian Majemuk"],
    objectives: ["Memahami syarat dua kejadian saling bebas: P(A irisan B) = P(A) x P(B)."],
    fromZeroExplanation: "Dua kejadian saling bebas jika terjadinya A tidak memengaruhi peluang terjadinya B.",
    analogy: "Hasil pelemparan koin tidak memengaruhi hasil pelemparan dadu.",
    whyFormulaWorks: "Ruang sampel kedua percobaan tetap independen.",
    formulas: [
      { name: "Kejadian Saling Bebas", latex: "P(A \\cap B) = P(A) \\times P(B)", notes: "Kata kunci: dan (independen)." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Koin dan dadu dilempar bersamaan. Peluang muncul Angka dan mata dadu genap?",
        steps: ["$P(\\text{Angka}) = \\frac{1}{2}$, $P(\\text{Genap}) = \\frac{1}{2}$.", "$P = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$."],
        answer: "$\\frac{1}{4}$."
      }
    ],
    commonMistakes: ["Menggunakan rumus saling bebas pada pengambilan tanpa pengembalian."],
    summary: "Kalikan peluang masing-masing jika dua kejadian tidak saling memengaruhi.",
    topicKey: "independent_events"
  },
  {
    id: "bab-08",
    number: 8,
    slug: "peluang-bersyarat",
    title: "Peluang Bersyarat & Kejadian Bergantung",
    level: "Menengah",
    estimatedMinutes: 35,
    prerequisites: ["Bab 7: Saling Bebas"],
    objectives: ["Menghitung peluang bersyarat P(A|B) dan pengambilan tanpa pengembalian."],
    fromZeroExplanation: "Peluang bersyarat P(A|B) adalah peluang A terjadi dengan syarat B telah terjadi lebih dahulu.",
    analogy: "Mengambil dua kartu tanpa pengembalian mengurangi sisa kartu dari 52 menjadi 51.",
    whyFormulaWorks: "Ruang sampel menyempit menjadi himpunan B saja.",
    formulas: [
      { name: "Peluang Bersyarat", latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}", notes: "Syarat B telah terjadi." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dadu dilempar dan diketahui muncul ganjil. Peluang muncul prima?",
        steps: ["$B = \\{1,3,5\\}$, Prima di $B = \\{3,5\\}$.", "$P(A \\mid B) = \\frac{2}{3}$."],
        answer: "$\\frac{2}{3}$."
      }
    ],
    commonMistakes: ["Terbalik menempatkan penyebut antara P(A|B) dan P(B|A)."],
    summary: "Fokuskan ruang sampel hanya pada kejadian syarat yang sudah diketahui.",
    topicKey: "conditional_probability"
  },
  {
    id: "bab-09",
    number: 9,
    slug: "peluang-total-bayes",
    title: "Peluang Total & Teorema Bayes",
    level: "Lanjut",
    estimatedMinutes: 40,
    prerequisites: ["Bab 8: Peluang Bersyarat"],
    objectives: ["Menghitung peluang total dan membalik arah syarat dengan Teorema Bayes."],
    fromZeroExplanation: "Teorema Bayes menghitung peluang suatu jalur penyebab jika hasil akhirnya sudah diketahui.",
    analogy: "Menghitung peluang barang cacat berasal dari Mesin I di antara dua mesin pabrik.",
    whyFormulaWorks: "Rasio cabang penyebab spesifik terhadap total seluruh cabang yang menghasilkan kejadian B.",
    formulas: [
      { name: "Teorema Bayes", latex: "P(A_k \\mid B) = \\frac{P(A_k)P(B \\mid A_k)}{\\sum P(A_i)P(B \\mid A_i)}", notes: "Cabang target dibagi total cabang." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Kotak I (2M, 3P) dan Kotak II (4M, 1P). Dipilih acak dan terambil Merah. Peluang dari Kotak II?",
        steps: ["Jalur I $= \\frac{2}{10}$, Jalur II $= \\frac{4}{10}$, Total $= \\frac{6}{10}$.", "$P = \\frac{4/10}{6/10} = \\frac{2}{3}$."],
        answer: "$\\frac{2}{3}$."
      }
    ],
    commonMistakes: ["Lupa mengalikan peluang prior kotak/mesin."],
    summary: "Bagi cabang target dengan jumlah seluruh cabang sejenis.",
    topicKey: "bayes_theorem"
  },
  {
    id: "bab-10",
    number: 10,
    slug: "distribusi-peluang-diskrit",
    title: "Variabel Acak Diskrit & Nilai Harapan",
    level: "Lanjut",
    estimatedMinutes: 35,
    prerequisites: ["Bab 4: Peluang Kejadian"],
    objectives: ["Menyusun tabel distribusi diskrit, mean E(X), dan varians Var(X)."],
    fromZeroExplanation: "Variabel acak diskrit memetakan titik sampel ke bilangan bulat dengan jumlah peluang tepat 1.",
    analogy: "Nilai harapan menunjukkan rata-rata hadiah jangka panjang dalam permainan undian.",
    whyFormulaWorks: "Rata-rata tertimbang dengan bobot peluang masing-masing hasil.",
    formulas: [
      { name: "Nilai Harapan", latex: "E(X) = \\sum x \\cdot P(X = x)", notes: "Mean variabel acak." },
      { name: "Varians", latex: "\\text{Var}(X) = E(X^2) - [E(X)]^2", notes: "Sebaran data." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "P(X=1)=0,2; P(X=2)=k; P(X=3)=0,5. Tentukan nilai k.",
        steps: ["$0,2 + k + 0,5 = 1 \\Rightarrow k = 0,3$."],
        answer: "$k = 0,3$."
      }
    ],
    commonMistakes: ["Lupa mengkuadratkan x saat menghitung E(X^2)."],
    summary: "Pastikan total seluruh probabilitas pada tabel sama dengan 1.",
    topicKey: "discrete_distribution"
  },
  {
    id: "bab-11",
    number: 11,
    slug: "distribusi-binomial",
    title: "Distribusi Peluang Binomial",
    level: "Lanjut",
    estimatedMinutes: 35,
    prerequisites: ["Bab 3: Kombinasi", "Bab 10: Variabel Acak Diskrit"],
    objectives: ["Menghitung peluang tepat x sukses dari n percobaan Bernoulli."],
    fromZeroExplanation: "Distribusi Binomial memodelkan x keberhasilan dalam n percobaan bebas dengan peluang sukses p tetap.",
    analogy: "Menebak 10 soal pilihan ganda acak dengan peluang benar per soal p = 0,25.",
    whyFormulaWorks: "Kombinasi posisi sukses dikalikan peluang sukses dan gagal masing-masing.",
    formulas: [
      { name: "Peluang Binomial", latex: "P(X = x) = \\binom{n}{x} p^x q^{n - x}", notes: "q = 1 - p." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Koin dilempar 5 kali. Peluang tepat 3 Angka?",
        steps: ["$C(5,3)(\\frac{1}{2})^3(\\frac{1}{2})^2 = 10 \\times \\frac{1}{32} = \\frac{5}{16}$."],
        answer: "$\\frac{5}{16}$."
      }
    ],
    commonMistakes: ["Lupa mengalikan koefisien kombinasi C(n, x)."],
    summary: "Gunakan Binomial saat n tetap, percobaan bebas, dan p konstan.",
    topicKey: "binomial_distribution"
  },
  {
    id: "bab-12",
    number: 12,
    slug: "sintesis-penalaran-hots",
    title: "Sintesis Lanjutan & Penalaran HOTS",
    level: "HOTS",
    estimatedMinutes: 45,
    prerequisites: ["Seluruh Bab 1 sampai Bab 11"],
    objectives: ["Menggabungkan komplemen, partisi kasus, dan kombinasi pada soal tipe UTBK/SNBT."],
    fromZeroExplanation: "Soal HOTS dipecah menjadi kasus saling lepas atau dibalik melalui komplemen.",
    analogy: "Menghitung posisi tidak bersebelahan lewat total dikurangi posisi berdampingan.",
    whyFormulaWorks: "Partisi himpunan menjamin jumlah peluang bagian sama dengan keseluruhan.",
    formulas: [
      { name: "Dekomposisi Kasus", latex: "P(A) = P(A \\cap C_1) + P(A \\cap C_2)", notes: "Pecah jadi skenario sederhana." }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "6 siswa termasuk Rina dan Sinta berbaris lurus. Peluang keduanya tidak berdampingan?",
        steps: ["Berdampingan $= \\frac{5! \\times 2!}{6!} = \\frac{1}{3}$.", "Tidak berdampingan $= 1 - \\frac{1}{3} = \\frac{2}{3}$."],
        answer: "$\\frac{2}{3}$."
      }
    ],
    commonMistakes: ["Langsung menghitung kasus panjang padahal komplemennya jauh lebih cepat."],
    summary: "Manfaatkan komplemen dan simetri untuk menyederhanakan soal kompleks.",
    topicKey: "hots_synthesis"
  }
];
    
