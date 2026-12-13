export const CURRICULUM_CHAPTERS = [
  {
    id: 'bab-01',
    number: 1,
    slug: 'pengantar-konsep-peluang',
    title: 'Pengantar Konsep Peluang',
    level: 'Dasar',
    estimatedMinutes: 25,
    prerequisites: ['Pecahan, desimal, dan persentase dasar (0 hingga 1)'],
    objectives: [
      'Membedakan fenomena deterministik dan fenomena acak (stokastik).',
      'Memahami skala nilai peluang dari $0$ (mustahil) hingga $1$ (pasti).',
      'Membedakan peluang teoretis, peluang empiris, dan frekuensi relatif.'
    ],
    fromZeroExplanation:
      'Dalam kehidupan sehari-hari, ada kejadian yang hasilnya bisa dipastikan 100% sebelumnya (deterministik), seperti air murni mendidih pada $100^\circ\text{C}$ di tekanan $1\text{ atm}$. Namun, banyak peristiwa tidak bisa dipastikan hasil tunggalnya sebelum terjadi (acak/stokastik), seperti sisi koin yang muncul saat dilempar. Peluang (probabilitas) adalah ukuran numerik antara $0$ dan $1$ yang menyatakan seberapa besar tingkat keyakinan atau kecenderungan suatu kejadian muncul dalam jangka panjang.',
    analogy:
      'Bayangkan ramalan cuaca menyatakan "peluang hujan hari ini $80\%$ ($0{,}8$)". Artinya, bukan berarti $80\%$ wilayah kota akan hujan, melainkan dari $100$ hari dengan kondisi atmosfer identik, sekitar $80$ hari di antaranya akan turun hujan.',
    whyFormulaWorks:
      'Jika sebuah percobaan memiliki $n(S)$ kemungkinan hasil yang sama kuat (simetris/adil) dan terdapat $n(A)$ hasil yang mendukung kejadian $A$, maka proporsi kemunculan $A$ terhadap seluruh kemungkinan adalah rasio bagian terhadap keseluruhan: $P(A) = \frac{n(A)}{n(S)}$. Karena $0 \le n(A) \le n(S)$, nilai rasio ini selalu berada di antara $0$ dan $1$.',
    formulas: [
      {
        name: 'Rentang Nilai Peluang',
        latex: '0 \le P(A) \le 1',
        notes: '$P(A)=0$ berarti kejadian mustahil; $P(A)=1$ berarti kejadian pasti.'
      },
      {
        name: 'Frekuensi Relatif (Peluang Empiris)',
        latex: 'f_r(A) = \frac{f(A)}{N}',
        notes: '$f(A)$ = banyak kemunculan $A$ dalam percobaan; $N$ = total percobaan yang dilakukan.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah koin logam seimbang dilempar $100$ kali dan muncul sisi Gambar sebanyak $47$ kali. Tentukan frekuensi relatif munculnya Gambar dan bandingkan dengan peluang teoretisnya!',
        steps: [
          'Diketahui total percobaan $N = 100$ dan frekuensi muncul Gambar $f(G) = 47$.',
          'Frekuensi relatif (peluang empiris): $f_r(G) = \frac{47}{100} = 0{,}47$.',
          'Peluang teoretis koin seimbang: $P(G) = \frac{1}{2} = 0{,}50$.',
          'Selisih sebesar $0{,}03$ wajar terjadi pada sampel terbatas dan akan mengecil jika $N$ diperbesar (Hukum Bilangan Besar).'
        ],
        answer: 'Frekuensi relatif $= 0{,}47$, sedangkan peluang teoretis $= 0{,}50$.'
      },
      {
        level: 'Menengah',
        problem: 'Dari $250$ produk yang diinspeksi di lini pabrik, ditemukan $15$ produk cacat. Jika diambil $1$ produk secara acak dari produksi berikutnya, berapa estimasi empiris peluang produk tersebut baik?',
        steps: [
          'Jumlah produk baik $= 250 - 15 = 235$.',
          'Estimasi peluang produk baik $P(\text{Baik}) = \frac{235}{250} = \frac{47}{50} = 0{,}94$ ($94\%$).'
        ],
        answer: '$0{,}94$ atau $94\%$.'
      },
      {
        level: 'Lanjut',
        problem: 'Mengapa pernyataan "Saya sudah melempar koin adil $5$ kali dan semuanya Angka, maka lemparan ke-$6$ pasti Gambar agar seimbang" merupakan kekeliruan matematis?',
        steps: [
          'Koin tidak memiliki ingatan (sifat tanpa memori / independen).',
          'Pada lemparan ke-$6$, peluang muncul Gambar tetap $P(G) = \frac{1}{2} = 0{,}5$.',
          'Kekeliruan ini dikenal sebagai Gambler’s Fallacy. Keseimbangan frekuensi relatif terjadi karena jumlah percobaan yang sangat besar menenggelamkan selisih awal, bukan karena koin "mengompensasi" hasil sebelumnya.'
        ],
        answer: 'Peluang lemparan ke-$6$ tetap $\frac{1}{2}$; koin tidak mengompensasi hasil sebelumnya.'
      }
    ],
    commonMistakes: [
      'Menuliskan nilai peluang lebih dari $1$ (misalnya $1{,}5$) atau bernilai negatif.',
      'Menganggap peluang teoretis $\frac{1}{2}$ berarti dalam $10$ lemparan pasti tepat $5$ Angka dan $5$ Gambar.'
    ],
    summary: 'Peluang mengukur kecenderungan kejadian acak pada rentang $[0,1]$. Peluang teoretis dihitung dari model ideal, sedangkan peluang empiris diperoleh dari hasil eksperimen nyata.'
  },
  {
    id: 'bab-02',
    number: 2,
    slug: 'ruang-sampel-dan-titik-sampel',
    title: 'Ruang Sampel dan Titik Sampel',
    level: 'Dasar',
    estimatedMinutes: 30,
    prerequisites: ['Aturan perkalian dasar (kaidah pencacahan sederhana)'],
    objectives: [
      'Mendefinisikan percobaan acak, ruang sampel ($S$), dan titik sampel.',
      'Menyusun ruang sampel menggunakan metode mendaftar, tabel silang, dan diagram pohon.',
      'Menghitung kardinalitas ruang sampel $n(S)$ untuk percobaan majemuk.'
    ],
    fromZeroExplanation:
      'Sebelum menghitung peluang, kita wajib mengetahui seluruh kemungkinan hasil yang dapat terjadi. Himpunan semua hasil yang mungkin dari suatu percobaan acak disebut Ruang Sampel (dilambangkan $S$). Setiap anggota tunggal di dalam $S$ disebut Titik Sampel, dan banyaknya anggota ruang sampel ditulis $n(S)$.',
    analogy:
      'Jika Anda memesan paket makan siang yang terdiri dari $3$ pilihan nasi dan $4$ pilihan lauk, daftar seluruh kombinasi paket yang mungkin Anda terima adalah Ruang Sampel ($n(S) = 3 \times 4 = 12$ paket), sedangkan satu paket spesifik seperti "(Nasi Uduk, Ayam Bakar)" adalah satu Titik Sampel.',
    whyFormulaWorks:
      'Ketika sebuah percobaan terdiri atas beberapa tahap independen dengan masing-masing $k_1, k_2, \dots, k_m$ pilihan hasil, setiap hasil tahap pertama berpasangan dengan seluruh hasil tahap kedua. Secara kombinatorik, total cabang akhir diagram pohon adalah perkalian $n(S) = k_1 \times k_2 \times \dots \times k_m$.',
    formulas: [
      {
        name: 'Kardinalitas Ruang Sampel Percobaan Berulang',
        latex: 'n(S) = k^m',
        notes: '$k$ = banyak hasil tiap percobaan tunggal; $m$ = banyak pengulangan percobaan.'
      },
      {
        name: 'Kardinalitas Percobaan Gabungan Berbeda',
        latex: 'n(S) = n(S_1) \times n(S_2)',
        notes: 'Berlaku untuk dua percobaan berbeda seperti $1$ koin ($2$) dan $1$ dadu ($6$) $\Rightarrow n(S)=12$.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Tentukan ruang sampel dan nilai $n(S)$ pada pelemparan $2$ buah koin logam secara bersamaan!',
        steps: [
          'Misalkan $A = \text{Angka}$ dan $G = \text{Gambar}$.',
          'Pasangan hasil koin pertama dan kedua: $S = \{(A,A), (A,G), (G,A), (G,G)\}$.',
          'Banyak titik sampel: $n(S) = 2^2 = 4$.'
        ],
        answer: '$S = \{(A,A), (A,G), (G,A), (G,G)\}$ dengan $n(S) = 4$.'
      },
      {
        level: 'Menengah',
        problem: 'Dua buah dadu bermata $6$ (merah dan putih) dilempar bersamaan. Berapa banyak titik sampel pada ruang sampelnya?',
        steps: [
          'Dadu merah memiliki $6$ kemungkinan: $\{1,2,3,4,5,6\}$.',
          'Dadu putih memiliki $6$ kemungkinan: $\{1,2,3,4,5,6\}$.',
          'Setiap pasangan terurut $(x,y)$ berbeda, sehingga $n(S) = 6 \times 6 = 36$.'
        ],
        answer: '$n(S) = 36$ titik sampel.'
      },
      {
        level: 'Lanjut',
        problem: 'Sebuah koin dilempar. Jika muncul Angka, sebuah dadu dilempar. Jika muncul Gambar, koin dilempar sekali lagi. Tentukan seluruh titik sampel dan nilai $n(S)$!',
        steps: [
          'Cabang 1 (Koin = $A$): diikuti dadu $\{1,2,3,4,5,6\} \Rightarrow 6$ titik sampel: $(A,1),(A,2),(A,3),(A,4),(A,5),(A,6)$.',
          'Cabang 2 (Koin = $G$): diikuti koin $\{A,G\} \Rightarrow 2$ titik sampel: $(G,A),(G,G)$.',
          'Total titik sampel: $n(S) = 6 + 2 = 8$.'
        ],
        answer: '$n(S) = 8$ titik sampel.'
      }
    ],
    commonMistakes: [
      'Menganggap $(A,G)$ dan $(G,A)$ pada pelemparan dua koin sebagai satu titik sampel yang sama.',
      'Menjumlahkan $6 + 6 = 12$ alih-alih mengalikan $6 \times 6 = 36$ untuk dua dadu.'
    ],
    summary: 'Ruang sampel $S$ memuat seluruh hasil yang mungkin. Gunakan tabel untuk $2$ tahap dan diagram pohon untuk percobaan bertingkat atau bersyarat.'
  },
  {
    id: 'bab-03',
    number: 3,
    slug: 'kejadian-dan-jenis-kejadian',
    title: 'Kejadian dan Jenis-Jenis Kejadian',
    level: 'Dasar',
    estimatedMinutes: 25,
    prerequisites: ['Bab 2: Ruang Sampel dan Titik Sampel', 'Notasi dasar himpunan ($\subset, \emptyset, \cup, \cap$)'],
    objectives: [
      'Memahami bahwa kejadian adalah himpunan bagian dari ruang sampel ($A \subseteq S$).',
      'Membedakan kejadian sederhana (elementer) dan kejadian majemuk.',
      'Mengidentifikasi kejadian mustahil ($\emptyset$) dan kejadian pasti ($S$).'
    ],
    fromZeroExplanation:
      'Kejadian (event) adalah himpunan bagian dari ruang sampel yang menjadi fokus perhatian kita. Jika ruang sampel berisi semua kemungkinan, maka kejadian adalah himpunan hasil yang memenuhi syarat tertentu yang kita inginkan.',
    analogy:
      'Pada satu set kartu bridge ($52$ kartu), seluruh tumpukan kartu adalah ruang sampel $S$. Jika Anda mencari "kartu As", maka keempat kartu As ($\text{As}\spadesuit, \text{As}\heartsuit, \text{As}\diamondsuit, \text{As}\clubsuit$) membentuk himpunan kejadian $A$ dengan $n(A) = 4$.',
    whyFormulaWorks:
      'Karena setiap kejadian $A$ merupakan subhimpunan dari $S$ ($A \subseteq S$), jumlah anggota $A$ tidak pernah negatif dan tidak pernah melebihi jumlah anggota $S$, yakni $0 \le n(A) \le n(S)$. Kejadian sederhana hanya memiliki $n(A) = 1$, sedangkan kejadian majemuk memiliki $n(A) > 1$.',
    formulas: [
      {
        name: 'Relasi Himpunan Kejadian',
        latex: '\emptyset \subseteq A \subseteq S',
        notes: '$\emptyset$ = kejadian mustahil ($n(\emptyset)=0$); $S$ = kejadian pasti.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Pada pelemparan sebuah dadu bermata $6$, tuliskan himpunan kejadian $K$ munculnya mata dadu bilangan prima dan tentukan $n(K)$!',
        steps: [
          'Ruang sampel $S = \{1, 2, 3, 4, 5, 6\}$.',
          'Bilangan prima dalam $S$ adalah $2, 3, 5$ (catatan: $1$ bukan bilangan prima).',
          'Maka $K = \{2, 3, 5\}$ dan $n(K) = 3$.'
        ],
        answer: '$K = \{2, 3, 5\}$ dengan $n(K) = 3$.'
      },
      {
        level: 'Menengah',
        problem: 'Dari pelemparan dua dadu, tuliskan himpunan kejadian $M$ munculnya jumlah mata dadu sama dengan $9$ dan hitung $n(M)$!',
        steps: [
          'Pasangan $(x,y)$ dengan $x+y=9$ dan $1 \le x,y \le 6$: $(3,6), (4,5), (5,4), (6,3)$.',
          'Jadi $M = \{(3,6), (4,5), (5,4), (6,3)\}$ dan $n(M) = 4$.'
        ],
        answer: '$n(M) = 4$.'
      },
      {
        level: 'Lanjut',
        problem: 'Dari angka $\{1, 2, 3, 4, 5\}$ disusun bilangan $2$ angka berbeda. Tentukan banyak anggota kejadian $E$ terbentuknya bilangan genap yang lebih dari $30$!',
        steps: [
          'Syarat bilangan $> 30$: angka puluhan $\in \{3, 4, 5\}$.',
          'Syarat bilangan genap: angka satuan $\in \{2, 4\}$ dan berbeda dari puluhan.',
          'Daftar anggota $E$: $32, 34, 42, 52, 54$.',
          'Diperoleh $n(E) = 5$.'
        ],
        answer: '$n(E) = 5$ bilangan.'
      }
    ],
    commonMistakes: [
      'Memasukkan angka $1$ sebagai bilangan prima saat mendaftar kejadian bilangan prima.',
      'Lupa memperhatikan kata kunci "berbeda" atau "tanpa pengembalian" saat menyusun anggota kejadian.'
    ],
    summary: 'Kejadian adalah subhimpunan ruang sampel $S$. Ketelitian dalam mendaftar anggota himpunan kejadian $n(A)$ menentukan ketepatan perhitungan peluang.'
  },
  {
    id: 'bab-04',
    number: 4,
    slug: 'peluang-suatu-kejadian',
    title: 'Peluang Suatu Kejadian (Peluang Klasik)',
    level: 'Dasar',
    estimatedMinutes: 30,
    prerequisites: ['Bab 2: Ruang Sampel', 'Bab 3: Kejadian dan Jenis Kejadian'],
    objectives: [
      'Menghitung peluang klasik suatu kejadian menggunakan rumus $P(A) = \frac{n(A)}{n(S)}$.',
      'Memastikan asumsi titik sampel sama besar peluangnya (equally likely) terpenuhi.',
      'Menyederhanakan hasil peluang dalam bentuk pecahan paling sederhana, desimal, atau persen.'
    ],
    fromZeroExplanation:
      'Definisi klasik peluang (Laplace) menyatakan bahwa jika setiap titik sampel dalam ruang sampel berhingga $S$ memiliki kesempatan yang sama untuk muncul, maka peluang kejadian $A$ adalah perbandingan antara banyaknya titik sampel dalam $A$ dengan banyaknya seluruh titik sampel dalam $S$.',
    analogy:
      'Dalam sebuah kotak terdapat $10$ bola identik ukuran dan beratnya: $3$ merah dan $7$ putih. Karena semua bola terasa sama saat diraba, masing-masing dari ke-$10$ bola punya peluang $\frac{1}{10}$ terambil. Karena ada $3$ bola merah, peluang terambil bola merah adalah $3 \times \frac{1}{10} = \frac{3}{10}$.',
    whyFormulaWorks:
      'Jika $n(S)$ titik sampel masing-masing memiliki bobot peluang $\frac{1}{n(S)}$, dan kejadian $A$ terdiri dari $n(A)$ titik sampel yang saling terpisah, maka menjumlahkan peluang tiap titik sampel di $A$ menghasilkan $\underbrace{\frac{1}{n(S)} + \dots + \frac{1}{n(S)}}_{n(A)\text{ kali}} = \frac{n(A)}{n(S)}$.',
    formulas: [
      {
        name: 'Rumus Peluang Klasik',
        latex: 'P(A) = \frac{n(A)}{n(S)}',
        notes: 'Berlaku bila semua titik sampel dalam $S$ memiliki peluang muncul yang sama.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Satu kartu diambil secara acak dari $1$ set kartu bridge ($52$ kartu). Berapa peluang terambilnya kartu King?',
        steps: [
          'Total kartu dalam satu set: $n(S) = 52$.',
          'Banyak kartu King ada $4$ (sekop, hati, wajik, keriting), sehingga $n(\text{King}) = 4$.',
          '$P(\text{King}) = \frac{4}{52} = \frac{1}{13}$.'
        ],
        answer: '$\frac{1}{13}$.'
      },
      {
        level: 'Menengah',
        problem: 'Dua dadu dilempar bersamaan. Tentukan peluang munculnya mata dadu berjumlah kurang dari $5$!',
        steps: [
          'Ruang sampel dua dadu: $n(S) = 36$.',
          'Jumlah $< 5$ berarti jumlah $2, 3,$ atau $4$: $\{(1,1), (1,2), (2,1), (1,3), (2,2), (3,1)\}$.',
          'Banyak titik sampel kejadian: $n(A) = 6$.',
          '$P(A) = \frac{6}{36} = \frac{1}{6}$.'
        ],
        answer: '$\frac{1}{6}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Tiga buah koin adil dilempar serentak. Berapa peluang munculnya minimal $2$ sisi Angka?',
        steps: [
          'Ruang sampel $3$ koin: $n(S) = 2^3 = 8$, yaitu $\{AAA, AAG, AGA, GAA, AGG, GAG, GGA, GGG\}$.',
          'Minimal $2$ Angka berarti tepat $2$ Angka atau $3$ Angka: $\{AAA, AAG, AGA, GAA\} \Rightarrow n(A) = 4$.',
          '$P(A) = \frac{4}{8} = \frac{1}{2}$.'
        ],
        answer: '$\frac{1}{2}$.'
      }
    ],
    commonMistakes: [
      'Menerapkan $P(A) = \frac{n(A)}{n(S)}$ pada ruang sampel yang titik sampelnya tidak sama peluangnya (misalnya dadu berat sebelah).',
      'Keliru menafsirkan kata "minimal $2$" (seharusnya $\ge 2$) dengan "tepat $2$" ($= 2$).'
    ],
    summary: 'Peluang klasik dihitung dengan membagi banyak hasil yang diharapkan $n(A)$ dengan total seluruh hasil yang sama kuat $n(S)$.'
  },
  {
    id: 'bab-05',
    number: 5,
    slug: 'komplemen-kejadian',
    title: 'Komplemen Suatu Kejadian',
    level: 'Dasar',
    estimatedMinutes: 25,
    prerequisites: ['Bab 4: Peluang Suatu Kejadian'],
    objectives: [
      "Memahami konsep kejadian komplemen $A^c$ (atau $A^c$) sebagai peristiwa "bukan $A$".',
      'Menggunakan identitas $P(A) + P(A^c) = 1$ untuk mempermudah perhitungan soal "minimal satu".'
    ],
    fromZeroExplanation:
      'Komplemen dari kejadian $A$, ditulis $A^c$ atau $A^c$, adalah himpunan seluruh titik sampel di ruang sampel $S$ yang TIDAK termasuk dalam $A$. Dalam setiap percobaan, kejadian $A$ pasti terjadi atau tidak terjadi—tidak ada kemungkinan ketiga.',
    analogy:
      'Jika peluang seorang pemanah mengenai sasaran adalah $0{,}85$ ($85\%$), maka peluang ia meleset (tidak mengenai sasaran) adalah sisanya, yakni $1 - 0{,}85 = 0{,}15$ ($15\%$).',
    whyFormulaWorks:
      'Himpunan $A$ dan $A^c$ saling asing dan gabungannya membentuk seluruh ruang sampel $S$, sehingga $n(A) + n(A^c) = n(S)$. Jika kedua ruas dibagi $n(S)$, diperoleh $\frac{n(A)}{n(S)} + \frac{n(A^c)}{n(S)} = 1 \iff P(A) + P(A^c) = 1$.',
    formulas: [
      {
        name: 'Identitas Peluang Komplemen',
        latex: "P(A^c) = 1 - P(A)",).
        notes: 'Sangat efisien untuk menghitung peluang "minimal satu berhasil" $= 1 - P(\text{semua gagal})$.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Peluang turun hujan besok adalah $\frac{3}{8}$. Berapa peluang besok tidak turun hujan?',
        steps: [
          'Misalkan $H$ = kejadian turun hujan, maka $P(H) = \frac{3}{8}$.',
          'Peluang tidak hujan $P(H^c) = 1 - \frac{3}{8} = \frac{5}{8}$.'
        ],
        answer: '$\frac{5}{8}$.'
      },
      {
        level: 'Menengah',
        problem: 'Dua buah dadu dilempar bersamaan. Hitunglah peluang munculnya mata dadu yang jumlahnya BUKAN $7$!',
        steps: [
          'Hitung komplemennya terlebih dahulu: kejadian $A$ = jumlah dadu sama dengan $7$.',
          'Pasangan berjumlah $7$: $\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\} \Rightarrow n(A) = 6$.',
          '$P(A) = \frac{6}{36} = \frac{1}{6}$.',
          '$P(A^c) = 1 - \frac{1}{6} = \frac{5}{6}$.'
        ],
        answer: '$\frac{5}{6}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Empat buah koin adil dilempar serentak. Tentukan peluang munculnya paling sedikit $1$ sisi Gambar!',
        steps: [
          'Komplemen dari "paling sedikit $1$ Gambar" adalah "tidak ada Gambar sama sekali" (semuanya Angka: $AAAA$).',
          'Total ruang sampel $4$ koin: $n(S) = 2^4 = 16$.',
          'Hanya ada $1$ titik sampel semua Angka, sehingga $P(\text{semua Angka}) = \frac{1}{16}$.',
          '$P(\text{minimal } 1 \text{ Gambar}) = 1 - \frac{1}{16} = \frac{15}{16}$.'
        ],
        answer: '$\frac{15}{16}$.'
      }
    ],
    commonMistakes: [
      'Menghitung satu per satu kasus "minimal 1" secara manual sehingga rawan terlewat, padahal jauh lebih cepat memakai komplemen.',
      'Salah menentukan lawan dari "minimal $1$" (lawannya adalah "nol / tidak ada sama sekali", bukan "maksimal $1$").'
    ],
    summary: 'Gunakan rumus komplemen $P(A) = 1 - P(A^c)$ setiap kali menghitung peluang komplemen jauh lebih singkat daripada menghitung langsung.'
  },
  {
    id: 'bab-06',
    number: 6,
    slug: 'peluang-kejadian-majemuk',
    title: 'Peluang Kejadian Majemuk (Aturan Penjumlahan Umum)',
    level: 'Menengah',
    estimatedMinutes: 35,
    prerequisites: ['Bab 4: Peluang Klasik', 'Operasi himpunan gabungan ($A \cup B$) dan irisan ($A \cap B$)'],
    objectives: [
      'Memahami makna kata hubung "ATAU" ($A \cup B$) dan "DAN" ($A \cap B$) dalam probabilitas.',
      'Menerapkan prinsip inklusi-eksklusi $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ tanpa menghitung ganda.'
    ],
    fromZeroExplanation:
      'Kejadian majemuk adalah kejadian yang dibentuk dengan menggabungkan dua atau lebih kejadian sederhana menggunakan operasi himpunan seperti gabungan ("$A$ atau $B$", ditulis $A \cup B$) maupun irisan ("$A$ dan $B$", ditulis $A \cap B$).',
    analogy:
      'Di sebuah kelas berisi $40$ siswa, $25$ suka Matematika dan $20$ suka Fisika. Jika kita menjumlahkan $25 + 20 = 45$, hasilnya melebihi jumlah siswa karena siswa yang menyukai keduanya terhitung dua kali! Agar adil, irisan yang menyukai keduanya harus dikurangkan satu kali.',
    whyFormulaWorks:
      'Menurut prinsip inklusi-eksklusi himpunan, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$. Ketika seluruh persamaan dibagi dengan $n(S)$, kita memperoleh aturan penjumlahan umum peluang: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.',
    formulas: [
      {
        name: 'Aturan Penjumlahan Umum Peluang',
        latex: 'P(A \cup B) = P(A) + P(B) - P(A \cap B)',
        notes: 'Pengurangan $P(A \cap B)$ mencegah penghitungan ganda pada titik sampel yang berada di kedua kejadian.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah dadu dilempar sekali. Tentukan peluang munculnya mata dadu bilangan genap ATAU bilangan prima!',
        steps: [
          '$S = \{1,2,3,4,5,6\}$, $n(S)=6$.',
          '$A = \text{genap} = \{2,4,6\} \Rightarrow P(A) = \frac{3}{6}$.',
          '$B = \text{prima} = \{2,3,5\} \Rightarrow P(B) = \frac{3}{6}$.',
          'Irisan $A \cap B = \{2\} \Rightarrow P(A \cap B) = \frac{1}{6}$.',
          '$P(A \cup B) = \frac{3}{6} + \frac{3}{6} - \frac{1}{6} = \frac{5}{6}$.'
        ],
        answer: '$\frac{5}{6}$.'
      },
      {
        level: 'Menengah',
        problem: 'Satu kartu diambil acak dari $52$ kartu bridge. Berapa peluang terambilnya kartu Hati ATAU kartu As?',
        steps: [
          'Banyak kartu Hati $n(H) = 13 \Rightarrow P(H) = \frac{13}{52}$.',
          'Banyak kartu As $n(A) = 4 \Rightarrow P(A) = \frac{4}{52}$.',
          'Kartu yang sekaligus Hati dan As adalah As Hati ($1$ kartu) $\Rightarrow P(H \cap A) = \frac{1}{52}$.',
          '$P(H \cup A) = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$.'
        ],
        answer: '$\frac{4}{13}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Dari $50$ mahasiswa, $30$ mengambil kuliah Statistika, $25$ mengambil Kalkulus, dan $10$ tidak mengambil keduanya. Jika dipilih $1$ mahasiswa secara acak, tentukan peluang ia mengambil Statistika sekaligus Kalkulus!',
        steps: [
          'Mahasiswa yang mengambil minimal satu dari keduanya: $n(S_t \cup K) = 50 - 10 = 40 \Rightarrow P(S_t \cup K) = \frac{40}{50}$.',
          'Gunakan $P(S_t \cup K) = P(S_t) + P(K) - P(S_t \cap K)$:',
          '$\frac{40}{50} = \frac{30}{50} + \frac{25}{50} - P(S_t \cap K) \Rightarrow P(S_t \cap K) = \frac{55 - 40}{50} = \frac{15}{50} = 0{,}3$.'
        ],
        answer: '$\frac{3}{10}$ atau $0{,}3$.'
      }
    ],
    commonMistakes: [
      'Langsung menjumlahkan $P(A) + P(B)$ tanpa memeriksa apakah $A$ dan $B$ memiliki anggota persekutuan ($A \cap B$).'
    ],
    summary: 'Kata "ATAU" berkorespondensi dengan gabungan $A \cup B$. Selalu periksa irisan $A \cap B$ dan kurangkan peluang irisannya satu kali.'
  },
  {
    id: 'bab-07',
    number: 7,
    slug: 'kejadian-saling-lepas',
    title: 'Kejadian Saling Lepas (Mutually Exclusive)',
    level: 'Menengah',
    estimatedMinutes: 25,
    prerequisites: ['Bab 6: Peluang Kejadian Majemuk'],
    objectives: [
      'Mengenali dua kejadian yang tidak mungkin terjadi bersamaan ($A \cap B = \emptyset$).',
      'Menerapkan rumus khusus $P(A \cup B) = P(A) + P(B)$ pada kejadian saling lepas.'
    ],
    fromZeroExplanation:
      'Dua kejadian $A$ dan $B$ disebut saling lepas (mutually exclusive / disjoint) apabila keduanya tidak memiliki satu pun titik sampel yang sama ($A \cap B = \emptyset$). Artinya, jika kejadian $A$ terjadi, kejadian $B$ mustahil terjadi pada percobaan yang sama.',
    analogy:
      'Pada satu kali lemparan koin, hasil tidak mungkin muncul Angka sekaligus Gambar pada saat bersamaan. Kedua hasil tersebut terpisah total (saling lepas).',
    whyFormulaWorks:
      'Karena $A \cap B = \emptyset$, maka $n(A \cap B) = 0$ sehingga $P(A \cap B) = 0$. Substitusi ke aturan penjumlahan umum $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ langsung menyederhanakan rumus menjadi $P(A \cup B) = P(A) + P(B)$.',
    formulas: [
      {
        name: 'Syarat & Rumus Kejadian Saling Lepas',
        latex: 'A \cap B = \emptyset \implies P(A \cup B) = P(A) + P(B)',
        notes: 'Catatan penting: Kejadian saling lepas TIDAK sama dengan kejadian saling bebas!'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah kotak berisi $5$ bola merah, $4$ bola biru, dan $3$ bola hijau. Diambil $1$ bola secara acak. Tentukan peluang terambil bola merah ATAU hijau!',
        steps: [
          'Total bola $n(S) = 5 + 4 + 3 = 12$.',
          'Sebuah bola tidak mungkin berwarna merah sekaligus hijau, jadi kedua kejadian saling lepas.',
          '$P(\text{Merah} \cup \text{Hijau}) = \frac{5}{12} + \frac{3}{12} = \frac{8}{12} = \frac{2}{3}$.'
        ],
        answer: '$\frac{2}{3}$.'
      },
      {
        level: 'Menengah',
        problem: 'Dua dadu dilempar bersamaan. Berapa peluang munculnya jumlah mata dadu $4$ ATAU jumlah mata dadu $10$?',
        steps: [
          'Jumlah $4$: $\{(1,3),(2,2),(3,1)\} \Rightarrow P(J_4) = \frac{3}{36}$.',
          'Jumlah $10$: $\{(4,6),(5,5),(6,4)\} \Rightarrow P(J_{10}) = \frac{3}{36}$.',
          'Karena jumlah mata dadu tidak mungkin $4$ sekaligus $10$, keduanya saling lepas:',
          '$P(J_4 \cup J_{10}) = \frac{3}{36} + \frac{3}{36} = \frac{6}{36} = \frac{1}{6}$.'
        ],
        answer: '$\frac{1}{6}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Diketahui $P(A) = 0{,}35$, $P(B) = 0{,}45$, dan $A$ serta $B$ saling lepas. Hitunglah $P(A^c \cap B^c)$!',
        steps: [
          'Berdasarkan hukum De Morgan, $A^c \cap B^c = (A \cup B)^c$.',
          'Karena $A$ dan $B$ saling lepas, $P(A \cup B) = 0{,}35 + 0{,}45 = 0{,}80$.',
          'Maka $P(A^c \cap B^c) = 1 - P(A \cup B) = 1 - 0{,}80 = 0{,}20$.'
        ],
        answer: '$0{,}20$.'
      }
    ],
    commonMistakes: [
      'Menyamakan istilah "saling lepas" ($P(A \cap B) = 0$) dengan "saling bebas" ($P(A \cap B) = P(A)\cdot P(B)$).'
    ],
    summary: 'Dua kejadian saling lepas tidak punya irisan ($A \cap B = \emptyset$), sehingga peluang gabungannya cukup dijumlahkan: $P(A \cup B) = P(A) + P(B)$.'
  },
  {
    id: 'bab-08',
    number: 8,
    slug: 'kejadian-saling-bebas',
    title: 'Kejadian Saling Bebas (Independent Events)',
    level: 'Menengah',
    estimatedMinutes: 35,
    prerequisites: ['Bab 4: Peluang Klasik', 'Perkalian pecahan'],
    objectives: [
      'Memahami makna independensi: terjadinya $A$ tidak mengubah peluang terjadinya $B$.',
      'Menerapkan aturan perkalian $P(A \cap B) = P(A) \times P(B)$ pada kejadian saling bebas.'
    ],
    fromZeroExplanation:
      'Dua kejadian $A$ dan $B$ dikatakan saling bebas (independen) jika terjadi atau tidak terjadinya kejadian $A$ sama sekali tidak memengaruhi besarnya peluang terjadinya kejadian $B$, dan sebaliknya. Biasanya terjadi pada dua percobaan terpisah atau pengambilan dengan pengembalian.',
    analogy:
      'Jika Anda melempar koin di Jakarta dan teman Anda melempar dadu di Surabaya, hasil koin Anda tidak mungkin memengaruhi angka dadu teman Anda. Peluang keduanya muncul sesuai target adalah hasil kali masing-masing peluangnya.',
    whyFormulaWorks:
      'Misalkan peluang $A$ terjadi adalah proporsi $P(A)$ dari seluruh kasus. Di dalam kelompok kasus saat $A$ terjadi, proporsi kemunculan $B$ tetap sama seperti semula yaitu $P(B)$ karena keduanya tidak saling memengaruhi. Proporsi dari proporsi adalah perkalian: $P(A \cap B) = P(A) \cdot P(B)$.',
    formulas: [
      {
        name: 'Aturan Perkalian Kejadian Saling Bebas',
        latex: 'P(A \cap B) = P(A) \times P(B)',
        notes: 'Untuk $k$ kejadian saling bebas: $P(A_1 \cap A_2 \cap \dots \cap A_k) = P(A_1)P(A_2)\cdots P(A_k)$.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah koin dan sebuah dadu dilempar bersamaan. Tentukan peluang munculnya sisi Angka pada koin DAN mata dadu prima pada dadu!',
        steps: [
          'Kejadian koin dan dadu saling bebas.',
          '$P(\text{Angka}) = \frac{1}{2}$ dan $P(\text{Prima}) = \frac{3}{6} = \frac{1}{2}$.',
          '$P(\text{Angka} \cap \text{Prima}) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.'
        ],
        answer: '$\frac{1}{4}$.'
      },
      {
        level: 'Menengah',
        problem: 'Kotak berisi $4$ bola merah dan $6$ bola putih. Diambil $1$ bola, dicatat warnanya, lalu DIKEMBALIKAN lagi ke kotak sebelum pengambilan kedua. Berapa peluang kedua bola yang terambil berwarna merah?',
        steps: [
          'Karena bola pertama dikembalikan, isi kotak pada pengambilan kedua tetap $4$ merah dari $10$ bola (saling bebas).',
          '$P(M_1) = \frac{4}{10} = \frac{2}{5}$, dan $P(M_2) = \frac{4}{10} = \frac{2}{5}$.',
          '$P(M_1 \cap M_2) = \frac{2}{5} \times \frac{2}{5} = \frac{4}{25}$.'
        ],
        answer: '$\frac{4}{25}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Peluang Andi lulus ujian adalah $0{,}8$, peluang Budi lulus $0{,}7$, dan peluang Citra lulus $0{,}9$. Jika kelulusan ketiganya saling bebas, tentukan peluang tepat dua orang dari mereka lulus!',
        steps: [
          'Tiga skenario saling lepas: (1) Andi & Budi lulus, Citra gagal; (2) Andi & Citra lulus, Budi gagal; (3) Budi & Citra lulus, Andi gagal.',
          '$P_1 = 0{,}8 \times 0{,}7 \times (1 - 0{,}9) = 0{,}56 \times 0{,}1 = 0{,}056$.',
          '$P_2 = 0{,}8 \times (1 - 0{,}7) \times 0{,}9 = 0{,}8 \times 0{,}3 \times 0{,}9 = 0{,}216$.',
          '$P_3 = (1 - 0{,}8) \times 0{,}7 \times 0{,}9 = 0{,}2 \times 0{,}63 = 0{,}126$.',
          'Total peluang $= 0{,}056 + 0{,}216 + 0{,}126 = 0{,}398$.'
        ],
        answer: '$0{,}398$.'
      }
    ],
    commonMistakes: [
      'Mengalikan peluang pada pengambilan TANPA pengembalian seolah-olah peluang pengambilan kedua tidak berubah.'
    ],
    summary: 'Gunakan $P(A \cap B) = P(A) \cdot P(B)$ hanya ketika dua kejadian benar-benar tidak saling memengaruhi.'
  },
  {
    id: 'bab-09',
    number: 9,
    slug: 'peluang-bersyarat',
    title: 'Peluang Bersyarat (Conditional Probability)',
    level: 'Lanjutan',
    estimatedMinutes: 40,
    prerequisites: ['Bab 6: Peluang Majemuk', 'Bab 8: Kejadian Saling Bebas'],
    objectives: [
      'Memahami notasi $P(A \mid B)$ sebagai peluang $A$ terjadi dengan syarat $B$ sudah pasti terjadi.',
      'Menghitung peluang bersyarat melalui penyempitan ruang sampel maupun rumus $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.'
    ],
    fromZeroExplanation:
      'Peluang bersyarat $P(A \mid B)$ dibaca "peluang terjadinya $A$ jika diketahui $B$ telah terjadi". Adanya informasi tambahan bahwa $B$ sudah terjadi akan menyempitkan ruang sampel awal $S$ menjadi himpunan $B$ saja.',
    analogy:
      'Jika Anda melempar satu dadu tertutup dan teman Anda memberi petunjuk "angka yang keluar adalah bilangan genap", maka ruang sampel Anda menyusut dari $\{1,2,3,4,5,6\}$ menjadi $\{2,4,6\}$. Dengan informasi baru itu, peluang angka tersebut adalah $2$ berubah dari $\frac{1}{6}$ menjadi $\frac{1}{3}$.',
    whyFormulaWorks:
      'Setelah $B$ diketahui terjadi, titik sampel yang mungkin hanyalah anggota $B$ (sebanyak $n(B)$). Di dalam $B$, titik sampel yang juga memenuhi $A$ adalah $A \cap B$ (sebanyak $n(A \cap B)$). Jadi $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$. Dengan membagi pembilang dan penyebut oleh $n(S)$, diperoleh $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ untuk $P(B) > 0$.',
    formulas: [
      {
        name: 'Rumus Peluang Bersyarat',
        latex: 'P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) > 0',
        notes: 'Menghasilkan aturan perkalian umum: $P(A \cap B) = P(B) \cdot P(A \mid B)$.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah dadu dilempar sekali. Diketahui mata dadu yang muncul adalah bilangan ganjil. Berapa peluang mata dadu tersebut adalah bilangan prima?',
        steps: [
          'Syarat $B$ = muncul ganjil $= \{1, 3, 5\} \Rightarrow n(B) = 3$.',
          'Kejadian $A$ = prima $= \{2, 3, 5\}$. Irisan $A \cap B = \{3, 5\} \Rightarrow n(A \cap B) = 2$.',
          '$P(A \mid B) = \frac{n(A \cap B)}{n(B)} = \frac{2}{3}$.'
        ],
        answer: '$\frac{2}{3}$.'
      },
      {
        level: 'Menengah',
        problem: 'Sebuah kotak berisi $5$ bola merah dan $3$ bola biru. Diambil $2$ bola satu per satu TANPA pengembalian. Berapa peluang kedua bola yang terambil berwarna merah?',
        steps: [
          'Pengambilan pertama merah: $P(M_1) = \frac{5}{8}$.',
          'Karena bola pertama merah tidak dikembalikan, tersisa $4$ merah dan $3$ biru (total $7$ bola).',
          'Peluang pengambilan kedua merah bersyarat pertama merah: $P(M_2 \mid M_1) = \frac{4}{7}$.',
          '$P(M_1 \cap M_2) = \frac{5}{8} \times \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$.'
        ],
        answer: '$\frac{5}{14}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Di sebuah sekolah, $60\%$ siswa menyukai Matematika, $40\%$ menyukai Bahasa Inggris, dan $24\%$ menyukai keduanya. Jika seorang siswa yang dipilih acak diketahui menyukai Matematika, berapa peluang ia juga menyukai Bahasa Inggris?',
        steps: [
          'Diketahui $P(M) = 0{,}60$, $P(I) = 0{,}40$, dan $P(M \cap I) = 0{,}24$.',
          '$P(I \mid M) = \frac{P(M \cap I)}{P(M)} = \frac{0{,}24}{0{,}60} = \frac{24}{60} = 0{,}40$ ($40\%$).'
        ],
        answer: '$0{,}40$ atau $40\%$.'
      }
    ],
    commonMistakes: [
      'Menukar penyebut pada rumus: $P(A \mid B)$ penyebutnya selalu syarat $P(B)$, bukan $P(A)$.'
    ],
    summary: 'Informasi syarat $B$ mempersempit ruang sampel menjadi $B$. Gunakan $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ untuk menghitungnya.'
  },
  {
    id: 'bab-10',
    number: 10,
    slug: 'frekuensi-harapan',
    title: 'Frekuensi Harapan',
    level: 'Dasar',
    estimatedMinutes: 20,
    prerequisites: ['Bab 4: Peluang Suatu Kejadian'],
    objectives: [
      'Menghitung taksiran rata-rata banyak kemunculan kejadian $A$ dalam $N$ kali percobaan.',
      'Menerapkan frekuensi harapan dalam pengambilan keputusan risiko dan populasi.'
    ],
    fromZeroExplanation:
      'Frekuensi harapan $F_h(A)$ adalah perkiraan teoretis berapa kali suatu kejadian $A$ diharapkan muncul apabila percobaan dilakukan sebanyak $N$ kali secara berulang dalam kondisi yang sama.',
    analogy:
      'Jika peluang mencetak gol dari titik penalti adalah $0{,}8$ ($80\%$), maka dari $25$ tendangan penalti yang dilakukan dengan kemampuan yang sama, frekuensi harapan gol tercipta adalah $0{,}8 \times 25 = 20$ gol.',
    whyFormulaWorks:
      'Peluang $P(A)$ menyatakan proporsi kemunculan rata-rata per $1$ percobaan. Ketika percobaan diulang $N$ kali secara identik, nilai ekspektasi jumlah kemunculannya adalah perkalian peluang tunggal dengan banyak percobaan: $F_h(A) = P(A) \times N$.',
    formulas: [
      {
        name: 'Rumus Frekuensi Harapan',
        latex: 'F_h(A) = P(A) \times N',
        notes: '$P(A)$ = peluang satu kali percobaan; $N$ = banyaknya percobaan yang dilakukan.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah dadu bermata $6$ dilempar sebanyak $180$ kali. Tentukan frekuensi harapan munculnya mata dadu faktor dari $6$!',
        steps: [
          'Faktor dari $6$ pada dadu: $\{1, 2, 3, 6\} \Rightarrow n(A) = 4$.',
          '$P(A) = \frac{4}{6} = \frac{2}{3}$.',
          '$F_h(A) = \frac{2}{3} \times 180 = 120$ kali.'
        ],
        answer: '$120$ kali.'
      },
      {
        level: 'Menengah',
        problem: 'Tiga buah koin dilempar bersama-sama sebanyak $240$ kali. Berapa frekuensi harapan munculnya tepat $2$ sisi Angka?',
        steps: [
          'Ruang sampel $3$ koin: $n(S) = 8$.',
          'Tepat $2$ Angka: $\{AAG, AGA, GAA\} \Rightarrow n(A) = 3$, sehingga $P(A) = \frac{3}{8}$.',
          '$F_h(A) = \frac{3}{8} \times 240 = 90$ kali.'
        ],
        answer: '$90$ kali.'
      },
      {
        level: 'Lanjut',
        problem: 'Peluang seorang penduduk di suatu kota terpapar flu musiman adalah $0{,}04$. Jika sampel acak $1.250$ penduduk diperiksa, berapa frekuensi harapan penduduk yang TIDAK terpapar flu?',
        steps: [
          'Peluang tidak terpapar flu: $P(F^c) = 1 - 0{,}04 = 0{,}96$.',
          '$F_h(F^c) = 0{,}96 \times 1.250 = 1.200$ orang.'
        ],
        answer: '$1.200$ orang.'
      }
    ],
    commonMistakes: [
      'Menjawab frekuensi harapan dengan nilai antara $0$ dan $1$ (lupa mengalikan dengan jumlah percobaan $N$).'
    ],
    summary: 'Frekuensi harapan adalah taksiran jumlah kemunculan kejadian dalam $N$ percobaan: $F_h(A) = P(A) \times N$.'
  },
  {
    id: 'bab-11',
    number: 11,
    slug: 'permutasi-dan-kombinasi',
    title: 'Permutasi dan Kombinasi dalam Peluang',
    level: 'Lanjutan',
    estimatedMinutes: 45,
    prerequisites: ['Notasi faktorial ($n! = n \times (n-1) \times \dots \times 1$)', 'Aturan perkalian'],
    objectives: [
      'Membedakan situasi yang memperhatikan urutan (Permutasi) dan mengabaikan urutan (Kombinasi).',
      'Menghitung $n(A)$ dan $n(S)$ menggunakan $P(n,r)$ dan $C(n,r)$ untuk menentukan peluang.'
    ],
    fromZeroExplanation:
      'Ketika ruang sampel terlalu besar untuk didaftar satu per satu, kita menggunakan kaidah pencacahan. Permutasi menghitung banyak susunan di mana URUTAN diperhatikan (misalnya jabatan Ketua-Sekretaris atau kode PIN). Kombinasi menghitung banyak pemilihan di mana URUTAN diabaikan (misalnya memilih $3$ anggota tim atau mengambil $3$ bola sekaligus dari kotak).',
    analogy:
      'Memilih juara $1$, juara $2$, dan juara $3$ dari $10$ pelari adalah Permutasi karena posisi medali berbeda. Sebaliknya, memilih $3$ pelari dari $10$ pelari untuk mewakili sekolah ke tingkat provinsi adalah Kombinasi karena ketiganya berangkat sebagai satu tim yang setara.',
    whyFormulaWorks:
      'Untuk menyusun $r$ objek dari $n$ objek berbeda: posisi ke-$1$ ada $n$ pilihan, posisi ke-$2$ ada $(n-1)$ pilihan, hingga posisi ke-$r$ ada $(n-r+1)$ pilihan. Hasil kalinya adalah $\frac{n!}{(n-r)!}$ (Permutasi). Karena setiap kelompok berisi $r$ objek dapat diurutkan dalam $r!$ cara yang berbeda, maka untuk mengabaikan urutan kita membagi hasil permutasi dengan $r!$, menghasilkan Kombinasi $\frac{n!}{r!(n-r)!}$.',
    formulas: [
      {
        name: 'Permutasi $r$ dari $n$ Objek',
        latex: 'P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}',
        notes: 'Gunakan ketika urutan posisi/jabatan/susunan berbeda menghasilkan kejadian berbeda.'
      },
      {
        name: 'Kombinasi $r$ dari $n$ Objek',
        latex: 'C(n, r) = \binom{n}{r} = \frac{n!}{r!(n-r)!}',
        notes: 'Gunakan ketika pengambilan dilakukan sekaligus atau membentuk kelompok tanpa urutan.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Dari $6$ putra dan $4$ putri akan dipilih $3$ orang secara acak untuk menjadi panitia. Tentukan peluang terpilihnya $2$ putra dan $1$ putri!',
        steps: [
          'Urutan panitia tidak diperhatikan $\Rightarrow$ gunakan Kombinasi.',
          'Total cara memilih $3$ dari $10$ orang: $n(S) = C(10,3) = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$.',
          'Cara memilih $2$ putra dari $6$ dan $1$ putri dari $4$: $n(A) = C(6,2) \times C(4,1) = 15 \times 4 = 60$.',
          '$P(A) = \frac{60}{120} = \frac{1}{2}$.'
        ],
        answer: '$\frac{1}{2}$.'
      },
      {
        level: 'Menengah',
        problem: 'Huruf-huruf pada kata "PELUANG" disusun secara acak membentuk kata baru. Berapa peluang huruf vokal selalu berada di kedua ujung (awal dan akhir)?',
        steps: [
          'Kata "PELUANG" terdiri dari $7$ huruf berbeda: $3$ vokal ($E, U, A$) dan $4$ konsonan ($P, L, N, G$).',
          'Total susunan: $n(S) = 7!$.',
          'Pilih dan susun $2$ vokal di ujung awal dan akhir: $P(3,2) = 3 \times 2 = 6$ cara.',
          'Susun sisa $5$ huruf di tengah: $5!$ cara. Jadi $n(A) = 6 \times 5!$.',
          '$P(A) = \frac{6 \times 5!}{7 \times 6 \times 5!} = \frac{1}{7}$.'
        ],
        answer: '$\frac{1}{7}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Sebuah kotak berisi $6$ bola merah dan $4$ bola putih. Diambil $3$ bola sekaligus secara acak. Tentukan peluang terambilnya paling sedikit $2$ bola merah!',
        steps: [
          'Total ruang sampel: $n(S) = C(10,3) = 120$.',
          'Kasus 1 ($2$ merah, $1$ putih): $C(6,2) \times C(4,1) = 15 \times 4 = 60$.',
          'Kasus 2 ($3$ merah, $0$ putih): $C(6,3) \times C(4,0) = 20 \times 1 = 20$.',
          '$n(A) = 60 + 20 = 80 \Rightarrow P(A) = \frac{80}{120} = \frac{2}{3}$.'
        ],
        answer: '$\frac{2}{3}$.'
      }
    ],
    commonMistakes: [
      'Menggunakan Permutasi saat mengambil beberapa bola sekaligus dari kotak (seharusnya Kombinasi).',
      'Lupa bahwa $0! = 1$ saat menghitung $C(n,n)$ atau $C(n,0)$.'
    ],
    summary: 'Tanyakan selalu: "Apakah urutan penempatan mengubah hasil?" Jika Ya $\rightarrow$ Permutasi; jika Tidak $\rightarrow$ Kombinasi.'
  },
  {
    id: 'bab-12',
    number: 12,
    slug: 'penerapan-soal-cerita-dan-hots',
    title: 'Penerapan Peluang dalam Soal Cerita & Penalaran HOTS',
    level: 'Mahir',
    estimatedMinutes: 50,
    prerequisites: ['Seluruh Bab 1 hingga Bab 11'],
    objectives: [
      'Memodelkan masalah kontekstual kompleks ke dalam bahasa himpunan dan probabilitas.',
      'Menggabungkan strategi komplemen, peluang bersyarat, dan kombinatorika secara sistematis.',
      'Memverifikasi kewajaran hasil akhir secara matematis.'
    ],
    fromZeroExplanation:
      'Soal cerita dan HOTS (Higher Order Thinking Skills) menggabungkan beberapa konsep peluang sekaligus. Kunci menyelesaikannya bukan menghafal rumus cepat, melainkan memecah cerita menjadi tahapan logis: identifikasi eksperimen, tentukan strategi (langsung vs komplemen, urutan penting vs tidak), lalu verifikasi bahwa $0 \le P(A) \le 1$.',
    analogy:
      'Menyelesaikan soal HOTS peluang mirip seperti menjadi detektif: setiap kalimat dalam soal adalah petunjuk yang menyaring ruang sampel hingga tersisa himpunan kejadian yang ditanyakan.',
    whyFormulaWorks:
      'Seluruh hukum probabilitas bersifat konsisten. Apakah suatu masalah diselesaikan menggunakan diagram pohon bertahap maupun kombinasi sekaligus, nilai peluang akhirnya akan selalu identik asalkan model ruang sampelnya tepat.',
    formulas: [
      {
        name: 'Strategi Pemecahan Masalah HOTS',
        latex: 'P(\text{Target}) = 1 - P(\text{Komplemen}) = \frac{\sum n(\text{Kasus Valid})}{n(S)}',
        notes: 'Bandingkan jumlah kasus langsung vs kasus komplemen; pilih yang jumlah kasusnya lebih sedikit.'
      }
    ],
    examples: [
      {
        level: 'Sederhana',
        problem: 'Sebuah password terdiri dari $2$ huruf berbeda dari $\{A, B, C, D\}$ diikuti $1$ angka dari $\{1, 2, 3\}$. Jika seseorang menebak secara acak sekali, berapa peluang tebakannya benar?',
        steps: [
          'Banyak susunan $2$ huruf berbeda dari $4$ huruf: $P(4,2) = 4 \times 3 = 12$.',
          'Banyak pilihan $1$ angka dari $3$ angka: $3$.',
          'Total password unik: $n(S) = 12 \times 3 = 36$.',
          'Hanya ada $1$ password yang benar, sehingga $P(\text{benar}) = \frac{1}{36}$.'
        ],
        answer: '$\frac{1}{36}$.'
      },
      {
        level: 'Menengah',
        problem: 'Dalam sebuah rapat terdapat $4$ pasang suami-istri ($8$ orang). Jika dipilih $2$ orang secara acak untuk menjadi panitia, berapa peluang yang terpilih BUKAN pasangan suami-istri?',
        steps: [
          'Total cara memilih $2$ orang dari $8$ orang: $n(S) = C(8,2) = \frac{8 \times 7}{2} = 28$.',
          'Gunakan komplemen: kejadian terpilih pasangan suami-istri ada $4$ pasang ($n(A^c) = 4$).',
          '$P(\text{suami-istri}) = \frac{4}{28} = \frac{1}{7}$.',
          '$P(\text{bukan suami-istri}) = 1 - \frac{1}{7} = \frac{6}{7}$.'
        ],
        answer: '$\frac{6}{7}$.'
      },
      {
        level: 'Lanjut',
        problem: 'Kotak A berisi $3$ bola merah dan $2$ putih. Kotak B berisi $2$ bola merah dan $4$ putih. Sebuah dadu dilempar: jika muncul angka prima, diambil $1$ bola dari Kotak A; jika bukan prima, diambil $1$ bola dari Kotak B. Berapa peluang terambil bola merah?',
        steps: [
          'Peluang dadu prima $\{2,3,5\}$: $P(A) = \frac{3}{6} = \frac{1}{2}$. Peluang bukan prima: $P(B) = \frac{1}{2}$.',
          'Peluang merah dari Kotak A: $P(M \mid A) = \frac{3}{5}$.',
          'Peluang merah dari Kotak B: $P(M \mid B) = \frac{2}{6} = \frac{1}{3}$.',
          'Hukum Peluang Total: $P(M) = P(A)P(M \mid A) + P(B)P(M \mid B) = \left(\frac{1}{2} \times \frac{3}{5}\right) + \left(\frac{1}{2} \times \frac{1}{3}\right) = \frac{3}{10} + \frac{1}{6} = \frac{9 + 5}{30} = \frac{14}{30} = \frac{7}{15}$.'
        ],
        answer: '$\frac{7}{15}$.'
      }
    ],
    commonMistakes: [
      'Terburu-buru mengalikan tanpa memecah skenario percabangan (Hukum Peluang Total).',
      'Lupa melakukan pengecekan akhir apakah hasil peluang berada di antara $0$ dan $1$.'
    ],
    summary: 'Soal HOTS diselesaikan dengan memetakan struktur masalah (diagram pohon, komplemen, atau kombinatorika) dan memverifikasi setiap langkah.'
  }
];
