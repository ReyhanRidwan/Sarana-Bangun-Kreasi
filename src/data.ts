/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, Article, Testimonial, FAQItem } from './types';
import { IMAGES } from './constants/images';

export const SERVICES_DATA: Service[] = [
  {
    id: 'bangun-baru',
    title: 'Pembangunan Rumah Baru',
    description: 'Layanan konstruksi rumah huni premium dari nol. Kami mempersiapkan segalanya mulai dari pembersihan lahan, pemasangan pondasi beton bertulang yang kokoh, hingga finishing interior cat dan lantai dengan standar presisi tinggi.',
    imageUrl: IMAGES.services.newBuild,
    iconName: 'Home',
    features: [
      'Pondasi beton cakar ayam tahan gempa',
      'Pemasangan dinding bata merah/bata ringan presisi',
      'Rangka atap baja ringan bersertifikat SNI',
      'Finishing cat dinding premium weatherproof',
      'Instalasi listrik tersembunyi (in-wall) standar PLN'
    ]
  },
  {
    id: 'renovasi',
    title: 'Renovasi Rumah Total & Parsial',
    description: 'Transformasikan hunian lama Anda menjadi lebih fungsional, estetis, dan bernilai tinggi. Kami menyediakan solusi renovasi sebagian (fase dapur, kamar, fasad) hingga perombakan total (penambahan lantai/tingkat).',
    imageUrl: IMAGES.services.renovation,
    iconName: 'Wrench',
    features: [
      'Peningkatan struktur pondasi untuk rumah tingkat',
      'Pekerjaan fasad minimalis modern kekinian',
      'Pembuatan dapur kering & basah custom kustom',
      'Perbaikan bocoran atap dan peremajaan plafon',
      'Penggantian keramik lama dengan granit/marmer'
    ]
  },
  {
    id: 'arsitektur',
    title: 'Desain Arsitektur & Sipil',
    description: 'Rancang masa depan hunian Anda bersama tim arsitek ahli kami. Desain dibuat berorientasi pada sirkulasi udara yang fungsional, pencahayaan alami yang optimal, estetika gaya hidup modern, serta rancangan struktur sipil yang aman.',
    imageUrl: IMAGES.services.architecture,
    iconName: 'PenTool',
    features: [
      'Visualisasi 3D eksterior & fasad mewah',
      'Rencana Denah tata letak ruang (Floor Plan) efisien',
      'Gambar Kerja Konstruksi Lengkap (DED)',
      'Perhitungan Rencana Anggaran Biaya (RAB) akurat',
      'Konsultasi pengurusan dokumen PBG / IMB'
    ]
  },
  {
    id: 'interior',
    title: 'Desain Interior & Custom Furniture',
    description: 'Optimalkan ruang dalam rumah guna menghadirkan kenyamanan maksimal demi kenyamanan keluarga. Pembuatan kabinet dapur (kitchen set), lemari pakaian (wardrobe), partisi estetis, hingga pemilihan furnitur yang matching.',
    imageUrl: IMAGES.services.interior,
    iconName: 'Compass',
    features: [
      'Pembuatan kustom Kitchen Set mewah minimalis',
      'Pemasangan Drop Ceiling dengan pencahayaan warm ambient',
      'Desain partisi ruangan pembatas estetis',
      'Wall panel dekorasi motif kayu/marmer mewah',
      'Optimalisasi tata cahaya ruang keluarga & kamar tidur'
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proyek-1',
    title: 'Residensi Klasik Modern Pondok Bahar',
    subTitle: 'Pembangunan Rumah Baru Mewah 2 Lantai',
    challenge: 'Klien menginginkan rumah mewah dengan fasad klasik modern yang megah, namun memiliki tantangan kontur tanah rawa khas Tangerang yang basah dan berisiko mengalami penurunan konstruksi.',
    solution: 'Kami melakukan penguatan tanah dengan sistem tiang pancang mini pile sedalam 12 meter dan plat beton bertulang ekstra kuat. Fasad dibuat menggunakan profil moulding presisi tinggi dengan material waterproofing super premium demi menjamin rumah terbebas dari retak rambut maupun rembesan hujan.',
    beforeUrl: IMAGES.project1.before,
    afterUrl: IMAGES.project1.after,
    gallery: IMAGES.project1.gallery
  },
  {
    id: 'proyek-2',
    title: 'Renovasi Total Townhouse Karang Tengah',
    subTitle: 'Transformasi Rumah Tua 1 Lantai Menjadi Hunian Minimalis Industrial 2 Lantai',
    challenge: 'Struktur bangunan lama yang rapuh harus ditingkatkan menjadi 2 lantai dengan keterbatasan lebar lahan sempit hanya 6 meter di perumahan padat penduduk.',
    solution: 'Kami menerapkan metode suntik pondasi cakar ayam tanpa merobohkan dinding batas tetangga. Desain interior dirancang dengan konsep open-space minimalis industrial, dilengkapi mezzanine berstruktur baja kokoh dan void udara besar di bagian tengah untuk pencahayaan optimal.',
    beforeUrl: IMAGES.project2.before,
    afterUrl: IMAGES.project2.after,
    gallery: IMAGES.project2.gallery
  },
  {
    id: 'proyek-3',
    title: 'Hunian Tropis Kontemporer Ciledug',
    subTitle: 'Pembangunan Rumah Berkonsep Eco-Living Tropis',
    challenge: 'Suhu lingkungan Tangerang yang cenderung panas menuntut rancangan bangunan yang tetap sejuk di siang hari tanpa ketergantungan berlebihan pada pendingin udara AC.',
    solution: 'Kami membuat sirkulasi silang (cross-ventilation) melalui penambahan taman dalam rumah (semi-outdoor backyard) yang estetis. Plafon ruang keluarga dibuat tinggi (up to 4.5 meter) menggunakan kisi-kisi kayu tropis berkualitas anti-rayap, dipadukan pemanfaatan ventilasi sirkulatif di fasad depan.',
    beforeUrl: IMAGES.project3.before,
    afterUrl: IMAGES.project3.after,
    gallery: IMAGES.project3.gallery
  }
];

export const ARTICLES_DATA: Article[] = [
  {
    id: 'artikel-1',
    title: 'Panduan Menghitung RAB Kasar untuk Bangun Rumah Impian',
    excerpt: 'Ketahui rumus mudah mengalokasikan anggaran pembangunan dari awal agar tidak over-budget di tengah jalan.',
    content: 'Membangun rumah dari nol seringkali dinilai menakutkan karena momok biaya yang membengkak di tengah proses konstruksi. Untuk menghindari risiko tersebut, penting bagi pemilik rumah untuk menyusun Rencana Anggaran Biaya (RAB) kasar berkualitas sejak awal. \n\nCara termudah bagi pemula adalah menghitung berdasarkan sistem meter persegi. Di wilayah Tangerang, tarif standar berada di kisaran Rp 3.500.000 hingga Rp 5.000.000 per meter persegi tergantung spesifikasi material. Kalikan angka tersebut dengan total dimensi luas lantai bangunan impian Anda. Jangan lupa menyisihkan kas cadangan sekitar 10% untuk biaya tak terduga.',
    imageUrl: IMAGES.heroSlides[1],
    date: '15 Mei 2026',
    readTime: '5 Menit Baca'
  },
  {
    id: 'artikel-2',
    title: 'Tips Memilih Semen dan Bata Berkualitas untuk Dinding Kokoh',
    excerpt: 'Perbedaan daya tahan bata merah vs bata ringan serta semen berkualitas agar terhindar dari retak dinding.',
    content: 'Dinding merupakan pelindung utama struktur dalam rumah. Pemilihan material dinding yang tidak sesuai berisiko tinggi memunculkan rembesan air dan keretakan struktural yang membahayakan. \n\nBata merah dikenal sangat tangguh, tahan lama, dan memiliki bobot termal yang baik sehingga ruangan adem. Namun pemasangannya relatif memakan waktu. Sebaliknya, bata ringan (hebel) menawarkan pengerjaan super cepat karena ukurannya yang presisi, namun membutuhkan mortar perekat semen instan khusus agar merekat kuat tanpa retak di kemudian hari. Pastikan selalu menggunakan semen berstandar SNI berkualitas tinggi.',
    imageUrl: IMAGES.servicesHighlight,
    date: '28 Mei 2026',
    readTime: '4 Menit Baca'
  },
  {
    id: 'artikel-3',
    title: 'Pentingnya Perencanaan Struktur Sipil Sebelum Membangun Rumah',
    excerpt: 'Jangan abaikan perhitungan pembesian balok beton demi keamanan struktural keluarga Anda tercinta.',
    content: 'Banyak pemilik rumah lalai berinvestasi dalam Gambar Kerja Teknis (DED) sipil, hanya mengandalkan insting tukang bangunan. Ini adalah keputusan fatal. Struktur sipil seperti pondasi cakar ayam, sloof beton, kolom praktis, dan ring balk berfungsi mentransfer beban keseluruhan bangunan ke tanah secara merata.\n\nTukang konvensional seringkali mengurangi besaran diameter besi beton atau menghemat adukan semen semen demi mengejar harga murah. Di Sarana Bangun Kreasi, tim teknis sipil kami memformulasikan dimensi pondasi secara komputerisasi sesuai klasifikasi beban untuk menjamin bangunan tetap prima dan kokoh sepanjang generasi.',
    imageUrl: IMAGES.heroSlides[0],
    date: '02 Juni 2026',
    readTime: '6 Menit Baca'
  },
  {
    id: 'artikel-4',
    title: 'Panduan Renovasi Rumah Hemat Biaya Tanpa Mengorbankan Kekuatan',
    excerpt: 'Langkah strategis memangkas biaya renovasi rumah dengan metode modular dan substitusi material cerdas.',
    content: 'Ingin merombak interior rumah dengan dana terbatas? Strateginya terletak pada skala prioritas dan tata letak yang matang. Salah satu metode terbaik adalah renovasi bertahap atau modular.\n\nJangan memindahkan pipa basah kamar mandi utama jika tidak terpaksa, karena membongkar jalur sanitasi memakan biaya besar. Sebagai gantinya, Anda bisa mensubstitusikan lantai kayu parket asli dengan vinyl tile dengan serat kayu alami yang fungsional, tahan rayap, dan jauh lebih hemat. Selalu konsultasikan rancangan renovasi Anda dengan kontraktor tepercaya seperti tim ahli Sarana Bangun Kreasi.',
    imageUrl: IMAGES.services.renovation,
    date: '06 Juni 2026',
    readTime: '5 Menit Baca'
  },
  {
    id: 'artikel-5',
    title: 'Tren Desain Rumah Minimalis Modern Tropis di Tahun 2026',
    excerpt: 'Konsep penggabungan elemen alam kayu dan beton ekspos yang menciptakan kenyamanan sejuk dan asri.',
    content: 'Tahun 2026 mencatat lonjakan minat tinggi pelanggan terhadap konsep hunian modern tropis. Konsep ini menggabungkan dinding bata minimalis berlapis kaca besar dengan material bernuansa alami, seperti asen eksterior kayu bangkirai atau tegel teraso.\n\nFokus utama dari gaya arsitektur ini adalah membiarkan ruangan dalam berdialog erat dengan ekosistem luar. Pengoptimalan sirkulasi void terbuka menyuburkan tanaman hias indoor sekaligus mengirit pemakaian listrik pencahayaan atau AC secara dramatis. Jadikan hunian fungsional berkelas berkat kolaborasi Sarana Bangun Kreasi.',
    imageUrl: IMAGES.services.architecture,
    date: '07 Juni 2026',
    readTime: '7 Menit Baca'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Bapak Hendro Prasetyo',
    role: 'Pengusaha',
    location: 'Pondok Bahar, Tangerang',
    text: 'Sarana Bangun Kreasi membangun rumah impian 2 lantai kami dengan sangat profesional. Dari proses pembuatan pondasi cakar ayam hingga pengecatan finishing kami pantau pengerjaannya sangat presisi. Rencana anggaran biaya yang dibuat transparan dari awal tanpa ada biaya siluman!',
    rating: 5
  },
  {
    id: 'testi-2',
    name: 'Ibu Listya Wardhani',
    role: 'Karyawan Swasta',
    location: 'Karang Tengah, Tangerang',
    text: 'Sangat puas dengan renovasi total fasad dan kitchen set rumah kami. Tim arsitektur dan sipil dari Sarana Bangun Kreasi sangat sabar mendengarkan keinginan kami, memberikan solusi layout open-space yang sangat lega dan sejuk tanpa tergantung banyak pendingin udara.',
    rating: 5
  },
  {
    id: 'testi-3',
    name: 'Bapak Ahmad Faisal',
    role: 'Dokter Spesialis',
    location: 'Ciledug, Tangerang',
    text: 'Proyek ruko kami selesai tepat waktu sesuai deadline yang disepakati. Terima kasih Pak Ir. Hendra dan tim teknik atas saran struktur beton bertulang yang kokoh dan presisi. Pilihan kontraktor jasa konstruksi terbaik untuk daerah Tangerang Jabodetabek.',
    rating: 5
  }
];

export const FAQS_DATA: FAQItem[] = [
  // layanan
  {
    id: 'faq-1',
    question: 'Layanan konstruksi apa saja yang ditawarkan oleh Sarana Bangun Kreasi?',
    answer: 'Kami melayani pembangunan rumah tinggal baru dari nol, renovasi rumah tinggal total maupun parsial (tingkat, interior, fasad, kitchen set, dll), desain perencanaan arsitektur lengkap dengan visualisasi 3D, serta perhitungan struktur sipil berstandar SNI.',
    category: 'layanan'
  },
  {
    id: 'faq-2',
    question: 'Apakah Sarana Bangun Kreasi melayani wilayah di luar Kota Tangerang?',
    answer: 'Ya, selain berfokus di Tangerang (Pondok Bahar, Karang Tengah, Ciledug, dll), kami juga melayani proyek konstruksi di wilayah Jabodetabek (Jakarta, Bogor, Depok, dan Bekasi). Silakan hubungi kami untuk mendiskusikan lokasi spesifik proyek Anda.',
    category: 'layanan'
  },
  
  // biaya
  {
    id: 'faq-3',
    question: 'Bagaimana cara perhitungan biaya jasa kontraktor di Sarana Bangun Kreasi?',
    answer: 'Biaya konstruksi umumnya dihitung per meter persegi (m2) luas bangunan, disesuaikan dengan tingkat kualitas material (Standar, Medium, Premium) serta tingkat kerumitan struktur (1 lantai atau lebih). Kami menjamin transparansi Rencana Anggaran Biaya (RAB) tertulis dari awal kontrak.',
    category: 'biaya'
  },
  {
    id: 'faq-4',
    question: 'Apakah ada potensi pembengkakan biaya di tengah proses konstruksi?',
    answer: 'Sama sekali tidak. Sepanjang item spesifikasi pekerjaan tidak mengalami perubahan dari kesepakatan awal RAB tertulis, total biaya akan tetap persis mengikat. Kami adalah kontraktor jujur tepercaya dengan reputasi kepatuhan anggaran.',
    category: 'biaya'
  },

  // waktu
  {
    id: 'faq-5',
    question: 'Berapa lama jangka durasi waktu pembangunan rumah baru pada umumnya?',
    answer: 'Pembangunan rumah tinggal baru 1 lantai rata-rata memakan waktu 4 hingga 6 bulan. Sementara rumah tingkat 2 lantai memakan waktu berkisar antara 6 hingga 8 bulan, dipengaruhi erat oleh luasan bangunan, cuaca iklim, dan tingkat detail finishing interior yang diinginkan.',
    category: 'waktu'
  },
  {
    id: 'faq-6',
    question: 'Bagaimana jadinya jika terjadi keterlambatan dalam penyelesaian proyek?',
    answer: 'Dalam Surat Perjanjian Kerja (SPK) legal kami, dicantumkan pasal spesifik klausul batas tanggal penyelesaian serta jaminan penalti keterlambatan demi melindungi hak Anda selaku klien. Kami berkomitmen penuh menyelesaikan setiap proyek tepat waktu.',
    category: 'waktu'
  }
];
