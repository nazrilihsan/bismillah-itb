export const INITIAL_QUESTIONS = [
  {
    id: 'q-001',
    chapterId: 'bab-01',
    category: 'Konsep Dasar Peluang',
    difficulty: 'Mudah',
    question: 'Sebuah koin logam dilempar sebanyak $200$ kali dan muncul sisi Angka sebanyak $92$ kali. Pernyataan manakah yang paling tepat mengenai percobaan tersebut?',
    options: [
      'Peluang teoretis muncul Angka adalah $0{,}46$.',
      'Frekuensi relatif muncul Angka adalah $0{,}46$ dan peluang teoretisnya $0{,}50$.',
      'Koin tersebut pasti tidak seimbang karena hasilnya tidak tepat $100$.',
      'Pada lemparan ke-$201$, peluang muncul Angka pasti lebih besar dari $0{,}50$.',
      'Frekuensi relatif muncul Gambar adalah $0{,}46$.'
    ],
    correctIndex: 1,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: 'Total percobaan $N = 200$, frekuensi muncul Angka $f(A) = 92$.',
      asked: 'Perbandingan frekuensi relatif (peluang empiris) dan peluang teoretis.',
      concept: 'Frekuensi relatif vs peluang teoretis.',
      formula: '$f_r(A) = \frac{f(A)}{N}$ dan $P(A) = \frac{n(A)}{n(S)}$.',
      steps: [
        'Hitung frekuensi relatif Angka: $f_r(A) = \frac{92}{200} = 0{,}46$.',
        'Peluang teoretis koin simetris tetap $P(A) = \frac{1}{2} = 0{,}50$.',
        'Perbedaan kecil pada $200$ kali percobaan adalah variasi acak alami.'
      ],
      finalAnswer: 'B. Frekuensi relatif muncul Angka adalah $0{,}46$ dan peluang teoretisnya $0{,}50$.',
      distractors: 'Pilihan A menukar empiris dengan teoretis; Pilihan D adalah kekeliruan Gambler’s Fallacy; Pilihan E salah menghitung frekuensi Gambar ($108/200 = 0{,}54$).'
    }
  },
  {
    id: 'q-002',
    chapterId: 'bab-02',
    category: 'Ruang Sampel',
    difficulty: 'Mudah',
    question: 'Sebuah koin logam dan sebuah dadu bermata $6$ dilempar secara bersamaan. Banyaknya titik sampel pada ruang sampel percobaan tersebut adalah ...',
    options: ['$8$', '$12$', '$18$', '$24$', '$36$'],
    correctIndex: 1,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: 'Koin memiliki $2$ sisi ($A, G$) dan dadu memiliki $6$ sisi ($1,2,3,4,5,6$).',
      asked: 'Kardinalitas ruang sampel $n(S)$.',
      concept: 'Kaidah perkalian pada ruang sampel gabungan.',
      formula: '$n(S) = n(S_{\text{koin}}) \times n(S_{\text{dadu}})$.',
      steps: [
        'Substitusi jumlah hasil tiap alat: $n(S) = 2 \times 6 = 12$.'
      ],
      finalAnswer: 'B. $12$',
      distractors: 'Pilihan A ($8$) salah menjumlahkan $2+6$; Pilihan E ($36$) adalah ruang sampel dua dadu.'
    }
  },
  {
    id: 'q-003',
    chapterId: 'bab-03',
    category: 'Kejadian',
    difficulty: 'Sedang',
    question: 'Dua buah dadu bermata $6$ dilempar bersamaan. Banyaknya titik sampel untuk kejadian munculnya selisih kedua mata dadu sama dengan $3$ adalah ...',
    options: ['$3$', '$4$', '$5$', '$6$', '$8$'],
    correctIndex: 3,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: 'Dua dadu dengan mata $1$ sampai $6$, syarat $|x - y| = 3$.',
      asked: 'Banyak titik sampel $n(A)$.',
      concept: 'Pendaftaran anggota himpunan kejadian.',
      formula: '$A = \{(x,y) \in S \mid |x - y| = 3\}$.',
      steps: [
        'Daftarkan seluruh pasangan terurut $(x,y)$ dengan selisih $3$: $(1,4), (2,5), (3,6), (4,1), (5,2), (6,3)$.',
        'Hitung total pasangan: $n(A) = 6$.'
      ],
      finalAnswer: 'D. $6$',
      distractors: 'Pilihan A ($3$) hanya menghitung pasangan $(x,y)$ saat $x < y$ dan melupakan urutan sebaliknya.'
    }
  },
  {
    id: 'q-004',
    chapterId: 'bab-04',
    category: 'Peluang Klasik',
    difficulty: 'Mudah',
    question: 'Dalam sebuah kantong terdapat $6$ kelereng merah, $5$ kelereng biru, dan $4$ kelereng kuning. Jika diambil $1$ kelereng secara acak, peluang terambilnya kelereng berwarna biru adalah ...',
    options: ['$\frac{1}{5}$', '$\frac{4}{15}$', '$\frac{1}{3}$', '$\frac{2}{5}$', '$\frac{1}{2}$'],
    correctIndex: 2,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$n(\text{Merah})=6$, $n(\text{Biru})=5$, $n(\text{Kuning})=4$.',
      asked: 'Peluang terambil kelereng biru $P(\text{Biru})$.',
      concept: 'Peluang klasik Laplace.',
      formula: '$P(A) = \frac{n(A)}{n(S)}$.',
      steps: [
        'Total kelereng $n(S) = 6 + 5 + 4 = 15$.',
        '$P(\text{Biru}) = \frac{5}{15} = \frac{1}{3}$.'
      ],
      finalAnswer: 'C. $\frac{1}{3}$',
      distractors: 'Pilihan B ($\frac{4}{15}$) adalah peluang kuning; Pilihan D ($\frac{2}{5}$) adalah peluang merah.'
    }
  },
  {
    id: 'q-005',
    chapterId: 'bab-05',
    category: 'Komplemen',
    difficulty: 'Sedang',
    question: 'Tiga buah koin seimbang dilempar serentak satu kali. Peluang munculnya paling sedikit $1$ sisi Gambar adalah ...',
    options: ['$\frac{1}{8}$', '$\frac{3}{8}$', '$\frac{1}{2}$', '$\frac{3}{4}$', '$\frac{7}{8}$'],
    correctIndex: 4,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$3$ koin adil dilempar serentak ($n(S) = 2^3 = 8$).',
      asked: 'Peluang minimal $1$ Gambar.',
      concept: 'Identitas kejadian komplemen.',
      formula: '$P(A) = 1 - P(A^c)$.',
      steps: [
        'Komplemen dari "minimal $1$ Gambar" adalah "semua Angka" ($AAA$), yang hanya memiliki $1$ titik sampel.',
        '$P(\text{semua Angka}) = \frac{1}{8}$.',
        '$P(\text{minimal } 1 \text{ Gambar}) = 1 - \frac{1}{8} = \frac{7}{8}$.'
      ],
      finalAnswer: 'E. $\frac{7}{8}$',
      distractors: 'Pilihan A ($\frac{1}{8}$) adalah peluang komplemennya; Pilihan B ($\frac{3}{8}$) adalah peluang tepat $1$ Gambar.'
    }
  },
  {
    id: 'q-006',
    chapterId: 'bab-06',
    category: 'Peluang Majemuk',
    difficulty: 'Sedang',
    question: 'Satu kartu diambil secara acak dari $1$ set kartu bridge ($52$ kartu). Peluang terambilnya kartu Sekop ATAU kartu bergambar (Jack, Queen, King) adalah ...',
    options: ['$\frac{11}{26}$', '$\frac{25}{52}$', '$\frac{1}{2}$', '$\frac{15}{26}$', '$\frac{31}{52}$'],
    correctIndex: 0,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$n(S) = 52$; kartu Sekop $n(A) = 13$; kartu bergambar (J, Q, K pada $4$ jenis) $n(B) = 12$.',
      asked: 'Peluang $P(A \cup B)$.',
      concept: 'Aturan penjumlahan umum kejadian tidak saling lepas.',
      formula: '$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.',
      steps: [
        'Irisan $A \cap B$ adalah kartu bergambar yang berjenis Sekop ($J\spadesuit, Q\spadesuit, K\spadesuit$), sebanyak $3$ kartu.',
        '$P(A \cup B) = \frac{13}{52} + \frac{12}{52} - \frac{3}{52} = \frac{22}{52} = \frac{11}{26}$.'
      ],
      finalAnswer: 'A. $\frac{11}{26}$',
      distractors: 'Pilihan B ($\frac{25}{52}$) terjadi jika lupa mengurangkan irisan $3$ kartu Sekop bergambar.'
    }
  },
  {
    id: 'q-007',
    chapterId: 'bab-07',
    category: 'Kejadian Saling Lepas',
    difficulty: 'Mudah',
    question: 'Dua buah dadu bermata $6$ dilempar serentak. Peluang munculnya mata dadu berjumlah $5$ ATAU berjumlah $9$ adalah ...',
    options: ['$\frac{1}{9}$', '$\frac{1}{6}$', '$\frac{2}{9}$', '$\frac{1}{4}$', '$\frac{5}{18}$'],
    correctIndex: 2,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$n(S) = 36$. Jumlah $5$: $\{(1,4),(2,3),(3,2),(4,1)\}$. Jumlah $9$: $\{(3,6),(4,5),(5,4),(6,3)\}$.',
      asked: 'Peluang jumlah $5$ atau $9$.',
      concept: 'Kejadian saling lepas ($A \cap B = \emptyset$).',
      formula: '$P(A \cup B) = P(A) + P(B)$.',
      steps: [
        '$P(\text{jumlah } 5) = \frac{4}{36}$ dan $P(\text{jumlah } 9) = \frac{4}{36}$.',
        'Karena saling lepas: $P(A \cup B) = \frac{4}{36} + \frac{4}{36} = \frac{8}{36} = \frac{2}{9}$.'
      ],
      finalAnswer: 'C. $\frac{2}{9}$',
      distractors: 'Pilihan A ($\frac{1}{9}$) hanya menghitung salah satu kejadian saja.'
    }
  },
  {
    id: 'q-008',
    chapterId: 'bab-08',
    category: 'Kejadian Saling Bebas',
    difficulty: 'Sedang',
    question: 'Peluang Rina lulus tes masuk perguruan tinggi adalah $0{,}75$ dan peluang Sinta lulus adalah $0{,}80$. Jika kelulusan keduanya saling bebas, peluang Rina lulus tetapi Sinta tidak lulus adalah ...',
    options: ['$0{,}15$', '$0{,}20$', '$0{,}25$', '$0{,}60$', '$0{,}95$'],
    correctIndex: 0,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$P(R) = 0{,}75$ dan $P(S) = 0{,}80$.',
      asked: '$P(R \cap S^c)$.',
      concept: 'Kejadian saling bebas dan komplemen.',
      formula: '$P(R \cap S^c) = P(R) \times (1 - P(S))$.',
      steps: [
        'Hitung peluang Sinta tidak lulus: $P(S^c) = 1 - 0{,}80 = 0{,}20$.',
        'Kalikan karena saling bebas: $P(R \cap S^c) = 0{,}75 \times 0{,}20 = 0{,}15$.'
      ],
      finalAnswer: 'A. $0{,}15$',
      distractors: 'Pilihan D ($0{,}60$) adalah peluang keduanya lulus ($0{,}75 \times 0{,}80$).'
    }
  },
  {
    id: 'q-009',
    chapterId: 'bab-09',
    category: 'Peluang Bersyarat',
    difficulty: 'Sulit',
    question: 'Sebuah kotak berisi $6$ bola merah dan $4$ bola putih. Diambil $2$ bola satu per satu tanpa pengembalian. Jika diketahui bola pertama yang terambil berwarna merah, peluang bola kedua berwarna putih adalah ...',
    options: ['$\frac{4}{10}$', '$\frac{4}{9}$', '$\frac{2}{5}$', '$\frac{24}{90}$', '$\frac{5}{9}$'],
    correctIndex: 1,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: 'Awal: $6$ merah dan $4$ putih (total $10$). Bola pertama merah sudah terambil dan tidak dikembalikan.',
      asked: '$P(P_2 \mid M_1)$.',
      concept: 'Peluang bersyarat pada pengambilan tanpa pengembalian.',
      formula: '$P(P_2 \mid M_1) = \frac{n(\text{Putih tersisa})}{n(\text{Total bola tersisa})}$.',
      steps: [
        'Setelah $1$ bola merah terambil, sisa bola di kotak adalah $5$ merah dan $4$ putih (total $9$ bola).',
        'Maka $P(P_2 \mid M_1) = \frac{4}{9}$.'
      ],
      finalAnswer: 'B. $\frac{4}{9}$',
      distractors: 'Pilihan A ($\frac{4}{10}$) lupa mengurangi total bola; Pilihan D ($\frac{24}{90}$) adalah $P(M_1 \cap P_2)$, bukan peluang bersyaratnya.'
    }
  },
  {
    id: 'q-010',
    chapterId: 'bab-10',
    category: 'Frekuensi Harapan',
    difficulty: 'Mudah',
    question: 'Dua buah dadu dilempar bersama-sama sebanyak $360$ kali. Frekuensi harapan munculnya mata dadu berjumlah $10$ adalah ...',
    options: ['$10$', '$20$', '$30$', '$40$', '$60$'],
    correctIndex: 2,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: 'Banyak percobaan $N = 360$, ruang sampel dua dadu $n(S) = 36$.',
      asked: 'Frekuensi harapan $F_h(\text{jumlah } 10)$.',
      concept: 'Frekuensi harapan kejadian.',
      formula: '$F_h(A) = P(A) \times N$.',
      steps: [
        'Pasangan mata dadu berjumlah $10$: $\{(4,6), (5,5), (6,4)\} \Rightarrow n(A) = 3$.',
        '$P(A) = \frac{3}{36} = \frac{1}{12}$.',
        '$F_h(A) = \frac{1}{12} \times 360 = 30$ kali.'
      ],
      finalAnswer: 'C. $30$',
      distractors: 'Pilihan B ($20$) menggunakan $n(A)=2$ (lupa membedakan $(4,6)$ dan $(6,4)$).'
    }
  },
  {
    id: 'q-011',
    chapterId: 'bab-11',
    category: 'Kombinasi',
    difficulty: 'Sedang',
    question: 'Dari $5$ bola merah dan $3$ bola biru dalam sebuah kotak, diambil $3$ bola sekaligus secara acak. Peluang terambilnya $2$ bola merah dan $1$ bola biru adalah ...',
    options: ['$\frac{15}{56}$', '$\frac{3}{8}$', '$\frac{15}{28}$', '$\frac{5}{8}$', '$\frac{30}{56}$'],
    correctIndex: 2,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$5$ merah, $3$ biru (total $8$ bola), diambil $3$ bola sekaligus.',
      asked: 'Peluang $2$ merah dan $1$ biru.',
      concept: 'Kombinasi pada pengambilan sekaligus.',
      formula: '$P(A) = \frac{C(5,2) \times C(3,1)}{C(8,3)}$.',
      steps: [
        'Hitung ruang sampel: $C(8,3) = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$.',
        'Hitung kejadian: $C(5,2) = 10$ dan $C(3,1) = 3$, sehingga $n(A) = 10 \times 3 = 30$.',
        '$P(A) = \frac{30}{56} = \frac{15}{28}$.'
      ],
      finalAnswer: 'C. $\frac{15}{28}$',
      distractors: 'Pilihan A ($\frac{15}{56}$) lupa mengalikan dengan $C(3,1) = 3$.'
    }
  },
  {
    id: 'q-012',
    chapterId: 'bab-12',
    category: 'Soal Cerita & HOTS',
    difficulty: 'Sulit',
    question: 'Dalam suatu rapat terdapat $5$ pasang suami-istri ($10$ orang). Jika dipilih $2$ orang secara acak untuk menjadi perwakilan, peluang terpilihnya dua orang yang BUKAN pasangan suami-istri adalah ...',
    options: ['$\frac{1}{9}$', '$\frac{4}{9}$', '$\frac{5}{9}$', '$\frac{8}{9}$', '$\frac{9}{10}$'],
    correctIndex: 3,
    verified: true,
    source: 'Kurikulum Inti PLH',
    explanation: {
      known: '$5$ pasang suami-istri $= 10$ orang, dipilih $2$ orang secara acak.',
      asked: 'Peluang $2$ orang terpilih bukan pasangan suami-istri.',
      concept: 'Kombinasi dan prinsip komplemen.',
      formula: '$P(\text{Bukan Pasangan}) = 1 - \frac{n(\text{Pasangan})}{C(10,2)}$.',
      steps: [
        'Banyak cara memilih $2$ orang dari $10$ orang: $n(S) = C(10,2) = \frac{10 \times 9}{2} = 45$.',
        'Banyak cara terpilih pasangan suami-istri yang sah: $5$ cara.',
        '$P(\text{Pasangan}) = \frac{5}{45} = \frac{1}{9}$.',
        '$P(\text{Bukan Pasangan}) = 1 - \frac{1}{9} = \frac{8}{9}$.'
      ],
      finalAnswer: 'D. $\frac{8}{9}$',
      distractors: 'Pilihan A ($\frac{1}{9}$) adalah peluang terpilihnya pasangan suami-istri.'
    }
  }
];
