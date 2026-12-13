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
      "Membedakan kejadian yang saling lepas (aturan penjumlahan) dan kejadian berurutan (aturan perkalian).",
      "Menghitung banyak susunan rute, kode PIN, dan pilihan kombinasi sederhana secara sistematis.",
      "Menerapkan metode pengisian tempat (filling slots) dengan syarat batas tertentu."
    ],
    fromZeroExplanation:
      "Aturan pencacahan adalah teknik menghitung banyaknya cara suatu peristiwa dapat terjadi tanpa harus mendaftar satu per satu secara manual. Jika dua kegiatan tidak dapat dilakukan bersamaan (pilihan 'atau'), gunakan aturan penjumlahan. Jika kegiatan dilakukan secara bertahap atau bersamaan (hubungan 'dan'), gunakan aturan perkalian.",
    analogy:
      "Jika kamu memiliki 3 kemeja dan 2 celana, total pasangan pakaian yang bisa dipakai adalah 3 x 2 = 6 pasang (aturan perkalian). Namun jika kamu hanya memilih pergi naik 3 pilihan bus atau 2 pilihan kereta, total cara berangkat adalah 3 + 2 = 5 cara (aturan penjumlahan).",
    whyFormulaWorks:
      "Setiap pilihan pada tahap pertama bercabang menjadi n_2 pilihan pada tahap kedua, sehingga membentuk pohon keputusan dengan total daun sebanyak n_1 x n_2 x ... x n_k.",
    formulas: [
      {
        name: "Aturan Penjumlahan",
        latex: "N = n_1 + n_2 + \\dots + n_k",
        notes: "Digunakan untuk kejadian saling lepas (kata kunci: atau)."
      },
      {
        name: "Aturan Perkalian (Filling Slots)",
        latex: "N = n_1 \\times n_2 \\times \\dots \\times n_k",
        notes: "Digunakan untuk tahapan berurutan (kata kunci: dan)."
      }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dari kota A ke kota B ada 4 jalan, dan dari kota B ke kota C ada 3 jalan. Berapa banyak rute berbeda dari kota A ke kota C melalui kota B?",
        steps: [
          "Tahap 1 (A ke B) memiliki $n_1 = 4$ pilihan jalan.",
          "Tahap 2 (B ke C) memiliki $n_2 = 3$ pilihan jalan.",
          "Karena kedua tahap dilakukan berurutan, kalikan keduanya: $4 \\times 3 = 12$ rute."
        ],
        answer: "$12$ rute."
      },
      {
        level: "Menengah",
        problem: "Dari angka 1, 2, 3, 4, 5 akan disusun bilangan ratusan dengan angka-angka berbeda. Berapa banyak bilangan yang terbentuk?",
        steps: [
          "Siapkan 3 kotak posisi: Ratusan, Puluhan, Satuan.",
          "Kotak Ratusan dapat diisi oleh semua $5$ angka.",
          "Kotak Puluhan dapat diisi oleh sisa $4$ angka.",
          "Kotak Satuan dapat diisi oleh sisa $3$ angka.",
          "Total bilangan $= 5 \\times 4 \\times 3 = 60$."
        ],
        answer: "$60$ bilangan."
      },
      {
        level: "Lanjut",
        problem: "Dari angka 0, 1, 2, 3, 4, 5 akan dibentuk bilangan ribuan genap dengan angka berbeda. Tentukan banyaknya bilangan yang mungkin.",
        steps: [
          "Pisahkan kasus berdasarkan angka satuan genap: satuan $0$ dan satuan bukan $0$ ($2$ atau $4$).",
          "Kasus 1 (Satuan $= 0$): Satuan $= 1$ cara, Ribuan $= 5$ cara, Ratusan $= 4$ cara, Puluhan $= 3$ cara $\\Rightarrow 5 \\times 4 \\times 3 \\times 1 = 60$.",
          "Kasus 2 (Satuan $= 2$ atau $4$): Satuan $= 2$ cara, Ribuan (tidak boleh $0$) $= 4$ cara, Ratusan $= 4$ cara, Puluhan $= 3$ cara $\\Rightarrow 4 \\times 4 \\times 3 \\times 2 = 96$.",
          "Jumlahkan kedua kasus: $60 + 96 = 156$."
        ],
        answer: "$156$ bilangan."
      }
    ],
    commonMistakes: [
      "Lupa bahwa angka 0 tidak boleh menempati posisi paling depan (ratusan/ribuan).",
      "Tidak memisahkan kasus ketika syarat batas depan dan belakang saling beririsan."
    ],
    summary: "Gunakan penjumlahan untuk pilihan saling lepas dan perkalian untuk tahapan berurutan; selalu isi kotak dengan syarat paling ketat terlebih dahulu.",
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
    objectives: [
      "Menyederhanakan bentuk operasi notasi faktorial.",
      "Menghitung permutasi unsur berbeda, permutasi dengan unsur sama, dan permutasi siklis.",
      "Menyelesaikan masalah penyusunan posisi duduk berdampingan."
    ],
    fromZeroExplanation:
      "Permutasi adalah penyusunan objek-objek ke dalam suatu urutan tertentu di mana urutan sangat diperhatikan (AB berbeda dengan BA). Misalnya pemilihan ketua, sekretaris, dan bendahara merupakan permutasi karena jabatan yang berbeda menghasilkan susunan yang berbeda.",
    analogy:
      "Menyusun 3 buku berbeda di rak dari kiri ke kanan: posisi pertama bisa diisi 3 buku, posisi kedua 2 buku, posisi ketiga 1 buku, menghasilkan 3! = 6 susunan.",
    whyFormulaWorks:
      "Mengambil r objek berurutan dari n objek sama dengan mengisi r slot pertama dari n!, sehingga sisa (n-r)! urutan di belakangnya dibagi habis.",
    formulas: [
      {
        name: "Permutasi r dari n Unsur",
        latex: "P(n, r) = \\frac{n!}{(n - r)!}",
        notes: "Urutan diperhatikan, semua unsur berbeda."
      },
      {
        name: "Permutasi dengan Unsur Sama",
        latex: "P = \\frac{n!}{k_1! \\cdot k_2! \\cdots k_m!}",
        notes: "Membagi faktorial total dengan faktorial huruf/objek kembar."
      },
      {
        name: "Permutasi Siklis (Melingkar)",
        latex: "P_{\\text{siklis}} = (n - 1)!",
        notes: "Satu objek dikunci sebagai titik acuan pada susunan melingkar."
      }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dari 8 calon pengurus OSIS akan dipilih Ketua, Sekretaris, dan Bendahara. Berapa banyak susunan pengurus yang mungkin?",
        steps: [
          "Urutan jabatan diperhatikan, gunakan $P(8, 3)$.",
          "$P(8, 3) = \\frac{8!}{(8-3)!} = \\frac{8!}{5!} = 8 \\times 7 \\times 6 = 336$."
        ],
        answer: "$336$ susunan."
      },
      {
        level: "Menengah",
        problem: "Berapa banyak susunan kata berbeda yang dapat dibentuk dari huruf-huruf pada kata STATISTIKA?",
        steps: [
          "Total huruf $n = 10$.",
          "Huruf kembar: S $= 2$, T $= 3$, A $= 2$, I $= 2$, K $= 1$.",
          "$P = \\frac{10!}{2! \\cdot 3! \\cdot 2! \\cdot 2!} = \\frac{3.628.800}{2 \\times 6 \\times 2 \\times 2} = 75.600$."
        ],
        answer: "$75.600$ susunan."
      },
      {
        level: "Lanjut",
        problem: "Ayah, Ibu, dan 4 orang anak duduk mengelilingi meja bundar. Jika Ayah dan Ibu harus selalu duduk berdampingan, berapa banyak cara mereka duduk?",
        steps: [
          "Ikat Ayah dan Ibu menjadi $1$ blok kesatuan, sehingga total objek melingkar dianggap $1 + 4 = 5$ objek.",
          "Permutasi siklis $5$ objek $= (5 - 1)! = 4! = 24$.",
          "Di dalam blok, Ayah dan Ibu dapat bertukar posisi sebanyak $2! = 2$ cara.",
          "Total cara $= 24 \\times 2 = 48$."
        ],
        answer: "$48$ cara."
      }
    ],
    commonMistakes: [
      "Menggunakan permutasi padahal urutan tidak berpengaruh (seperti memilih anggota tim tanpa jabatan).",
      "Lupa mengalikan faktorial internal kelompok saat menyelesaikan soal duduk berdampingan."
    ],
    summary: "Permutasi digunakan saat urutan menentukan hasil; ingat pembagi unsur kembar dan rumus (n-1)! untuk posisi melingkar.",
    topicKey: "permutation"
  },
  {
    id: "bab-03",
    number: 3,
    slug: "kombinasi",
    title: "Kombinasi & Koefisien Binomial",
    level: "Dasar",
    estimatedMinutes: 30,
    prerequisites: ["Bab 2: Notasi Faktorial & Permutasi"],
    objectives: [
      "Membedakan kapan soal harus diselesaikan dengan kombinasi dibanding permutasi.",
      "Menghitung banyaknya pemilihan kelompok, jabat tangan, dan titik potong geometri.",
      "Menyelesaikan kombinasi bersyarat (minimal/maksimal anggota tertentu)."
    ],
    fromZeroExplanation:
      "Kombinasi adalah pemilihan r objek dari n objek tanpa memperhatikan urutan (AB dianggap sama dengan BA). Contoh klasik kombinasi adalah mengambil bola sekaligus dari kotak, berjabat tangan, atau memilih delegasi tim.",
    analogy:
      "Memilih Andi dan Budi untuk mewakili kelas sama saja dengan memilih Budi dan Andi—hanya ada 1 tim yang terbentuk, bukan 2.",
    whyFormulaWorks:
      "Karena setiap kelompok berisi r objek memiliki r! urutan permutasi yang identik, maka P(n, r) dibagi dengan r! untuk menghilangkan duplikasi urutan.",
    formulas: [
      {
        name: "Kombinasi r dari n Unsur",
        latex: "C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}",
        notes: "Urutan tidak diperhatikan."
      },
      {
        name: "Sifat Simetri Kombinasi",
        latex: "\\binom{n}{r} = \\binom{n}{n - r}",
        notes: "Mempermudah perhitungan saat r mendekati n."
      }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Dalam suatu pertemuan terdapat 10 orang yang saling berjabat tangan satu sama lain. Berapa banyak jabat tangan yang terjadi?",
        steps: [
          "Satu jabat tangan melibatkan $2$ orang tanpa urutan.",
          "$C(10, 2) = \\frac{10!}{2!8!} = \\frac{10 \\times 9}{2} = 45$."
        ],
        answer: "$45$ jabat tangan."
      },
      {
        level: "Menengah",
        problem: "Dari 6 siswa putra dan 4 siswa putri akan dibentuk tim cerdas cermat beranggotakan 3 orang. Berapa banyak tim yang terdiri dari 2 putra dan 1 putri?",
        steps: [
          "Pilih $2$ putra dari $6$: $C(6, 2) = \\frac{6 \\times 5}{2} = 15$.",
          "Pilih $1$ putri dari $4$: $C(4, 1) = 4$.",
          "Kalikan kedua tahap: $15 \\times 4 = 60$ tim."
        ],
        answer: "$60$ tim."
      },
      {
        level: "Lanjut",
        problem: "Seorang siswa wajib mengerjakan 7 dari 10 soal ujian, tetapi soal nomor 1 sampai 3 wajib dikerjakan. Berapa banyak pilihan soal yang dapat diambil?",
        steps: [
          "Karena $3$ soal pertama wajib dikerjakan, siswa tinggal memilih $7 - 3 = 4$ soal tambahan.",
          "Sisa pilihan soal yang tersedia adalah $10 - 3 = 7$ soal.",
          "Banyak pilihan $= C(7, 4) = C(7, 3) = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$."
        ],
        answer: "$35$ pilihan."
      }
    ],
    commonMistakes: [
      "Menjumlahkan kombinasi padahal pemilihan dilakukan untuk membentuk satu kesatuan tim (seharusnya dikalikan).",
      "Tidak mengurangi n dan r ketika ada objek yang sudah wajib terpilih."
    ],
    summary: "Gunakan kombinasi bila urutan pemilihan tidak mengubah makna; kalikan kombinasi antar sub-kelompok dan jumlahkan antar skenario berbeda.",
    topicKey: "combination"
  },
  {
    id: "bab-04",
    number: 4,
    slug: "peluang-kejadian",
    title: "Ruang Sampel, Peluang Kejadian & Frekuensi Harapan",
    level: "Dasar",
    estimatedMinutes: 25,
    prerequisites: ["Bab 3: Kombinasi & Koefisien Binomial"],
    objectives: [
      "Menentukan ruang sampel n(S) dari percobaan koin, dadu, kartu, dan pengambilan bola.",
      "Menghitung peluang teoretis P(A) dan memastikan nilainya berada pada interval [0, 1].",
      "Menghitung frekuensi harapan F_h dari N kali percobaan."
    ],
    fromZeroExplanation:
      "Ruang sampel (S) adalah himpunan seluruh hasil yang mungkin muncul dari suatu percobaan acak, sedangkan kejadian (A) adalah himpunan bagian dari S yang diinginkan. Peluang kejadian A adalah rasio antara banyaknya anggota A dengan banyaknya anggota S.",
    analogy:
      "Jika sebuah kotak berisi 3 permen stroberi dan 7 permen cokelat, mengambil satu permen secara acak memberi kesempatan 3 dari 10 (atau 30%) untuk mendapat rasa stroberi.",
    whyFormulaWorks:
      "Dalam percobaan simetris di mana setiap titik sampel memiliki kesempatan muncul yang sama, proporsi hasil yang diharapkan terhadap total hasil merepresentasikan tingkat kepastian teoretis.",
    formulas: [
      {
        name: "Peluang Kejadian A",
        latex: "P(A) = \\frac{n(A)}{n(S)}, \\quad 0 \\le P(A) \\le 1",
        notes: "P(A) = 0 adalah kemustahilan; P(A) = 1 adalah kepastian."
      },
      {
        name: "Frekuensi Harapan",
        latex: "F_h(A) = N \\times P(A)",
        notes: "N adalah banyaknya pengulangan percobaan."
      }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Sebuah dadu bersisi enam dilempar sekali. Tentukan peluang munculnya mata dadu bilangan prima.",
        steps: [
          "Ruang sampel $S = \\{1, 2, 3, 4, 5, 6\\} \\Rightarrow n(S) = 6$.",
          "Kejadian prima $A = \\{2, 3, 5\\} \\Rightarrow n(A) = 3$.",
          "$P(A) = \\frac{3}{6} = \\frac{1}{2}$."
        ],
        answer: "$\\frac{1}{2}$."
      },
      {
        level: "Menengah",
        problem: "Dua buah dadu dilempar bersamaan. Tentukan peluang munculnya jumlah mata dadu sama dengan 8.",
        steps: [
          "Total ruang sampel dua dadu $n(S) = 6 \\times 6 = 36$.",
          "Pasangan berjumlah $8$: $A = \\{(2,6), (3,5), (4,4), (5,3), (6,2)\\} \\Rightarrow n(A) = 5$.",
          "$P(A) = \\frac{5}{36}$."
        ],
        answer: "$\\frac{5}{36}$."
      },
      {
        level: "Lanjut",
        problem: "Sebuah kotak berisi 5 bola merah dan 3 bola biru. Diambil 2 bola sekaligus secara acak. Tentukan peluang terambil 1 bola merah dan 1 bola biru.",
        steps: [
          "Total bola $= 8$. Ruang sampel mengambil $2$ bola: $n(S) = C(8, 2) = \\frac{8 \\times 7}{2} = 28$.",
          "Banyak cara mengambil $1$ merah dan $1$ biru: $n(A) = C(5, 1) \\times C(3, 1) = 5 \\times 3 = 15$.",
          "$P(A) = \\frac{15}{28}$."
        ],
        answer: "$\\frac{15}{28}$."
      }
    ],
    commonMistakes: [
      "Menganggap angka 1 sebagai bilangan prima saat menghitung peluang dadu.",
      "Menghitung ruang sampel dua dadu berjumlah 12 (seharusnya 36)."
    ],
    summary: "Selalu tentukan n(S) terlebih dahulu dengan benar sebelum menghitung n(A); kalikan P(A) dengan N untuk mencari frekuensi harapan.",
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
    objectives: [
      "Memahami konsep kejadian komplemen $A^c$ sebagai peristiwa bukan A.",
      "Menggunakan identitas $P(A) + P(A^c) = 1$ untuk mempermudah perhitungan soal minimal satu."
    ],
    fromZeroExplanation:
      "Komplemen dari kejadian A, ditulis $A^c$, adalah himpunan seluruh titik sampel di ruang sampel S yang bukan merupakan anggota A. Karena A dan $A^c$ mencakup seluruh ruang sampel tanpa beririsan, jumlah peluang keduanya selalu sama dengan 1.",
    analogy:
      "Jika peluang seorang pemanah mengenai sasaran adalah 0,85 (85%), maka peluang ia meleset adalah 1 - 0,85 = 0,15 (15%).",
    whyFormulaWorks:
      "Himpunan A dan $A^c$ saling asing dan gabungannya membentuk seluruh ruang sampel S, sehingga n(A) + n($A^c$) = n(S).",
    formulas: [
      {
        name: "Identitas Peluang Komplemen",
        latex: "P(A^c) = 1 - P(A)",
        notes: "Sangat efisien untuk menghitung peluang minimal satu berhasil = 1 - P(semua gagal)."
      }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Peluang turun hujan besok adalah $\\frac{3}{8}$. Berapa peluang besok tidak turun hujan?",
        steps: [
          "Misalkan $H =$ kejadian turun hujan, maka $P(H) = \\frac{3}{8}$.",
          "Peluang tidak hujan $P(H^c) = 1 - \\frac{3}{8} = \\frac{5}{8}$."
        ],
        answer: "$\\frac{5}{8}$."
      },
      {
        level: "Menengah",
        problem: "Dua buah dadu dilempar bersamaan. Hitunglah peluang munculnya mata dadu yang berjumlah tidak sama dengan 7.",
        steps: [
          "Hitung komplemennya terlebih dahulu: kejadian $A =$ jumlah dadu sama dengan $7$.",
          "Pasangan berjumlah $7$: $\\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\} \\Rightarrow n(A) = 6$.",
          "$P(A) = \\frac{6}{36} = \\frac{1}{6}$.",
          "$P(A^c) = 1 - \\frac{1}{6} = \\frac{5}{6}$."
        ],
        answer: "$\\frac{5}{6}$."
      },
      {
        level: "Lanjut",
        problem: "Empat buah koin adil dilempar serentak. Tentukan peluang munculnya paling sedikit 1 sisi Gambar.",
        steps: [
          "Komplemen dari paling sedikit 1 Gambar adalah tidak ada Gambar sama sekali (semua Angka).",
          "Total ruang sampel $4$ koin: $n(S) = 2^4 = 16$.",
          "Hanya ada $1$ titik sampel semua Angka, sehingga $P(\\text{semua Angka}) = \\frac{1}{16}$.",
          "$P(\\text{minimal } 1 \\text{ Gambar}) = 1 - \\frac{1}{16} = \\frac{15}{16}$."
        ],
        answer: "$\\frac{15}{16}$."
      }
    ],
    commonMistakes: [
      "Menghitung satu per satu semua kasus 1, 2, 3, hingga n berhasil padahal jauh lebih cepat lewat komplemen.",
      "Salah menentukan lawan kata dari paling sedikit satu (lawannya adalah nol, bukan satu)."
    ],
    summary: "Setiap kali bertemu soal dengan frasa minimal satu, paling sedikit satu, atau tidak sama dengan, gunakan rumus komplemen 1 - P(lawan).",
    topicKey: "complement"
  },
  {
    id: "bab-06",
    number: 6,
    slug: "kejadian-majemuk",
    title: "Kejadian Majemuk (Saling Lepas & Tidak Saling Lepas)",
    level: "Menengah",
    estimatedMinutes: 30,
    prerequisites: ["Bab 5: Komplemen Suatu Kejadian"],
    objectives: [
      "Membedakan kejadian saling lepas (disjoint) dan tidak saling lepas.",
      "Menerapkan aturan penjumlahan peluang $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$."
    ],
    fromZeroExplanation:
      "Kejadian majemuk menggabungkan dua kejadian atau lebih menggunakan kata hubung atau ($A \\cup B$). Jika A dan B tidak memiliki irisan ($A \\cap B = \\emptyset$), keduanya disebut saling lepas. Jika ada anggota yang muncul di kedua kejadian sekaligus, irisan tersebut harus dikurangkan agar tidak terhitung dua kali.",
    analogy:
      "Memilih kartu As atau kartu Hati dari tumpukan kartu remi: terdapat 4 kartu As dan 13 kartu Hati, tetapi kartu As Hati terhitung di kedua kelompok sehingga totalnya 4 + 13 - 1 = 16 kartu.",
    whyFormulaWorks:
      "Berdasarkan prinsip inklusi-eksklusi himpunan, n(A union B) = n(A) + n(B) - n(A irisan B); membagi seluruh ruas dengan n(S) menghasilkan rumus peluang gabungan.",
    formulas: [
      {
        name: "Kejadian Tidak Saling Lepas",
        latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
        notes: "Kurangkan peluang irisan agar tidak dihitung ganda."
      },
      {
        name: "Kejadian Saling Lepas",
        latex: "P(A \\cup B) = P(A) + P(B)",
        notes: "Berlaku jika P(A irisan B) = 0."
      }
    ],
    examples: [
      {
        level: "Sederhana",
        problem: "Sebuah dadu dilempar sekali. Tentukan peluang munculnya mata dadu 2 atau mata dadu 5.",
        steps: [
          "Kejadian muncul $2$ dan muncul $5$ tidak mungkin terjadi bersamaan (saling lepas).",
          "$P(2 \\cup 5) = \\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6} = \\frac{1}{3}$."
        ],
        answer: "$\\frac{1}{3}$."
      },
      {
        level: "Menengah",
        problem: "Dari seperangkat kartu bridge (52 kartu) diambil satu kartu secara acak. Tentukan peluang terambil kartu King atau kartu Sekop.",
        steps: [
          "Banyak kartu King $n(K) = 4$, kartu Sekop $n(S_k) = 13$.",
          "Irisan (King Sekop) ada $1$ kartu.",
          "$P(K \\cup S_k) = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}$."
        ],
        answer: "$\\frac{4}{13}$."
      },
      {
        level: "Lanjut",
        problem: "Di suatu kelas yang terdiri dari 40 siswa, 25 siswa menyukai Matematika, 20 siswa menyukai Fisika, dan 10 siswa menyukai keduanya. Jika dipilih satu siswa secara acak, tentuka
