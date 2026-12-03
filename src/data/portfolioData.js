export const IMAGES = {
  profile: '/images/profile-zidane.jpg',
  logoKemlu: '/images/logo-kemlu.png',
  logoUnsri: '/images/logo-unsri.png',
  logoBapenda: '/images/logo-bapenda.png',
  logoRobbani: '/images/logo-robbani.png',
  logoDigistar: '/images/logo-digistar.png',
  logoBem: '/images/logo-bem.jpg',
  logoFasco: '/images/logo-fasco.png',
  workUnsriAslab: '/images/work-unsri-aslab.jpg',
  workBapendaPkl: '/images/work-bapenda-pkl.jpg',
  orgBemFasilkom: '/images/org-bem-fasilkom.jpg',
  orgFascoHumas: '/images/org-fasco-humas.jpg',
  awardOssanMath: '/images/award-ossan-math.jpg',
  awardIosChemistry: '/images/award-ios-chemistry.jpg',
  awardOssiBiologi: '/images/award-ossi-biologi.jpg',
  awardOssiInggris: '/images/award-ossi-inggris.jpg',
  awardOssiSejarah: '/images/award-ossi-sejarah.jpg',
  awardOssiMatematika: '/images/award-ossi-matematika.jpg',
  certDigistarFrontend: '/images/cert-digistar-frontend.jpg',
  certReactJs: '/images/cert-reactjs-udemy.jpg',
  certPyceh: '/images/cert-pyceh-udemy.png',
  certCyberBootcamp: '/images/cert-cybersecurity-bootcamp.jpg',
  certSkripsiCgan: '/images/cert-skripsi-cgan.png',
  certGoldenEnglish: '/images/cert-golden-english-ept.jpg',
};

export const PROFILE_DATA = {
  brandName: 'Zidane Putra Fadilah',
  email: 'zidaneputraf@gmail.com',
  bio: 'Full-Stack Developer and AI Engineer Informatics Engineering Graduate (4.00/4.00 GPA, Cum Laude) from Sriwijaya University. I build scalable, end-to-end web architectures using React.js, PostgreSQL, and Supabase—backed by national science olympiad gold medals and applied Deep Learning expertise.',
  photo: IMAGES.profile,
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/zidanepf/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/zidanepf/',
    },
  ],
  navItems: [
    { id: 'work', label: 'Work' },
    { id: 'education', label: 'Education' },
    { id: 'awards', label: 'Awards' },
    { id: 'skills', label: 'Skills' },
  ],
};

export const SKILLS_DATA = [
  {
    id: 'frontend',
    title: 'Front-End',
    skillsText: 'Java, JavaScript, React.Js',
    iconType: 'code',
    credential: {
      issuer: 'Telkom Indonesia (Digistar Class) & Udemy',
      year: '2024',
      summary:
        'Pengembangan antarmuka web modern yang modular, responsif, dan aksesibel menggunakan React.js & JavaScript (ES6+), diperkuat melalui mentoring Digistar Class by Telkom Indonesia serta sertifikasi React.js.',
      highlights: [
        'Mentoring Front-End Development di Digistar Class (Telkom Indonesia)',
        'Modular & responsive UI dengan React.js dan JavaScript (ES6+)',
        'Kolaborasi Agile/Scrum sprint tim lintas fungsi',
      ],
      certificates: [
        {
          id: 'digistar-fe',
          label: 'Digistar Class',
          title: 'Digistar Class Mentoring Program — Front End Development',
          issuer: 'Telkom Indonesia • Digistar Club',
          date: 'October 3rd, 2024 (2 Months)',
          credentialId: 'Certificate of Completion • Digistar Class',
          image: IMAGES.certDigistarFrontend,
        },
        {
          id: 'react-udemy',
          label: 'ReactJs Udemy',
          title: 'ReactJs - The Complete ReactJs Course For Beginners',
          issuer: 'Udemy • Sara Academy',
          date: 'Sept. 16, 2024',
          credentialId: 'UC-9fc5f04a-d017-46b8-a04d-c05903a82060',
          image: IMAGES.certReactJs,
        },
      ],
    },
  },
  {
    id: 'backend',
    title: 'Back-End',
    skillsText: 'PostgreSQL, Firebase, App Script',
    iconType: 'database',
    credential: {
      issuer: 'Production Systems & Government Internships',
      year: '2024 - 2025',
      summary:
        'Perancangan basis data relasional dan real-time backend serta otomatisasi alur kerja menggunakan PostgreSQL, Firebase, Supabase, dan Google Apps Script.',
      highlights: [
        'Database schema design & SQL optimization',
        'Authentication & cloud functions (Firebase/Supabase)',
        'Workflow automation via Google Apps Script',
      ],
      certificates: [],
    },
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    skillsText: 'Data Science, Data Visualization',
    iconType: 'analytics',
    credential: {
      issuer: 'Data Analytics & Academic Coursework',
      year: '2024',
      summary:
        'Pengolahan, pembersihan, analisis statistik, serta visualisasi data interaktif untuk mendukung pengambilan keputusan berbasis data.',
      highlights: [
        'Exploratory Data Analysis (EDA)',
        'Interactive dashboards & visual storytelling',
        'Statistical modeling & data cleaning',
      ],
      certificates: [],
    },
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    skillsText: 'Ethical Hacking (PYCEH+), Cyber Security Fundamental',
    iconType: 'security',
    credential: {
      issuer: 'Udemy — SectorNull Institute & CyberProStudy Ltd.',
      year: '2024 - 2026',
      summary:
        'Pemahaman fundamental keamanan siber, pengujian penetrasi etis (Ethical Hacking dengan Python PYCEH+), serta mitigasi kerentanan aplikasi web dan jaringan.',
      highlights: [
        'Ethical Hacking with Python (PYCEH+)',
        'CyberSecurity Fundamentals & vulnerability awareness',
        'Network hardening & secure coding practices',
      ],
      certificates: [
        {
          id: 'pyceh',
          label: 'PYCEH+ Python Hacking',
          title: 'Python Hacking | Real Ethical Hacking with Python | PYCEH+',
          issuer: 'Udemy • SectorNull Institute',
          date: 'Aug. 19, 2026',
          credentialId: 'UC-9d4da749-f029-4802-a8ff-43eac0bb828b',
          image: IMAGES.certPyceh,
        },
        {
          id: 'cyber-bootcamp',
          label: 'CyberSecurity Bootcamp',
          title: "CyberSecurity Bootcamp: The Ultimate Beginner's Course",
          issuer: 'Udemy • CyberProStudy Ltd.',
          date: 'June 3, 2024',
          credentialId: 'UC-899032c0-dc98-4ae7-bc05-d633217f5898',
          image: IMAGES.certCyberBootcamp,
        },
      ],
    },
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    skillsText: 'CGAN, U-Net, Deep Learning, Computer Vision',
    iconType: 'ml',
    credential: {
      issuer: 'Skripsi S1 Teknik Informatika — Universitas Sriwijaya',
      year: '2026',
      summary:
        'Riset skripsi implementasi Conditional Generative Adversarial Network (CGAN) untuk peningkatan kontras citra medis ultrasonografi dinding perut dengan keterbatasan data berlabel, serta arsitektur U-Net dan Computer Vision.',
      highlights: [
        'Skripsi CGAN: Contrast Enhancement Citra Medis Ultrasonografi',
        'Penanganan keterbatasan data berlabel pada Deep Learning medis',
        'Semantic segmentation dengan U-Net & Computer Vision pipeline',
      ],
      certificates: [
        {
          id: 'skripsi-cgan',
          label: 'Skripsi CGAN',
          title:
            'Penggunaan Conditional Generative Adversarial Network (CGAN) untuk Peningkatan Kontras Citra Medis Ultrasonografi Dinding Perut Berbasis Keterbatasan Data Berlabel',
          issuer: 'Jurusan Teknik Informatika • Fakultas Ilmu Komputer Universitas Sriwijaya',
          date: '2026 (NIM: 09021282227111)',
          credentialId: 'Skripsi Sarjana Komputer (S1)',
          image: IMAGES.certSkripsiCgan,
        },
      ],
    },
  },
  {
    id: 'english-skill',
    title: 'English Skill',
    skillsText: 'TOEFL',
    iconType: 'language',
    credential: {
      issuer: 'Golden English Proficiency Test (GE-EPT)',
      year: 'Nov 30, 2026',
      summary:
        'Skor keseluruhan 633 pada Golden English Proficiency Test (Listening 64, Structure & Written Expressions 64, Vocabulary & Reading Comprehension 62).',
      highlights: [
        'Overall Score: 633 (Valid until Nov 30, 2027)',
        'Listening: 64 • Structure: 64 • Reading: 62',
        'Technical documentation & professional communication',
      ],
      certificates: [
        {
          id: 'golden-english',
          label: 'GE-EPT Score 633',
          title: 'Golden English Proficiency Test (GE-EPT) — Score 633',
          issuer: 'Golden English (NPSN: K5667734)',
          date: 'November 30th, 2026',
          credentialId: 'GE.EPT.02B.88669',
          image: IMAGES.certGoldenEnglish,
        },
      ],
    },
  },
];

export const WORK_DATA = [
  {
    id: 'kemlu',
    category: 'Work',
    organization: 'Kementerian Luar Negeri Republik Indonesia',
    role: 'Software Engineer dan IT Support',
    bgColor: '#bce3f7',
    logo: IMAGES.logoKemlu,
    logoVariant: 'clean',
    watermarkType: 'globe',
    period: '2024',
    location: 'Jakarta Pusat',
    description:
      'Mengembangkan sistem perangkat lunak internal serta memberikan dukungan teknis operasional IT untuk menunjang kelancaran layanan dan infrastruktur digital kementerian.',
    responsibilities: [
      'Merancang dan memelihara modul aplikasi web internal yang andal dan ramah pengguna.',
      'Melakukan troubleshooting hardware, jaringan, dan sistem operasional harian.',
      'Berkolaborasi dengan tim teknis untuk dokumentasi sistem dan pemeliharaan berkala.',
    ],
    techStack: ['React.js', 'PostgreSQL', 'IT Infrastructure', 'Technical Support'],
    certificates: [],
  },
  {
    id: 'unsri',
    category: 'Work',
    organization: 'Universitas Sriwijaya',
    role: 'Asisten Laboratorium Pemrograman Lanjut',
    bgColor: '#f4eb9c',
    logo: IMAGES.logoUnsri,
    logoVariant: 'clean',
    watermarkType: 'graduation',
    period: 'Semester Ganjil 2025/2026',
    location: 'Indralaya • Fakultas Ilmu Komputer',
    description:
      'Membimbing mahasiswa Teknik Informatika dalam memahami konsep pemrograman berorientasi objek, struktur data, dan praktik rekayasa perangkat lunak di laboratorium.',
    responsibilities: [
      'Mengajar dan mendampingi sesi praktikum Pemrograman Lanjut secara berkala.',
      'Menyusun modul latihan kode, studi kasus, dan evaluasi tugas praktikum.',
      'Memberikan review kode serta bimbingan debugging kepada mahasiswa.',
    ],
    techStack: ['Java', 'OOP', 'Algoritma & Struktur Data', 'Code Review'],
    certificates: [
      {
        id: 'unsri-aslab',
        label: 'Sertifikat Aslab',
        title: 'Sertifikat Asisten Laboratorium Pemrograman Lanjut',
        issuer: 'Fakultas Ilmu Komputer Universitas Sriwijaya',
        date: '27 Januari 2026',
        credentialId: '0454/UN9.FIK/SB3.AF.AF1/2026',
        image: IMAGES.workUnsriAslab,
      },
    ],
  },
  {
    id: 'bapenda',
    category: 'Work',
    organization: 'Badan Pendapatan Daerah Kota Palembang',
    role: 'Backend Developer dan IT Support',
    bgColor: '#fad0ad',
    logo: IMAGES.logoBapenda,
    logoVariant: 'white-box',
    watermarkType: 'money',
    period: '10 Des 2024 – 22 Jan 2025',
    location: 'Palembang • Predikat AMAT BAIK',
    description:
      'Melaksanakan Praktik Kerja Lapangan sebagai Backend Developer dan IT Support dengan predikat AMAT BAIK dalam pengembangan layanan backend pengelolaan data pendapatan daerah.',
    responsibilities: [
      'Mengembangkan API dan logika backend untuk pengelolaan basis data relasional.',
      'Mengoptimalkan query database agar pemrosesan data laporan berjalan cepat dan akurat.',
      'Memberikan dukungan IT support untuk operasional staf dan integrasi sistem.',
    ],
    techStack: ['PostgreSQL', 'Backend API', 'Database Design', 'IT Support'],
    certificates: [
      {
        id: 'bapenda-pkl',
        label: 'Sertifikat PKL',
        title: 'Sertifikat Praktik Kerja Lapangan — Hasil: AMAT BAIK',
        issuer: 'Badan Pendapatan Daerah Kota Palembang',
        date: '03 Februari 2025',
        credentialId: '420/065/BAPENDA/2025',
        image: IMAGES.workBapendaPkl,
      },
    ],
  },
  {
    id: 'robbani',
    category: 'Work',
    organization: 'SD IT Robbani Ogan Ilir',
    role: 'Guru Les Matematika dan Bahasa Inggris',
    bgColor: '#d5cff5',
    logo: IMAGES.logoRobbani,
    logoVariant: 'round',
    watermarkType: 'math',
    period: '2022 - 2023',
    location: 'Ogan Ilir',
    description:
      'Mengajar bimbingan belajar Matematika dan Bahasa Inggris secara interaktif untuk membangun fondasi logika berhitung dan kemampuan komunikasi siswa sekolah dasar.',
    responsibilities: [
      'Menyusun materi belajar kreatif yang disesuaikan dengan tingkat pemahaman siswa.',
      'Melatih kemampuan pemecahan masalah matematika dasar dan kosakata bahasa Inggris.',
      'Mengevaluasi perkembangan belajar siswa secara rutin bersama orang tua/wali.',
    ],
    techStack: ['Matematika Dasar', 'Bahasa Inggris', 'Mentoring', 'Komunikasi'],
    certificates: [],
  },
  {
    id: 'digistar',
    category: 'Organization',
    organization: 'Digistar Club by Telkom Indonesia',
    role: 'Mentee Digistar Class (Front-End Development)',
    bgColor: '#fbd8d4',
    logo: IMAGES.logoDigistar,
    logoVariant: 'white-box',
    watermarkType: 'code',
    period: 'Aug 2024 – Oct 2024',
    location: 'Remote • 3 mos',
    description:
      'Program pelatihan dan mentoring intensif oleh Telkom Indonesia dengan fokus pengembangan Front-End modern, aksesibilitas UI/UX, serta kolaborasi tim Agile/Scrum.',
    responsibilities: [
      'Mengembangkan antarmuka pengguna modular dan responsif dengan React.js serta JavaScript (ES6+) sesuai standar aksesibilitas UI/UX modern.',
      'Berkolaborasi dalam tim sprint Agile/Scrum lintas fungsi untuk menyelesaikan prototipe full-stack fungsional dalam timeline 8 minggu.',
    ],
    techStack: ['React.js', 'JavaScript (ES6+)', 'UI/UX Accessibility', 'Agile/Scrum'],
    certificates: [
      {
        id: 'digistar-cert',
        label: 'Certificate of Completion',
        title: 'Certificate of Completion — Digistar Class by Telkom Indonesia',
        issuer: 'Telkom Indonesia • Level Up & Digistar Club',
        date: 'October 3rd, 2024',
        credentialId: 'Front End Development Mentoring',
        image: IMAGES.certDigistarFrontend,
      },
    ],
  },
  {
    id: 'bem-unsri',
    category: 'Organization',
    organization: 'BEM KM Fasilkom Unsri',
    role: 'Staff Dinas Riset dan Teknologi (Divisi PTI)',
    bgColor: '#d6e4f7',
    logo: IMAGES.logoBem,
    logoVariant: 'cover',
    watermarkType: 'org',
    period: 'Mar 2023 – Oct 2023',
    location: 'Palembang • Hybrid',
    description:
      'Organisasi eksekutif mahasiswa tertinggi di Fakultas Ilmu Komputer Universitas Sriwijaya, berkontribusi pada Divisi Pengembangan Teknologi Informasi (PTI) di Dinas Riset dan Teknologi.',
    responsibilities: [
      'Berperan aktif sebagai Staff Dinas Riset dan Teknologi Divisi Pengembangan Teknologi Informasi (PTI).',
      'Mendukung inisiatif teknologi, riset mahasiswa, serta kegiatan sponsorship Techporia 2023.',
    ],
    techStack: ['IT Development', 'Programming', 'Research & Tech', 'Sponsorship'],
    certificates: [
      {
        id: 'bem-cert',
        label: 'Sertifikat Pengurus',
        title: 'Sertifikat Penghargaan Staff Dinas Riset dan Teknologi (Divisi PTI)',
        issuer: 'BEM KM Fasilkom Universitas Sriwijaya',
        date: 'Desember 2023',
        credentialId: '0012/DEMISIONER/BEM-KMF-UNSRI/XII/2023',
        image: IMAGES.orgBemFasilkom,
      },
    ],
  },
  {
    id: 'fasco',
    category: 'Organization',
    organization: 'Fasilkom Science Community (FASCO)',
    role: 'Public Relations Staff (Hubungan Masyarakat)',
    bgColor: '#d0ebd9',
    logo: IMAGES.logoFasco,
    logoVariant: 'white-box',
    watermarkType: 'community',
    period: 'Dec 2023 – Apr 2024',
    location: 'Palembang • On-site',
    description:
      'Badan Pengurus Harian di Fasilkom Science Community (FASCO) yang berfokus pada kemitraan eksternal, publikasi kegiatan ilmiah, dan kolaborasi media partner.',
    responsibilities: [
      'Menjalin kolaborasi dengan media partner untuk publikasi dan pemasaran acara organisasi.',
      'Mengelola kemitraan eksternal untuk rangkaian Webinar dan FASCO Academy 2024.',
    ],
    techStack: ['Public Relations', 'Media Partnership', 'Team Leadership', 'Communication'],
    certificates: [
      {
        id: 'fasco-cert',
        label: 'Sertifikat BPH FASCO',
        title: 'Sertifikat Badan Pengurus Harian — Staff Departemen Hubungan Masyarakat',
        issuer: 'Fasilkom Science Community (FASCO)',
        date: '2023/2024',
        credentialId: '262/BO/FASCO-Fasilkom/SE/2024',
        image: IMAGES.orgFascoHumas,
      },
    ],
  },
];

export const EDUCATION_DATA = {
  sectionTitle: 'Education',
  heading: 'Perjalanan Pendidikan',
  subtitle: 'Pendidikan tidak pernah mudah. Mereka membutuhkan sumber daya.',
  items: [
    {
      id: 'sd',
      school: 'SD Negeri 09 Makarti Jaya',
      period: 'Agustus 2010 sampai Juni 2016',
      status: 'Lulus',
      detail: 'Menyelesaikan pendidikan dasar dengan fokus pada pengembangan minat awal di bidang matematika dan sains.',
    },
    {
      id: 'smp',
      school: 'SMP Negeri 01 Makarti Jaya',
      period: 'Agustus 2016 sampai Mei 2019',
      status: 'Lulus',
      detail: 'Aktif dalam kegiatan akademik serta memperkuat dasar logika matematika dan bahasa Inggris.',
    },
    {
      id: 'sma',
      school: 'SMA Negeri Sumatera Selatan',
      period: 'Agustus 2019 sampai Mei 2022',
      status: 'Lulus',
      detail: 'Sekolah berasrama berstandar unggul; mengasah kepemimpinan, kemandirian, dan persiapan kompetisi sains nasional.',
    },
    {
      id: 'unsri',
      school: 'Universitas Sriwijaya (S1 Teknik Informatika)',
      period: 'Agustus 2022 sampai Juni 2026',
      status: 'Lulus',
      detail: 'Lulus dengan predikat Cum Laude (IPK 4.00/4.00). Skripsi: Penerapan Conditional GAN (CGAN) untuk Peningkatan Kontras Citra Medis Ultrasonografi Dinding Perut.',
      thesisCover: IMAGES.certSkripsiCgan,
    },
  ],
};

export const AWARDS_DATA = [
  {
    id: 'math-gold-2023',
    title: 'Mathematics Gold Medal of Olimpiade Sains Siswa Nasional',
    issuer: 'Issued by Yayasan Prestasi Maju Indonesia',
    variant: 'gold',
    bgColor: '#f3ea9b',
    medalNumber: '1',
    badges: ['Tahun 2023', 'Nasional', 'Mahasiswa'],
    category: 'Gold',
    description:
      'Meraih Medali Emas bidang Matematika (Predikat A+) pada Olimpiade Sains Siswa Nasional (OSSAN) 2023 oleh Yayasan Prestasi Maju Indonesia (PRESMANESIA).',
    certificates: [
      {
        id: 'ossan-math',
        label: 'Matematika',
        image: IMAGES.awardOssanMath,
        credentialId: '0329465/016/PRESMANESIA/OSSAN-II/2023',
      },
    ],
  },
  {
    id: 'chem-silver-2023',
    title: 'Chemistry Silver Medal of Indonesian Olympiad of Science',
    issuer: 'Issued by Yayasan Prestasi Maju Indonesia',
    variant: 'silver',
    bgColor: '#757575',
    medalNumber: '2',
    badges: ['Tahun 2023', 'Nasional', 'Mahasiswa'],
    category: 'Silver',
    description:
      'Meraih Medali Perak bidang Kimia (Predikat A) pada Indonesian Olympiad of Science (IOS) 2023 oleh Yayasan Prestasi Maju Indonesia (PRESMANESIA).',
    certificates: [
      {
        id: 'ios-chem',
        label: 'Kimia',
        image: IMAGES.awardIosChemistry,
        credentialId: '0373609/016/PRESMANESIA/IOS-III/2023',
      },
    ],
  },
  {
    id: 'ossi-gold-2023',
    title: 'Biology, Math, History, and English Gold Medal of Olimpiade Sains Seluruh Indonesia',
    issuer: 'Issued by Pusat Kejuaraan Sains Nasional',
    variant: 'gold',
    bgColor: '#f3ea9b',
    medalNumber: '1',
    badges: ['Tahun 2023', 'Nasional', 'Mahasiswa'],
    category: 'Gold',
    description:
      'Meraih empat Medali Emas (Predikat A+) di bidang Biologi, Matematika, Sejarah, dan Bahasa Inggris pada Olimpiade Sains Seluruh Indonesia (OSSI) 2023 oleh Pusat Kejuaraan Sains Nasional.',
    certificates: [
      {
        id: 'ossi-bio',
        label: 'Biologi',
        image: IMAGES.awardOssiBiologi,
        credentialId: '0352678/BHM-PUSKANAS/OSSI-P/II/2023',
      },
      {
        id: 'ossi-math',
        label: 'Matematika',
        image: IMAGES.awardOssiMatematika,
        credentialId: '0352679/BHM-PUSKANAS/OSSI-P/II/2023',
      },
      {
        id: 'ossi-hist',
        label: 'Sejarah',
        image: IMAGES.awardOssiSejarah,
        credentialId: '0352680/BHM-PUSKANAS/OSSI-P/II/2023',
      },
      {
        id: 'ossi-eng',
        label: 'Bahasa Inggris',
        image: IMAGES.awardOssiInggris,
        credentialId: '0352681/BHM-PUSKANAS/OSSI-P/II/2023',
      },
    ],
  },
];
