import { Question } from '@/app/App';

// TWK Questions with complete answers
const twkQuestionsData: Omit<Question, 'id'>[] = [
  {
    type: 'TWK',
    text: 'Kedudukan Pancasila sebagai dasar negara Indonesia tercantum dalam...',
    options: [
      { label: 'A', value: 'A', text: 'Pembukaan UUD 1945 alinea ke-4', isCorrect: true },
      { label: 'B', value: 'B', text: 'Batang Tubuh UUD 1945 Pasal 1', isCorrect: false },
      { label: 'C', value: 'C', text: 'Pembukaan UUD 1945 alinea ke-1', isCorrect: false },
      { label: 'D', value: 'D', text: 'Penjelasan UUD 1945', isCorrect: false },
      { label: 'E', value: 'E', text: 'Dekrit Presiden 5 Juli 1959', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'UUD 1945 mengalami amandemen sebanyak...',
    options: [
      { label: 'A', value: 'A', text: '2 kali', isCorrect: false },
      { label: 'B', value: 'B', text: '3 kali', isCorrect: false },
      { label: 'C', value: 'C', text: '4 kali', isCorrect: true },
      { label: 'D', value: 'D', text: '5 kali', isCorrect: false },
      { label: 'E', value: 'E', text: '6 kali', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Semboyan Bhinneka Tunggal Ika terdapat dalam kitab...',
    options: [
      { label: 'A', value: 'A', text: 'Negarakertagama', isCorrect: false },
      { label: 'B', value: 'B', text: 'Sutasoma', isCorrect: true },
      { label: 'C', value: 'C', text: 'Arjunawiwaha', isCorrect: false },
      { label: 'D', value: 'D', text: 'Pararaton', isCorrect: false },
      { label: 'E', value: 'E', text: 'Kakawin Ramayana', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Pancasila sebagai ideologi terbuka artinya...',
    options: [
      { label: 'A', value: 'A', text: 'Dapat diubah sesuai keinginan rakyat', isCorrect: false },
      { label: 'B', value: 'B', text: 'Terbuka terhadap ideologi asing', isCorrect: false },
      { label: 'C', value: 'C', text: 'Nilai dasarnya tetap, namun dapat dikembangkan sesuai perkembangan zaman', isCorrect: true },
      { label: 'D', value: 'D', text: 'Dapat diganti dengan ideologi lain', isCorrect: false },
      { label: 'E', value: 'E', text: 'Tidak memiliki nilai-nilai yang pasti', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Hak dan kewajiban warga negara diatur dalam UUD 1945 pasal...',
    options: [
      { label: 'A', value: 'A', text: 'Pasal 26-28', isCorrect: false },
      { label: 'B', value: 'B', text: 'Pasal 27-34', isCorrect: true },
      { label: 'C', value: 'C', text: 'Pasal 1-7', isCorrect: false },
      { label: 'D', value: 'D', text: 'Pasal 18-25', isCorrect: false },
      { label: 'E', value: 'E', text: 'Pasal 35-37', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Lembaga negara yang berwenang mengubah dan menetapkan UUD adalah...',
    options: [
      { label: 'A', value: 'A', text: 'DPR', isCorrect: false },
      { label: 'B', value: 'B', text: 'Presiden', isCorrect: false },
      { label: 'C', value: 'C', text: 'MPR', isCorrect: true },
      { label: 'D', value: 'D', text: 'Mahkamah Konstitusi', isCorrect: false },
      { label: 'E', value: 'E', text: 'DPD', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Lambang negara Indonesia adalah Garuda Pancasila dengan semboyan...',
    options: [
      { label: 'A', value: 'A', text: 'Bhineka Tunggal Ika', isCorrect: true },
      { label: 'B', value: 'B', text: 'Bhinneka Tunggal Eka', isCorrect: false },
      { label: 'C', value: 'C', text: 'Bhineka Eka Tunggal', isCorrect: false },
      { label: 'D', value: 'D', text: 'Satu Nusa Satu Bangsa', isCorrect: false },
      { label: 'E', value: 'E', text: 'Persatuan Indonesia', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Presiden dan Wakil Presiden dipilih secara langsung oleh rakyat sejak tahun...',
    options: [
      { label: 'A', value: 'A', text: '1999', isCorrect: false },
      { label: 'B', value: 'B', text: '2001', isCorrect: false },
      { label: 'C', value: 'C', text: '2004', isCorrect: true },
      { label: 'D', value: 'D', text: '2009', isCorrect: false },
      { label: 'E', value: 'E', text: '2014', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Makna sila ke-3 Pancasila "Persatuan Indonesia" adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Mengutamakan kepentingan golongan tertentu', isCorrect: false },
      { label: 'B', value: 'B', text: 'Menempatkan persatuan dan kesatuan di atas kepentingan pribadi dan golongan', isCorrect: true },
      { label: 'C', value: 'C', text: 'Memaksakan kehendak kepada orang lain', isCorrect: false },
      { label: 'D', value: 'D', text: 'Mengutamakan kepentingan daerah sendiri', isCorrect: false },
      { label: 'E', value: 'E', text: 'Membeda-bedakan suku dan agama', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Fungsi MPR menurut UUD 1945 setelah amandemen adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Memilih Presiden dan Wakil Presiden', isCorrect: false },
      { label: 'B', value: 'B', text: 'Mengubah dan menetapkan UUD', isCorrect: true },
      { label: 'C', value: 'C', text: 'Membuat Undang-Undang', isCorrect: false },
      { label: 'D', value: 'D', text: 'Mengangkat hakim agung', isCorrect: false },
      { label: 'E', value: 'E', text: 'Mengawasi jalannya pemerintahan', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Sistem pemerintahan Indonesia menurut UUD 1945 adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Parlementer', isCorrect: false },
      { label: 'B', value: 'B', text: 'Presidensial', isCorrect: true },
      { label: 'C', value: 'C', text: 'Monarki', isCorrect: false },
      { label: 'D', value: 'D', text: 'Liberal', isCorrect: false },
      { label: 'E', value: 'E', text: 'Komunis', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Proklamasi kemerdekaan Indonesia dibacakan pada tanggal...',
    options: [
      { label: 'A', value: 'A', text: '17 Agustus 1945', isCorrect: true },
      { label: 'B', value: 'B', text: '18 Agustus 1945', isCorrect: false },
      { label: 'C', value: 'C', text: '16 Agustus 1945', isCorrect: false },
      { label: 'D', value: 'D', text: '17 Juli 1945', isCorrect: false },
      { label: 'E', value: 'E', text: '1 Juni 1945', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Piagam Jakarta disahkan pada tanggal...',
    options: [
      { label: 'A', value: 'A', text: '1 Juni 1945', isCorrect: false },
      { label: 'B', value: 'B', text: '22 Juni 1945', isCorrect: true },
      { label: 'C', value: 'C', text: '17 Agustus 1945', isCorrect: false },
      { label: 'D', value: 'D', text: '18 Agustus 1945', isCorrect: false },
      { label: 'E', value: 'E', text: '29 Mei 1945', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Jumlah provinsi di Indonesia saat ini adalah...',
    options: [
      { label: 'A', value: 'A', text: '33 provinsi', isCorrect: false },
      { label: 'B', value: 'B', text: '34 provinsi', isCorrect: false },
      { label: 'C', value: 'C', text: '35 provinsi', isCorrect: false },
      { label: 'D', value: 'D', text: '37 provinsi', isCorrect: false },
      { label: 'E', value: 'E', text: '38 provinsi', isCorrect: true },
    ],
  },
  {
    type: 'TWK',
    text: 'Bentuk negara Indonesia adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Kesatuan', isCorrect: true },
      { label: 'B', value: 'B', text: 'Serikat', isCorrect: false },
      { label: 'C', value: 'C', text: 'Federal', isCorrect: false },
      { label: 'D', value: 'D', text: 'Konfederasi', isCorrect: false },
      { label: 'E', value: 'E', text: 'Dominion', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Lembaga yang berwenang melakukan judicial review terhadap UU adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Mahkamah Agung', isCorrect: false },
      { label: 'B', value: 'B', text: 'Mahkamah Konstitusi', isCorrect: true },
      { label: 'C', value: 'C', text: 'DPR', isCorrect: false },
      { label: 'D', value: 'D', text: 'MPR', isCorrect: false },
      { label: 'E', value: 'E', text: 'Presiden', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea ke...',
    options: [
      { label: 'A', value: 'A', text: 'Pertama', isCorrect: false },
      { label: 'B', value: 'B', text: 'Kedua', isCorrect: false },
      { label: 'C', value: 'C', text: 'Ketiga', isCorrect: false },
      { label: 'D', value: 'D', text: 'Keempat', isCorrect: true },
      { label: 'E', value: 'E', text: 'Kelima', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD. Hal ini tercantum dalam pasal...',
    options: [
      { label: 'A', value: 'A', text: 'Pasal 1 ayat (1)', isCorrect: false },
      { label: 'B', value: 'B', text: 'Pasal 1 ayat (2)', isCorrect: true },
      { label: 'C', value: 'C', text: 'Pasal 2 ayat (1)', isCorrect: false },
      { label: 'D', value: 'D', text: 'Pasal 3 ayat (1)', isCorrect: false },
      { label: 'E', value: 'E', text: 'Pasal 4 ayat (1)', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Masa jabatan Presiden dan Wakil Presiden adalah...',
    options: [
      { label: 'A', value: 'A', text: '4 tahun', isCorrect: false },
      { label: 'B', value: 'B', text: '5 tahun', isCorrect: true },
      { label: 'C', value: 'C', text: '6 tahun', isCorrect: false },
      { label: 'D', value: 'D', text: '7 tahun', isCorrect: false },
      { label: 'E', value: 'E', text: 'Seumur hidup', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Lembaga tinggi negara yang memiliki fungsi legislasi adalah...',
    options: [
      { label: 'A', value: 'A', text: 'MPR', isCorrect: false },
      { label: 'B', value: 'B', text: 'DPR', isCorrect: true },
      { label: 'C', value: 'C', text: 'DPD', isCorrect: false },
      { label: 'D', value: 'D', text: 'Presiden', isCorrect: false },
      { label: 'E', value: 'E', text: 'MA', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Sila pertama Pancasila adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Ketuhanan Yang Maha Esa', isCorrect: true },
      { label: 'B', value: 'B', text: 'Kemanusiaan yang adil dan beradab', isCorrect: false },
      { label: 'C', value: 'C', text: 'Persatuan Indonesia', isCorrect: false },
      { label: 'D', value: 'D', text: 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan', isCorrect: false },
      { label: 'E', value: 'E', text: 'Keadilan sosial bagi seluruh rakyat Indonesia', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Komisi Pemberantasan Korupsi (KPK) dibentuk berdasarkan UU Nomor...',
    options: [
      { label: 'A', value: 'A', text: 'UU No. 28 Tahun 1999', isCorrect: false },
      { label: 'B', value: 'B', text: 'UU No. 30 Tahun 2002', isCorrect: true },
      { label: 'C', value: 'C', text: 'UU No. 31 Tahun 1999', isCorrect: false },
      { label: 'D', value: 'D', text: 'UU No. 20 Tahun 2001', isCorrect: false },
      { label: 'E', value: 'E', text: 'UU No. 25 Tahun 2003', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Badan yang berwenang menetapkan APBN adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Presiden', isCorrect: false },
      { label: 'B', value: 'B', text: 'DPR', isCorrect: true },
      { label: 'C', value: 'C', text: 'MPR', isCorrect: false },
      { label: 'D', value: 'D', text: 'Menteri Keuangan', isCorrect: false },
      { label: 'E', value: 'E', text: 'BPK', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Panitia Sembilan yang merumuskan Piagam Jakarta diketuai oleh...',
    options: [
      { label: 'A', value: 'A', text: 'Ir. Soekarno', isCorrect: true },
      { label: 'B', value: 'B', text: 'Drs. Mohammad Hatta', isCorrect: false },
      { label: 'C', value: 'C', text: 'Mr. Muhammad Yamin', isCorrect: false },
      { label: 'D', value: 'D', text: 'Mr. Supomo', isCorrect: false },
      { label: 'E', value: 'E', text: 'Ki Bagus Hadikusumo', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Badan yang bertugas mengawasi keuangan negara adalah...',
    options: [
      { label: 'A', value: 'A', text: 'DPR', isCorrect: false },
      { label: 'B', value: 'B', text: 'BPK', isCorrect: true },
      { label: 'C', value: 'C', text: 'KPK', isCorrect: false },
      { label: 'D', value: 'D', text: 'Kementerian Keuangan', isCorrect: false },
      { label: 'E', value: 'E', text: 'Bank Indonesia', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Hak imunitas anggota DPR adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Hak untuk tidak dituntut di pengadilan atas pernyataan dalam rapat', isCorrect: true },
      { label: 'B', value: 'B', text: 'Hak untuk tidak membayar pajak', isCorrect: false },
      { label: 'C', value: 'C', text: 'Hak untuk tidak dipecat', isCorrect: false },
      { label: 'D', value: 'D', text: 'Hak untuk bebas melakukan korupsi', isCorrect: false },
      { label: 'E', value: 'E', text: 'Hak untuk mendapatkan gaji tinggi', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Asas hukum di Indonesia yang berbunyi "tidak ada hukuman tanpa aturan terlebih dahulu" disebut...',
    options: [
      { label: 'A', value: 'A', text: 'Asas legalitas', isCorrect: true },
      { label: 'B', value: 'B', text: 'Asas praduga tak bersalah', isCorrect: false },
      { label: 'C', value: 'C', text: 'Asas keadilan', isCorrect: false },
      { label: 'D', value: 'D', text: 'Asas kepastian hukum', isCorrect: false },
      { label: 'E', value: 'E', text: 'Asas kemanfaatan', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Makna "Bhinneka Tunggal Ika" adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Berbeda-beda tetapi tetap satu', isCorrect: true },
      { label: 'B', value: 'B', text: 'Satu untuk semua', isCorrect: false },
      { label: 'C', value: 'C', text: 'Bersatu kita teguh', isCorrect: false },
      { label: 'D', value: 'D', text: 'Persatuan dan kesatuan', isCorrect: false },
      { label: 'E', value: 'E', text: 'Indonesia raya', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Hak Asasi Manusia di Indonesia diatur dalam UUD 1945 Pasal...',
    options: [
      { label: 'A', value: 'A', text: 'Pasal 27-28', isCorrect: false },
      { label: 'B', value: 'B', text: 'Pasal 28A-28J', isCorrect: true },
      { label: 'C', value: 'C', text: 'Pasal 29-30', isCorrect: false },
      { label: 'D', value: 'D', text: 'Pasal 31-32', isCorrect: false },
      { label: 'E', value: 'E', text: 'Pasal 33-34', isCorrect: false },
    ],
  },
  {
    type: 'TWK',
    text: 'Hari lahir Pancasila diperingati setiap tanggal...',
    options: [
      { label: 'A', value: 'A', text: '1 Juni', isCorrect: true },
      { label: 'B', value: 'B', text: '17 Agustus', isCorrect: false },
      { label: 'C', value: 'C', text: '18 Agustus', isCorrect: false },
      { label: 'D', value: 'D', text: '1 Oktober', isCorrect: false },
      { label: 'E', value: 'E', text: '10 November', isCorrect: false },
    ],
  },
];

// TIU Questions with complete answers
const tiuQuestionsData: Omit<Question, 'id'>[] = [
  {
    type: 'TIU',
    text: 'Jika x = 1/16 dan y = 16%, maka hubungan x dan y adalah...',
    options: [
      { label: 'A', value: 'A', text: 'x > y', isCorrect: false },
      { label: 'B', value: 'B', text: 'x < y', isCorrect: false },
      { label: 'C', value: 'C', text: 'x = y', isCorrect: true },
      { label: 'D', value: 'D', text: 'x = 2y', isCorrect: false },
      { label: 'E', value: 'E', text: 'Tidak dapat ditentukan', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Deret angka: 2, 6, 12, 20, 30, ... Angka selanjutnya adalah?',
    options: [
      { label: 'A', value: 'A', text: '40', isCorrect: false },
      { label: 'B', value: 'B', text: '42', isCorrect: true },
      { label: 'C', value: 'C', text: '44', isCorrect: false },
      { label: 'D', value: 'D', text: '38', isCorrect: false },
      { label: 'E', value: 'E', text: '36', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Antonim dari kata KONKRET adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Nyata', isCorrect: false },
      { label: 'B', value: 'B', text: 'Jelas', isCorrect: false },
      { label: 'C', value: 'C', text: 'Abstrak', isCorrect: true },
      { label: 'D', value: 'D', text: 'Pasti', isCorrect: false },
      { label: 'E', value: 'E', text: 'Tegas', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika semua A adalah B, dan semua B adalah C, maka...',
    options: [
      { label: 'A', value: 'A', text: 'Semua C adalah A', isCorrect: false },
      { label: 'B', value: 'B', text: 'Semua A adalah C', isCorrect: true },
      { label: 'C', value: 'C', text: 'Tidak ada A yang C', isCorrect: false },
      { label: 'D', value: 'D', text: 'Sebagian A adalah C', isCorrect: false },
      { label: 'E', value: 'E', text: 'Tidak dapat disimpulkan', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '25% dari 80 adalah...',
    options: [
      { label: 'A', value: 'A', text: '15', isCorrect: false },
      { label: 'B', value: 'B', text: '20', isCorrect: true },
      { label: 'C', value: 'C', text: '25', isCorrect: false },
      { label: 'D', value: 'D', text: '30', isCorrect: false },
      { label: 'E', value: 'E', text: '40', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Sinonim dari kata KOMPREHENSIF adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Sempit', isCorrect: false },
      { label: 'B', value: 'B', text: 'Terbatas', isCorrect: false },
      { label: 'C', value: 'C', text: 'Menyeluruh', isCorrect: true },
      { label: 'D', value: 'D', text: 'Sederhana', isCorrect: false },
      { label: 'E', value: 'E', text: 'Parsial', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika hari ini Senin, maka 100 hari yang akan datang adalah hari...',
    options: [
      { label: 'A', value: 'A', text: 'Senin', isCorrect: false },
      { label: 'B', value: 'B', text: 'Selasa', isCorrect: false },
      { label: 'C', value: 'C', text: 'Rabu', isCorrect: true },
      { label: 'D', value: 'D', text: 'Kamis', isCorrect: false },
      { label: 'E', value: 'E', text: 'Jumat', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Analogi: BUKU : PERPUSTAKAAN = OBAT : ...',
    options: [
      { label: 'A', value: 'A', text: 'Rumah Sakit', isCorrect: false },
      { label: 'B', value: 'B', text: 'Apotek', isCorrect: true },
      { label: 'C', value: 'C', text: 'Dokter', isCorrect: false },
      { label: 'D', value: 'D', text: 'Pasien', isCorrect: false },
      { label: 'E', value: 'E', text: 'Toko', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Nilai rata-rata dari 6, 8, 10, 12 adalah...',
    options: [
      { label: 'A', value: 'A', text: '8', isCorrect: false },
      { label: 'B', value: 'B', text: '9', isCorrect: true },
      { label: 'C', value: 'C', text: '10', isCorrect: false },
      { label: 'D', value: 'D', text: '11', isCorrect: false },
      { label: 'E', value: 'E', text: '12', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika harga barang naik 20% kemudian turun 20%, maka harga akhir dibanding harga awal...',
    options: [
      { label: 'A', value: 'A', text: 'Sama', isCorrect: false },
      { label: 'B', value: 'B', text: 'Lebih tinggi', isCorrect: false },
      { label: 'C', value: 'C', text: 'Lebih rendah 4%', isCorrect: true },
      { label: 'D', value: 'D', text: 'Lebih rendah 10%', isCorrect: false },
      { label: 'E', value: 'E', text: 'Lebih tinggi 4%', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '3, 7, 15, 31, 63, ... pola deret berikutnya adalah?',
    options: [
      { label: 'A', value: 'A', text: '95', isCorrect: false },
      { label: 'B', value: 'B', text: '125', isCorrect: false },
      { label: 'C', value: 'C', text: '127', isCorrect: true },
      { label: 'D', value: 'D', text: '131', isCorrect: false },
      { label: 'E', value: 'E', text: '129', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'RUMAH : KAMAR = BUKU : ...',
    options: [
      { label: 'A', value: 'A', text: 'Kertas', isCorrect: false },
      { label: 'B', value: 'B', text: 'Halaman', isCorrect: true },
      { label: 'C', value: 'C', text: 'Pena', isCorrect: false },
      { label: 'D', value: 'D', text: 'Penulis', isCorrect: false },
      { label: 'E', value: 'E', text: 'Perpustakaan', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika 5 orang dapat menyelesaikan pekerjaan dalam 12 hari, maka 3 orang akan menyelesaikan pekerjaan tersebut dalam...',
    options: [
      { label: 'A', value: 'A', text: '15 hari', isCorrect: false },
      { label: 'B', value: 'B', text: '18 hari', isCorrect: false },
      { label: 'C', value: 'C', text: '20 hari', isCorrect: true },
      { label: 'D', value: 'D', text: '24 hari', isCorrect: false },
      { label: 'E', value: 'E', text: '30 hari', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Antonim kata OPTIMIS adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Yakin', isCorrect: false },
      { label: 'B', value: 'B', text: 'Pesimis', isCorrect: true },
      { label: 'C', value: 'C', text: 'Realistis', isCorrect: false },
      { label: 'D', value: 'D', text: 'Positif', isCorrect: false },
      { label: 'E', value: 'E', text: 'Netral', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '60% dari 150 ditambah 40% dari 200 adalah...',
    options: [
      { label: 'A', value: 'A', text: '150', isCorrect: false },
      { label: 'B', value: 'B', text: '160', isCorrect: false },
      { label: 'C', value: 'C', text: '170', isCorrect: true },
      { label: 'D', value: 'D', text: '180', isCorrect: false },
      { label: 'E', value: 'E', text: '190', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'PAGI : SIANG = MUDA : ...',
    options: [
      { label: 'A', value: 'A', text: 'Tua', isCorrect: true },
      { label: 'B', value: 'B', text: 'Dewasa', isCorrect: false },
      { label: 'C', value: 'C', text: 'Remaja', isCorrect: false },
      { label: 'D', value: 'D', text: 'Anak', isCorrect: false },
      { label: 'E', value: 'E', text: 'Lansia', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika A = 1, B = 2, C = 3, dst. Maka BUDI = ...',
    options: [
      { label: 'A', value: 'A', text: '40', isCorrect: false },
      { label: 'B', value: 'B', text: '41', isCorrect: true },
      { label: 'C', value: 'C', text: '42', isCorrect: false },
      { label: 'D', value: 'D', text: '43', isCorrect: false },
      { label: 'E', value: 'E', text: '44', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Sinonim kata RESTRIKSI adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Kebebasan', isCorrect: false },
      { label: 'B', value: 'B', text: 'Pembatasan', isCorrect: true },
      { label: 'C', value: 'C', text: 'Perluasan', isCorrect: false },
      { label: 'D', value: 'D', text: 'Pengembangan', isCorrect: false },
      { label: 'E', value: 'E', text: 'Kelonggaran', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '2/5 dari 75 adalah...',
    options: [
      { label: 'A', value: 'A', text: '25', isCorrect: false },
      { label: 'B', value: 'B', text: '30', isCorrect: true },
      { label: 'C', value: 'C', text: '35', isCorrect: false },
      { label: 'D', value: 'D', text: '40', isCorrect: false },
      { label: 'E', value: 'E', text: '45', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '10, 12, 15, 19, 24, ... angka berikutnya adalah?',
    options: [
      { label: 'A', value: 'A', text: '28', isCorrect: false },
      { label: 'B', value: 'B', text: '29', isCorrect: false },
      { label: 'C', value: 'C', text: '30', isCorrect: true },
      { label: 'D', value: 'D', text: '31', isCorrect: false },
      { label: 'E', value: 'E', text: '32', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'DINGIN : PANAS = BASAH : ...',
    options: [
      { label: 'A', value: 'A', text: 'Air', isCorrect: false },
      { label: 'B', value: 'B', text: 'Lembab', isCorrect: false },
      { label: 'C', value: 'C', text: 'Kering', isCorrect: true },
      { label: 'D', value: 'D', text: 'Hujan', isCorrect: false },
      { label: 'E', value: 'E', text: 'Awan', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika 3x + 5 = 20, maka x = ...',
    options: [
      { label: 'A', value: 'A', text: '3', isCorrect: false },
      { label: 'B', value: 'B', text: '4', isCorrect: false },
      { label: 'C', value: 'C', text: '5', isCorrect: true },
      { label: 'D', value: 'D', text: '6', isCorrect: false },
      { label: 'E', value: 'E', text: '7', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Antonim kata PROGRESIF adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Maju', isCorrect: false },
      { label: 'B', value: 'B', text: 'Regresif', isCorrect: true },
      { label: 'C', value: 'C', text: 'Aktif', isCorrect: false },
      { label: 'D', value: 'D', text: 'Dinamis', isCorrect: false },
      { label: 'E', value: 'E', text: 'Modern', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Luas persegi dengan sisi 8 cm adalah...',
    options: [
      { label: 'A', value: 'A', text: '32 cm²', isCorrect: false },
      { label: 'B', value: 'B', text: '48 cm²', isCorrect: false },
      { label: 'C', value: 'C', text: '64 cm²', isCorrect: true },
      { label: 'D', value: 'D', text: '72 cm²', isCorrect: false },
      { label: 'E', value: 'E', text: '80 cm²', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'PILOT : PESAWAT = NAHKODA : ...',
    options: [
      { label: 'A', value: 'A', text: 'Laut', isCorrect: false },
      { label: 'B', value: 'B', text: 'Kapal', isCorrect: true },
      { label: 'C', value: 'C', text: 'Pelabuhan', isCorrect: false },
      { label: 'D', value: 'D', text: 'Jangkar', isCorrect: false },
      { label: 'E', value: 'E', text: 'Awak', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '1, 1, 2, 3, 5, 8, 13, ... angka berikutnya adalah?',
    options: [
      { label: 'A', value: 'A', text: '18', isCorrect: false },
      { label: 'B', value: 'B', text: '19', isCorrect: false },
      { label: 'C', value: 'C', text: '20', isCorrect: false },
      { label: 'D', value: 'D', text: '21', isCorrect: true },
      { label: 'E', value: 'E', text: '22', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Sinonim kata EFISIEN adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Boros', isCorrect: false },
      { label: 'B', value: 'B', text: 'Hemat', isCorrect: true },
      { label: 'C', value: 'C', text: 'Mahal', isCorrect: false },
      { label: 'D', value: 'D', text: 'Lambat', isCorrect: false },
      { label: 'E', value: 'E', text: 'Rumit', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Jika 2/3 bagian dari suatu bilangan adalah 40, maka bilangan tersebut adalah...',
    options: [
      { label: 'A', value: 'A', text: '50', isCorrect: false },
      { label: 'B', value: 'B', text: '55', isCorrect: false },
      { label: 'C', value: 'C', text: '60', isCorrect: true },
      { label: 'D', value: 'D', text: '65', isCorrect: false },
      { label: 'E', value: 'E', text: '70', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '100, 95, 85, 70, 50, ... angka berikutnya adalah?',
    options: [
      { label: 'A', value: 'A', text: '20', isCorrect: false },
      { label: 'B', value: 'B', text: '25', isCorrect: true },
      { label: 'C', value: 'C', text: '30', isCorrect: false },
      { label: 'D', value: 'D', text: '35', isCorrect: false },
      { label: 'E', value: 'E', text: '40', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'DOKTER : STETOSKOP = TUKANG KAYU : ...',
    options: [
      { label: 'A', value: 'A', text: 'Kayu', isCorrect: false },
      { label: 'B', value: 'B', text: 'Gergaji', isCorrect: true },
      { label: 'C', value: 'C', text: 'Meja', isCorrect: false },
      { label: 'D', value: 'D', text: 'Paku', isCorrect: false },
      { label: 'E', value: 'E', text: 'Rumah', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Antonim kata TRANSPARAN adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Jelas', isCorrect: false },
      { label: 'B', value: 'B', text: 'Terang', isCorrect: false },
      { label: 'C', value: 'C', text: 'Buram', isCorrect: true },
      { label: 'D', value: 'D', text: 'Terbuka', isCorrect: false },
      { label: 'E', value: 'E', text: 'Nyata', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Keliling persegi panjang dengan panjang 12 cm dan lebar 8 cm adalah...',
    options: [
      { label: 'A', value: 'A', text: '30 cm', isCorrect: false },
      { label: 'B', value: 'B', text: '35 cm', isCorrect: false },
      { label: 'C', value: 'C', text: '40 cm', isCorrect: true },
      { label: 'D', value: 'D', text: '45 cm', isCorrect: false },
      { label: 'E', value: 'E', text: '50 cm', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: 'Sinonim kata INOVASI adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Tradisional', isCorrect: false },
      { label: 'B', value: 'B', text: 'Pembaruan', isCorrect: true },
      { label: 'C', value: 'C', text: 'Konservatif', isCorrect: false },
      { label: 'D', value: 'D', text: 'Stagnasi', isCorrect: false },
      { label: 'E', value: 'E', text: 'Kemunduran', isCorrect: false },
    ],
  },
  {
    type: 'TIU',
    text: '5 + 5 × 5 - 5 ÷ 5 = ...',
    options: [
      { label: 'A', value: 'A', text: '24', isCorrect: false },
      { label: 'B', value: 'B', text: '25', isCorrect: false },
      { label: 'C', value: 'C', text: '29', isCorrect: true },
      { label: 'D', value: 'D', text: '30', isCorrect: false },
      { label: 'E', value: 'E', text: '49', isCorrect: false },
    ],
  },
];

// TKP Questions with complete answers (scores only, no correct/incorrect)
const tkpQuestionsData: Omit<Question, 'id'>[] = [
  {
    type: 'TKP',
    text: 'Atasan Anda meminta mengerjakan tugas mendadak di luar jam kerja. Sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Langsung mengerjakannya dengan senang hati karena merupakan bentuk dedikasi', score: 5 },
      { label: 'B', value: 'B', text: 'Mengerjakannya meski sedikit keberatan', score: 4 },
      { label: 'C', value: 'C', text: 'Mengerjakannya sambil mengeluh', score: 3 },
      { label: 'D', value: 'D', text: 'Meminta kompensasi terlebih dahulu', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak karena di luar jam kerja', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Rekan kerja melakukan kesalahan yang merugikan tim. Anda akan...',
    options: [
      { label: 'A', value: 'A', text: 'Menegur dengan baik dan membantu memperbaiki kesalahan', score: 5 },
      { label: 'B', value: 'B', text: 'Melaporkan kepada atasan untuk ditindaklanjuti', score: 4 },
      { label: 'C', value: 'C', text: 'Membicarakannya dengan rekan lain', score: 3 },
      { label: 'D', value: 'D', text: 'Diam saja karena bukan urusan saya', score: 2 },
      { label: 'E', value: 'E', text: 'Memarahi di depan teman-teman', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda diberi tanggung jawab besar dalam proyek penting. Respon Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Merasa tertantang dan akan berusaha maksimal', score: 5 },
      { label: 'B', value: 'B', text: 'Menerima dan akan mencoba yang terbaik', score: 4 },
      { label: 'C', value: 'C', text: 'Menerima dengan ragu-ragu', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa terbebani', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak karena merasa tidak mampu', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika menghadapi kritik dari atasan, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menerima dengan lapang dada dan menjadikan bahan perbaikan', score: 5 },
      { label: 'B', value: 'B', text: 'Mendengarkan dan mencoba memperbaiki', score: 4 },
      { label: 'C', value: 'C', text: 'Mendengarkan tapi tidak terlalu peduli', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa kesal dalam hati', score: 2 },
      { label: 'E', value: 'E', text: 'Membantah dan membela diri', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda melihat rekan kerja bekerja tidak sesuai prosedur. Tindakan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mengingatkan dengan cara yang baik dan sopan', score: 5 },
      { label: 'B', value: 'B', text: 'Melaporkan kepada atasan', score: 4 },
      { label: 'C', value: 'C', text: 'Memberitahu rekan lain agar ikut mengingatkan', score: 3 },
      { label: 'D', value: 'D', text: 'Tidak peduli karena itu tanggung jawabnya', score: 2 },
      { label: 'E', value: 'E', text: 'Ikut-ikutan tidak mengikuti prosedur', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam situasi tekanan deadline, Anda cenderung...',
    options: [
      { label: 'A', value: 'A', text: 'Tetap tenang dan bekerja lebih fokus', score: 5 },
      { label: 'B', value: 'B', text: 'Berusaha menyelesaikan tepat waktu', score: 4 },
      { label: 'C', value: 'C', text: 'Bekerja sambil sedikit panik', score: 3 },
      { label: 'D', value: 'D', text: 'Stress dan sulit fokus', score: 2 },
      { label: 'E', value: 'E', text: 'Menyerah dan pasrah', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Jika ada konflik antar rekan kerja, sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Berusaha memediasi dan mencari solusi bersama', score: 5 },
      { label: 'B', value: 'B', text: 'Melaporkan kepada atasan', score: 4 },
      { label: 'C', value: 'C', text: 'Mendukung salah satu pihak yang benar', score: 3 },
      { label: 'D', value: 'D', text: 'Tidak ikut campur', score: 2 },
      { label: 'E', value: 'E', text: 'Menambah konflik dengan bergosip', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika diberikan tugas di luar job description, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menerima sebagai kesempatan belajar hal baru', score: 5 },
      { label: 'B', value: 'B', text: 'Menerima dan mencoba mengerjakannya', score: 4 },
      { label: 'C', value: 'C', text: 'Menerima dengan terpaksa', score: 3 },
      { label: 'D', value: 'D', text: 'Menolak dengan sopan', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak tegas karena bukan tanggung jawab', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda menemukan kesalahan dalam laporan yang sudah disetujui atasan. Tindakan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Segera memberitahu atasan dan menawarkan perbaikan', score: 5 },
      { label: 'B', value: 'B', text: 'Memberitahu atasan', score: 4 },
      { label: 'C', value: 'C', text: 'Membiarkan karena sudah disetujui', score: 3 },
      { label: 'D', value: 'D', text: 'Takut memberitahu karena khawatir disalahkan', score: 2 },
      { label: 'E', value: 'E', text: 'Pura-pura tidak tahu', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam bekerja, hal yang paling Anda prioritaskan adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Kualitas hasil kerja dan kepuasan stakeholder', score: 5 },
      { label: 'B', value: 'B', text: 'Menyelesaikan tugas tepat waktu', score: 4 },
      { label: 'C', value: 'C', text: 'Menghindari kesalahan', score: 3 },
      { label: 'D', value: 'D', text: 'Mendapat pujian atasan', score: 2 },
      { label: 'E', value: 'E', text: 'Menyelesaikan pekerjaan agar bisa pulang', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika ada rekan baru yang kesulitan beradaptasi, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Proaktif membantu dan membimbingnya', score: 5 },
      { label: 'B', value: 'B', text: 'Membantu jika diminta', score: 4 },
      { label: 'C', value: 'C', text: 'Membiarkan dia belajar sendiri', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa terganggu dengan kehadirannya', score: 2 },
      { label: 'E', value: 'E', text: 'Menghindarinya', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda diminta menggantikan rekan yang sakit mendadak. Sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Dengan senang hati menggantikan sebagai bentuk solidaritas', score: 5 },
      { label: 'B', value: 'B', text: 'Bersedia menggantikan', score: 4 },
      { label: 'C', value: 'C', text: 'Menggantikan dengan sedikit keberatan', score: 3 },
      { label: 'D', value: 'D', text: 'Menolak karena sudah ada rencana sendiri', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak mentah-mentah', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Atasan memberikan target yang menurut Anda terlalu tinggi. Respon Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menerima sebagai tantangan dan berusaha maksimal', score: 5 },
      { label: 'B', value: 'B', text: 'Mencoba mencapai target sebaik mungkin', score: 4 },
      { label: 'C', value: 'C', text: 'Berusaha tapi tidak yakin bisa tercapai', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa tertekan dan pesimis', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak karena tidak realistis', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika ide Anda ditolak dalam rapat, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menerima dengan lapang dada dan mencari ide lebih baik', score: 5 },
      { label: 'B', value: 'B', text: 'Menerima dan menghormati keputusan tim', score: 4 },
      { label: 'C', value: 'C', text: 'Kecewa tapi tetap profesional', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa tidak dihargai', score: 2 },
      { label: 'E', value: 'E', text: 'Marah dan tidak mau memberikan ide lagi', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda melihat peluang untuk meningkatkan efisiensi kerja tim. Tindakan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Segera menyusun proposal dan mengajukan ke atasan', score: 5 },
      { label: 'B', value: 'B', text: 'Mendiskusikan dengan tim terlebih dahulu', score: 4 },
      { label: 'C', value: 'C', text: 'Menyimpan ide untuk waktu yang tepat', score: 3 },
      { label: 'D', value: 'D', text: 'Tidak melakukan apa-apa karena bukan tanggung jawab', score: 2 },
      { label: 'E', value: 'E', text: 'Tidak peduli', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Rekan kerja sering meminta bantuan mengerjakan tugasnya. Sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Membantu sambil mengajarkan agar bisa mandiri', score: 5 },
      { label: 'B', value: 'B', text: 'Membantu sesekali', score: 4 },
      { label: 'C', value: 'C', text: 'Membantu dengan sedikit kesal', score: 3 },
      { label: 'D', value: 'D', text: 'Mulai menghindari', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak tegas', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam tim, posisi yang paling Anda sukai adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Pemimpin yang mengkoordinasi semua', score: 5 },
      { label: 'B', value: 'B', text: 'Anggota aktif yang berkontribusi banyak', score: 4 },
      { label: 'C', value: 'C', text: 'Anggota yang mengikuti arahan', score: 3 },
      { label: 'D', value: 'D', text: 'Anggota pasif', score: 2 },
      { label: 'E', value: 'E', text: 'Lebih suka bekerja sendiri', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda mendapat tawaran pekerjaan lebih baik saat proyek penting sedang berjalan. Keputusan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menyelesaikan proyek terlebih dahulu baru pindah', score: 5 },
      { label: 'B', value: 'B', text: 'Negosiasi waktu mulai dengan perusahaan baru', score: 4 },
      { label: 'C', value: 'C', text: 'Mencari pengganti sebelum pindah', score: 3 },
      { label: 'D', value: 'D', text: 'Langsung menerima tanpa pikir panjang', score: 2 },
      { label: 'E', value: 'E', text: 'Keluar tanpa pemberitahuan', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika menghadapi masalah sulit dalam pekerjaan, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mencari solusi kreatif dan berdiskusi dengan tim', score: 5 },
      { label: 'B', value: 'B', text: 'Mencoba menyelesaikan sendiri', score: 4 },
      { label: 'C', value: 'C', text: 'Langsung meminta bantuan atasan', score: 3 },
      { label: 'D', value: 'D', text: 'Menunda sampai ada solusi', score: 2 },
      { label: 'E', value: 'E', text: 'Menyerah dan melimpahkan ke orang lain', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda mendapat informasi rahasia perusahaan. Sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menjaga kerahasiaan dengan ketat', score: 5 },
      { label: 'B', value: 'B', text: 'Tidak memberitahu siapapun', score: 4 },
      { label: 'C', value: 'C', text: 'Hanya memberitahu orang terdekat', score: 3 },
      { label: 'D', value: 'D', text: 'Memberitahu beberapa rekan kerja', score: 2 },
      { label: 'E', value: 'E', text: 'Menceritakan ke banyak orang', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika ada perubahan sistem kerja baru, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Antusias mempelajari dan menerapkannya', score: 5 },
      { label: 'B', value: 'B', text: 'Beradaptasi dengan sistem baru', score: 4 },
      { label: 'C', value: 'C', text: 'Perlahan menyesuaikan diri', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa terganggu dengan perubahan', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak perubahan dan tetap cara lama', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Saat presentasi, Anda melakukan kesalahan di depan klien. Tindakan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mengakui kesalahan dan segera memperbaiki', score: 5 },
      { label: 'B', value: 'B', text: 'Minta maaf dan memberikan klarifikasi', score: 4 },
      { label: 'C', value: 'C', text: 'Mencoba menutupi kesalahan', score: 3 },
      { label: 'D', value: 'D', text: 'Menyalahkan faktor eksternal', score: 2 },
      { label: 'E', value: 'E', text: 'Pura-pura tidak terjadi apa-apa', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda diminta lembur tapi ada acara keluarga penting. Keputusan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mencari solusi agar keduanya bisa terpenuhi', score: 5 },
      { label: 'B', value: 'B', text: 'Meminta izin atasan untuk tidak lembur', score: 4 },
      { label: 'C', value: 'C', text: 'Lembur tapi dengan berat hati', score: 3 },
      { label: 'D', value: 'D', text: 'Menolak lembur tanpa penjelasan', score: 2 },
      { label: 'E', value: 'E', text: 'Tidak masuk tanpa pemberitahuan', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Rekan kerja mendapat promosi yang Anda inginkan. Perasaan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mengucapkan selamat dan termotivasi untuk lebih baik', score: 5 },
      { label: 'B', value: 'B', text: 'Biasa saja dan tetap bekerja profesional', score: 4 },
      { label: 'C', value: 'C', text: 'Sedikit kecewa tapi tetap menghormati', score: 3 },
      { label: 'D', value: 'D', text: 'Iri dan menjauh dari rekan tersebut', score: 2 },
      { label: 'E', value: 'E', text: 'Marah dan merasa tidak adil', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam mengambil keputusan penting, Anda lebih suka...',
    options: [
      { label: 'A', value: 'A', text: 'Mengumpulkan data lengkap dan berdiskusi dengan ahli', score: 5 },
      { label: 'B', value: 'B', text: 'Menganalisis sendiri dengan cermat', score: 4 },
      { label: 'C', value: 'C', text: 'Mengikuti saran mayoritas', score: 3 },
      { label: 'D', value: 'D', text: 'Berdasarkan intuisi', score: 2 },
      { label: 'E', value: 'E', text: 'Membiarkan orang lain yang memutuskan', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda menemukan cara kerja lebih efisien tapi berbeda dari SOP. Tindakan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mengajukan revisi SOP dengan bukti efektivitas', score: 5 },
      { label: 'B', value: 'B', text: 'Mendiskusikan dengan atasan', score: 4 },
      { label: 'C', value: 'C', text: 'Tetap mengikuti SOP yang ada', score: 3 },
      { label: 'D', value: 'D', text: 'Diam-diam menggunakan cara baru', score: 2 },
      { label: 'E', value: 'E', text: 'Tidak peduli dengan SOP', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika tim gagal mencapai target, sebagai anggota tim Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Ikut bertanggung jawab dan mencari solusi perbaikan', score: 5 },
      { label: 'B', value: 'B', text: 'Mengevaluasi kesalahan bersama', score: 4 },
      { label: 'C', value: 'C', text: 'Merasa bukan salah saya karena sudah berusaha', score: 3 },
      { label: 'D', value: 'D', text: 'Menyalahkan anggota lain yang kurang berkontribusi', score: 2 },
      { label: 'E', value: 'E', text: 'Tidak peduli karena tanggung jawab bersama', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda diminta mengerjakan tugas yang tidak Anda kuasai. Sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menerima dan aktif belajar serta meminta bimbingan', score: 5 },
      { label: 'B', value: 'B', text: 'Mencoba mengerjakannya sebaik mungkin', score: 4 },
      { label: 'C', value: 'C', text: 'Mengerjakan setengah hati', score: 3 },
      { label: 'D', value: 'D', text: 'Meminta dialihkan ke orang lain', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak karena tidak kompeten', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika ada konflik kepentingan pribadi dan pekerjaan, Anda...', 
    options: [
      { label: 'A', value: 'A', text: 'Mengutamakan kepentingan pekerjaan', score: 5 },
      { label: 'B', value: 'B', text: 'Mencari keseimbangan keduanya', score: 4 },
      { label: 'C', value: 'C', text: 'Melihat mana yang lebih penting saat itu', score: 3 },
      { label: 'D', value: 'D', text: 'Mengutamakan kepentingan pribadi', score: 2 },
      { label: 'E', value: 'E', text: 'Bingung dan tidak bisa memutuskan', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam situasi meeting penting, pendapat Anda berbeda dengan mayoritas. Sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menyampaikan pendapat dengan data yang kuat', score: 5 },
      { label: 'B', value: 'B', text: 'Tetap menyampaikan pendapat dengan sopan', score: 4 },
      { label: 'C', value: 'C', text: 'Mengikuti pendapat mayoritas', score: 3 },
      { label: 'D', value: 'D', text: 'Diam saja', score: 2 },
      { label: 'E', value: 'E', text: 'Memaksakan pendapat sendiri', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika ada kesempatan pelatihan di luar kota saat akhir pekan. Respon Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Sangat antusias ikut untuk pengembangan diri', score: 5 },
      { label: 'B', value: 'B', text: 'Bersedia mengikuti pelatihan', score: 4 },
      { label: 'C', value: 'C', text: 'Ikut tapi dengan sedikit keberatan', score: 3 },
      { label: 'D', value: 'D', text: 'Menolak karena akhir pekan waktu istirahat', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak dan menganggap tidak penting', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda mengetahui rekan kerja melakukan pelanggaran ringan. Tindakan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menegur secara pribadi dan mengingatkan', score: 5 },
      { label: 'B', value: 'B', text: 'Melaporkan sesuai prosedur', score: 4 },
      { label: 'C', value: 'C', text: 'Memberitahu atasan secara informal', score: 3 },
      { label: 'D', value: 'D', text: 'Membiarkan saja', score: 2 },
      { label: 'E', value: 'E', text: 'Tidak peduli karena bukan urusan saya', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Pekerjaan Anda selesai lebih cepat dari waktu yang ditentukan. Anda akan...',
    options: [
      { label: 'A', value: 'A', text: 'Menawarkan bantuan ke rekan yang masih bekerja', score: 5 },
      { label: 'B', value: 'B', text: 'Melakukan pekerjaan tambahan lain', score: 4 },
      { label: 'C', value: 'C', text: 'Istirahat sejenak lalu kembali bekerja', score: 3 },
      { label: 'D', value: 'D', text: 'Santai sampai waktu selesai', score: 2 },
      { label: 'E', value: 'E', text: 'Pulang lebih awal', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam kerja tim, kontribusi Anda paling besar namun penghargaan dibagi rata. Perasaan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Senang karena kesuksesan tim adalah kesuksesan bersama', score: 5 },
      { label: 'B', value: 'B', text: 'Tidak masalah karena memang kerja tim', score: 4 },
      { label: 'C', value: 'C', text: 'Sedikit kecewa tapi dapat dipahami', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa tidak adil', score: 2 },
      { label: 'E', value: 'E', text: 'Marah dan tidak mau kerja tim lagi', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda ditawari proyek dengan kompensasi besar tapi etika dipertanyakan. Keputusan Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menolak tegas karena bertentangan dengan nilai', score: 5 },
      { label: 'B', value: 'B', text: 'Menolak dengan pertimbangan etika', score: 4 },
      { label: 'C', value: 'C', text: 'Ragu-ragu dan meminta waktu berpikir', score: 3 },
      { label: 'D', value: 'D', text: 'Menerima dengan sedikit keraguan', score: 2 },
      { label: 'E', value: 'E', text: 'Langsung menerima karena kompensasi besar', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika teknologi baru diterapkan di tempat kerja, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Proaktif mempelajari dan membantu rekan lain', score: 5 },
      { label: 'B', value: 'B', text: 'Aktif mempelajari teknologi baru', score: 4 },
      { label: 'C', value: 'C', text: 'Belajar seadanya yang diperlukan', score: 3 },
      { label: 'D', value: 'D', text: 'Menunggu ada yang mengajarkan', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak karena nyaman dengan cara lama', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Prioritas utama Anda dalam bekerja adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Memberikan hasil terbaik dan bermanfaat', score: 5 },
      { label: 'B', value: 'B', text: 'Menyelesaikan tugas dengan baik', score: 4 },
      { label: 'C', value: 'C', text: 'Memenuhi target yang ditetapkan', score: 3 },
      { label: 'D', value: 'D', text: 'Mendapat gaji dan benefit', score: 2 },
      { label: 'E', value: 'E', text: 'Tidak mendapat masalah', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Anda menerima pujian atas hasil kerja tim. Respon Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Mengalihkan pujian ke kontribusi seluruh tim', score: 5 },
      { label: 'B', value: 'B', text: 'Berterima kasih dan menyebut peran tim', score: 4 },
      { label: 'C', value: 'C', text: 'Berterima kasih atas pujian', score: 3 },
      { label: 'D', value: 'D', text: 'Menerima pujian dengan bangga', score: 2 },
      { label: 'E', value: 'E', text: 'Merasa memang saya yang paling berjasa', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Dalam menghadapi kegagalan proyek, sikap Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Menganalisis penyebab dan menyusun strategi perbaikan', score: 5 },
      { label: 'B', value: 'B', text: 'Mengevaluasi dan belajar dari kesalahan', score: 4 },
      { label: 'C', value: 'C', text: 'Menerima kegagalan dan melanjutkan pekerjaan lain', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa down dan kehilangan motivasi', score: 2 },
      { label: 'E', value: 'E', text: 'Menyalahkan faktor eksternal', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika mendapat feedback negatif dari klien, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Segera memperbaiki dan meminta maaf dengan tulus', score: 5 },
      { label: 'B', value: 'B', text: 'Mendengarkan dan berkomitmen memperbaiki', score: 4 },
      { label: 'C', value: 'C', text: 'Menjelaskan alasan dan mencoba perbaiki', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa tersinggung tapi tetap profesional', score: 2 },
      { label: 'E', value: 'E', text: 'Membela diri dan menyalahkan klien', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Gaya kepemimpinan yang Anda sukai adalah...',
    options: [
      { label: 'A', value: 'A', text: 'Demokratis dan memberdayakan tim', score: 5 },
      { label: 'B', value: 'B', text: 'Suportif dan memberikan arahan jelas', score: 4 },
      { label: 'C', value: 'C', text: 'Direktif dengan instruksi jelas', score: 3 },
      { label: 'D', value: 'D', text: 'Memberikan kebebasan penuh', score: 2 },
      { label: 'E', value: 'E', text: 'Otoriter dan tegas', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Saat menghadapi banyak tugas mendesak bersamaan, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Membuat prioritas berdasarkan urgensi dan dampak', score: 5 },
      { label: 'B', value: 'B', text: 'Mengerjakan dari yang termudah dulu', score: 4 },
      { label: 'C', value: 'C', text: 'Mengerjakan semua secara bersamaan', score: 3 },
      { label: 'D', value: 'D', text: 'Panik dan bingung mulai dari mana', score: 2 },
      { label: 'E', value: 'E', text: 'Meminta perpanjangan waktu semua tugas', score: 1 },
    ],
  },
  {
    type: 'TKP',
    text: 'Ketika ada perubahan mendadak dalam rencana kerja, Anda...',
    options: [
      { label: 'A', value: 'A', text: 'Cepat beradaptasi dan menyesuaikan strategi', score: 5 },
      { label: 'B', value: 'B', text: 'Menerima perubahan dan menyesuaikan diri', score: 4 },
      { label: 'C', value: 'C', text: 'Butuh waktu untuk menerima perubahan', score: 3 },
      { label: 'D', value: 'D', text: 'Merasa terganggu dengan perubahan', score: 2 },
      { label: 'E', value: 'E', text: 'Menolak perubahan dan tetap dengan rencana awal', score: 1 },
    ],
  },
];

export function getAllQuestions(): Question[] {
  const allQuestions: Question[] = [];
  
  // Add TWK questions (ID 1-30)
  twkQuestionsData.forEach((q, index) => {
    allQuestions.push({
      ...q,
      id: index + 1,
    });
  });
  
  // Add TIU questions (ID 31-65)
  tiuQuestionsData.forEach((q, index) => {
    allQuestions.push({
      ...q,
      id: index + 31,
    });
  });
  
  // Add TKP questions (ID 66-110)
  tkpQuestionsData.forEach((q, index) => {
    allQuestions.push({
      ...q,
      id: index + 66,
    });
  });
  
  return allQuestions;
}
