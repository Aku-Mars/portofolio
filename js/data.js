(function () {
  const B = window.MARS_ASSET_BASE || '.';
  const a = (p) => `${B}/${p}`;
  window.MARS_DATA = {
  profile: {
    name: 'Muhamad Arifin Syam',
    handle: 'Mars',
    role: {
      id: 'Cloud Engineer & Full-Stack Web Developer',
      en: 'Cloud Engineer & Full-Stack Web Developer'
    },
    campus: {
      id: 'S1 Teknik Informatika · Universitas Lampung (Cum Laude)',
      en: 'B.Eng Informatics Engineering · University of Lampung (Cum Laude)'
    },
    headline: {
      id: 'Halo, saya Muhamad Arifin Syam.',
      en: "Hi, I'm Muhamad Arifin Syam."
    },
    subtext: {
      id: 'Lulusan Teknik Informatika Universitas Lampung (Cum Laude) yang berfokus pada infrastruktur cloud, administrasi server Linux, keamanan jaringan, dan pengembangan web modern.',
      en: 'Informatics Engineering graduate from the University of Lampung (Cum Laude), focusing on cloud infrastructure, Linux server administration, network security, and modern web development.'
    },
    location: 'Indonesia (UTC+7)',
    email: 'muhamadarifinsyam@gmail.com',
    avatar: a('img/mars-portrait.webp?v=5'),
    cv: { id: a('CV_id.pdf'), en: a('CV_en.pdf') },
    linkedinCertsUrl: 'https://www.linkedin.com/in/muhamad-arifin-syam/details/certifications/',
    metrics: [
      { value: '3.74', label: { id: 'IPK Cum Laude', en: 'Cum Laude GPA' } },
      { value: { id: 'S1', en: 'Bachelor' }, label: { id: 'Teknik Informatika', en: 'Informatics Eng.' } },
      { value: 'Cloud & Web', label: { id: 'Fokus Utama', en: 'Core Focus' } },
      { value: 'UTC+7', label: { id: 'Berbasis Indonesia', en: 'Based in Indonesia' } }
    ],
    socials: [
      { id: 'linkedin', label: 'LinkedIn', handle: { id: 'Profil Resmi', en: 'Official Profile' }, url: 'https://www.linkedin.com/in/muhamad-arifin-syam' },
      { id: 'github', label: 'GitHub', handle: { id: '@Aku-Mars', en: '@Aku-Mars' }, url: 'https://github.com/Aku-Mars' },
      { id: 'instagram', label: 'Instagram', handle: { id: '@m_arifin_syam', en: '@m_arifin_syam' }, url: 'https://instagram.com/m_arifin_syam' },
      { id: 'email', label: 'Email', handle: { id: 'Kirim Pesan', en: 'Direct Mail' }, url: 'mailto:muhamadarifinsyam@gmail.com' }
    ]
  },

  projects: [
    {
      id: 'flowra',
      num: '01',
      category: 'automation',
      featured: true,
      title: 'Flowra Studio',
      image: a('img/flowra.png'),
      links: [{ label: { id: 'Buka Aplikasi', en: 'Open App' }, url: 'https://flowra.marsy.my.id' }],
      summary: {
        id: 'Orkestrasi render dan unggah YouTube terjadwal dengan FFmpeg, generator latar matematis NumPy, dan auto-reply berbasis konteks.',
        en: 'Scheduled YouTube rendering and publishing platform with FFmpeg, NumPy procedural art, and context-aware auto-reply.'
      },
      problem: {
        id: 'Penjadwalan lintas kanal dan balasan komentar manual sulit menjaga konsistensi serta rawan menabrak batas kuota API.',
        en: 'Cross-channel video scheduling and manual comment moderation risked API quota spikes and inconsistent replies.'
      },
      solution: {
        id: 'Membangun scheduler kuota harian mandiri, generator latar prosedural NumPy, dan sanitasi balasan komentar dengan konteks deskripsi video.',
        en: 'Engineered a quota-aware scheduler, NumPy procedural background engine, and description-grounded comment sanitizer.'
      },
      impact: {
        id: 'Menjalankan publikasi rutin harian otomatis 24/7 lintas kanal dengan penggunaan kuota aman dan balasan komentar yang selalu relevan.',
        en: 'Operates 24/7 scheduled multi-channel publishing within strict API quotas while keeping comment replies accurate and grounded.'
      },
      stack: ['Node.js', 'Express', 'SQLite', 'Python', 'FFmpeg']
    },
    {
      id: 'acaris',
      num: '02',
      category: 'web',
      featured: true,
      title: 'Acaris Platform',
      image: a('img/acaris.png?v=14'),
      links: [
        { label: { id: 'Buka ACARIS', en: 'Open ACARIS' }, url: 'https://acaris.my.id/' },
        { label: { id: 'Lihat GitHub', en: 'View GitHub' }, url: 'https://github.com/Acaris-App' },
        { label: { id: 'Unduh APK', en: 'Download APK' }, url: 'https://marsy.my.id/apk/Acaris_S.apk' }
      ],
      summary: {
        id: 'Sistem terpadu bimbingan dan manajemen dokumen mahasiswa berbasis mikroservis, AI chatbot, dan otomasi n8n.',
        en: 'Integrated academic guidance and document management platform powered by microservices, AI chatbot, and n8n.'
      },
      problem: {
        id: 'Proses bimbingan dan pelacakan revisi dokumen akademik sebelumnya tersebar di chat pribadi tanpa riwayat terstruktur.',
        en: 'Thesis guidance and document revisions were scattered across ad-hoc chats without structured tracking.'
      },
      solution: {
        id: 'Menghubungkan portal mahasiswa, webhook otomasi, dan asisten dokumen dalam satu alur kerja terpusat.',
        en: 'Unified student portal, automated workflow webhooks, and document assistants into a single platform.'
      },
      impact: {
        id: 'Memusatkan seluruh riwayat revisi, jadwal bimbingan, dan notifikasi status skripsi di satu ekosistem web dan Android.',
        en: 'Centralized revision logs, consultation timelines, and automated notifications across a unified web and Android ecosystem.'
      },
      stack: ['Microservices', 'n8n', 'Node.js', 'AI Chatbot', 'Android']
    },
    {
      id: 'nugasin',
      num: '03',
      category: 'web',
      featured: true,
      title: 'NugasIn',
      image: a('img/nugasin.png'),
      links: [{ label: { id: 'Buka Aplikasi', en: 'Open App' }, url: 'https://nugasin.marsy.my.id' }],
      summary: {
        id: 'Platform layanan akademik dengan dashboard Next.js, Express API, pelacakan order privat, dan integrasi bot WhatsApp.',
        en: 'Academic service platform combining a Next.js web dashboard, Express API, private order tracking, and WhatsApp automation.'
      },
      problem: {
        id: 'Pencatatan order manual melalui pesan WhatsApp rentan terlewat dan memakan waktu untuk verifikasi pembayaran.',
        en: 'Manual order intake over WhatsApp risked missed requests and slow payment verification.'
      },
      solution: {
        id: 'Mengintegrasikan worker WhatsApp Baileys dengan panel kontrol jeda per-chat dan verifikasi mutasi otomatis.',
        en: 'Integrated a Baileys WhatsApp worker with per-chat pause controls and automated payment parsing.'
      },
      impact: {
        id: 'Memangkas waktu respons pemesanan dari hitungan jam menjadi detik sekaligus menjaga privasi data pelanggan lewat pelacakan mandiri.',
        en: 'Cut order response times from hours to seconds while protecting client privacy via isolated order-code tracking.'
      },
      stack: ['Next.js', 'Express', 'SQLite', 'Baileys', 'PM2']
    },
    {
      id: 'soc',
      num: '04',
      category: 'cloud',
      featured: true,
      title: 'Sentinel SOC',
      image: a('img/soc.jpg'),
      links: [],
      summary: {
        id: 'Konsol operasi keamanan terpadu untuk telemetri host real-time, deteksi intrusi CrowdSec, sinkronisasi blokir IP Apache/UFW, dan audit log dengan 2FA TOTP.',
        en: 'Unified security operations console for real-time host telemetry, CrowdSec intrusion detection, Apache/UFW IP ban sync, and TOTP 2FA-protected audit logs.'
      },
      problem: {
        id: 'Pemindaian berbahaya, brute-force SSH/auth, dan pemantauan kondisi server sebelumnya tersebar di log terminal terpisah tanpa kontrol terpusat.',
        en: 'Malicious scans, SSH/auth brute-force attempts, and server health checks were previously scattered across raw terminal logs without centralized control.'
      },
      solution: {
        id: 'Merancang panel FastAPI + SSE real-time yang dilindungi Argon2id dan TOTP 2FA, terintegrasi langsung dengan CrowdSec, Fail2ban, dan denylist firewall.',
        en: 'Engineered a FastAPI + real-time SSE console secured with Argon2id and TOTP 2FA, integrated directly with CrowdSec, Fail2ban, and firewall denylists.'
      },
      impact: {
        id: 'Memblokir ratusan IP pemindai berbahaya secara otomatis setiap minggu sambil menjaga visibilitas penuh telemetri server, layanan, dan jejak audit.',
        en: 'Automatically mitigates hundreds of malicious probing IPs weekly while maintaining full visibility over server telemetry, services, and immutable audit trails.'
      },
      stack: ['Python', 'FastAPI', 'SSE', 'CrowdSec', 'Fail2ban', 'Argon2id']
    },
    {
      id: 'jawari',
      num: '05',
      category: 'web',
      featured: false,
      title: 'Jawari Kabupaten Serang',
      image: a('img/Jawari.png'),
      links: [{ label: { id: 'Kunjungi Situs', en: 'Visit Site' }, url: 'https://jawari.serangkab.go.id/' }],
      summary: {
        id: 'Aplikasi web resmi untuk pendataan dan publikasi kesenian tari daerah di Kabupaten Serang, Banten.',
        en: 'Official regional web application for cataloging and publishing traditional dance arts in Serang Regency, Banten.'
      },
      problem: {
        id: 'Data sanggar dan kesenian daerah belum terdokumentasi dalam portal publik yang mudah diakses dan dikelola.',
        en: 'Regional dance groups and cultural records lacked a unified, searchable public portal.'
      },
      solution: {
        id: 'Mengembangkan backend Laravel dan basis data MySQL terstruktur dengan panel pengelolaan data yang aman.',
        en: 'Developed a structured Laravel and MySQL backend with streamlined administrative data management.'
      },
      impact: {
        id: 'Dideploy dan aktif digunakan sebagai portal resmi instansi pemerintah daerah untuk katalogisasi kesenian tari tradisional.',
        en: 'Deployed in production as an official regional government portal documenting and showcasing local cultural heritage.'
      },
      stack: ['PHP', 'Laravel', 'MySQL', 'Bootstrap']
    },
    {
      id: 'planner',
      num: '06',
      category: 'web',
      featured: false,
      title: 'Mars Planner',
      image: a('img/plan.png'),
      links: [{ label: { id: 'Buka Aplikasi', en: 'Open App' }, url: 'https://marsy.my.id/plan/' }],
      summary: {
        id: 'Aplikasi perencana aktivitas harian mandiri dengan sinkronisasi cloud lokal yang ringan dan cepat.',
        en: 'Self-hosted daily activity planner with fast local-first UX and lightweight cloud synchronization.'
      },
      problem: {
        id: 'Butuh pencatat agenda harian yang ringan, bebas iklan, dan datanya sepenuhnya berada di kontrol server pribadi.',
        en: 'Needed a fast, distraction-free daily planner with full ownership of schedule data on a private server.'
      },
      solution: {
        id: 'Merancang antarmuka responsif ringan dengan persistensi API privat di server sendiri.',
        en: 'Built a clean responsive web app backed by private self-hosted API persistence.'
      },
      impact: {
        id: 'Menghadirkan pencatatan jadwal harian instan di bawah 100ms dengan kontrol penuh privasi data tanpa ketergantungan SaaS luar.',
        en: 'Delivers sub-100ms daily task planning with full private data ownership and zero third-party SaaS dependency.'
      },
      stack: ['JavaScript', 'HTML/CSS', 'REST API', 'Apache2']
    },
    {
      id: 'marsstore',
      num: '07',
      category: 'web',
      featured: false,
      title: 'Mars Store',
      image: a('img/shop.png'),
      links: [{ label: { id: 'Buka Situs', en: 'Open Site' }, url: 'https://marsy.my.id/shop' }],
      summary: {
        id: 'Platform toko online lengkap dari perancangan arsitektur aplikasi hingga deployment dan hardening di VPS.',
        en: 'End-to-end online storefront engineered from initial architecture through hardened VPS deployment.'
      },
      problem: {
        id: 'Membutuhkan alur katalog dan transaksi digital yang berjalan stabil pada resource VPS yang efisien.',
        en: 'Required a reliable storefront and digital transaction flow running efficiently on VPS resources.'
      },
      solution: {
        id: 'Mengoptimalkan layer web, reverse proxy, serta integrasi notifikasi transaksi otomatis.',
        en: 'Optimized web delivery, reverse proxy routing, and automated transaction notifications.'
      },
      impact: {
        id: 'Beroperasi stabil dengan jejak memori ringan di VPS serta otomasi notifikasi pesanan yang mengurangi pekerjaan manual.',
        en: 'Runs reliably with a low VPS memory footprint while automating order notifications to eliminate manual overhead.'
      },
      stack: ['Web Stack', 'Linux VPS', 'Apache2', 'SQLite']
    },
    {
      id: 'shortlink',
      num: '08',
      category: 'web',
      featured: false,
      title: 'Mars Shortlink',
      image: a('img/shortlink.jpg?v=15'),
      links: [{ label: { id: 'Buka Aplikasi', en: 'Open App' }, url: 'https://marsy.my.id/shortlink' }],
      summary: {
        id: 'Aplikasi pemendek URL privat lengkap dengan autentikasi, kode kustom, generator QR, dan statistik klik.',
        en: 'Private URL shortener featuring authentication, custom aliases, QR generation, and click analytics.'
      },
      problem: {
        id: 'Pemendek tautan publik pihak ketiga rentan kadaluarsa, membawa pelacak, dan tidak mendukung domain pribadi.',
        en: 'Third-party link shorteners introduce tracking, expiry risks, and lack custom domain control.'
      },
      solution: {
        id: 'Membangun layanan redirect cepat di domain sendiri dengan analitik klik terisolasi.',
        en: 'Implemented fast custom-domain redirects with isolated click metrics and QR support.'
      },
      impact: {
        id: 'Menjaga seluruh tautan brand tetap aktif di domain sendiri tanpa iklan, lengkap dengan QR siap cetak dan metrik klik bersih.',
        en: 'Keeps branded links permanent on a custom domain with zero ads, instant print-ready QR codes, and clean click telemetry.'
      },
      stack: ['Node.js', 'Express', 'SQLite', 'QR Code']
    },
    {
      id: 'renderlite',
      num: '09',
      category: 'automation',
      featured: false,
      title: 'ChatGPT Render Lite',
      image: a('img/render.png'),
      links: [{ label: { id: 'Lihat GitHub', en: 'View GitHub' }, url: 'https://github.com/Aku-Mars/chatgpt-render-lite' }],
      summary: {
        id: 'Ekstensi Chrome ringan untuk menjaga kelancaran thread panjang dengan mengelola node DOM secara dinamis.',
        en: 'Lightweight Chrome extension that keeps long conversations responsive through dynamic DOM management.'
      },
      problem: {
        id: 'Percakapan AI yang sangat panjang membuat tab browser berat dan lambat saat melakukan scroll.',
        en: 'Very long AI threads accumulate thousands of DOM nodes, causing heavy browser lag.'
      },
      solution: {
        id: 'Menyembunyikan dan merender ulang blok pesan di luar viewport secara selektif dengan overhead memori minimal.',
        en: 'Selectively virtualizes off-screen message blocks to slash memory and layout overhead.'
      },
      impact: {
        id: 'Mengurangi beban layout browser secara signifikan pada percakapan panjang dan dirilis terbuka di GitHub untuk komunitas developer.',
        en: 'Significantly cuts browser layout jank on massive conversation threads and is open-sourced on GitHub for developers.'
      },
      stack: ['JavaScript', 'Chrome Extension API', 'DOM']
    },
    {
      id: 'monitoring',
      num: '10',
      category: 'cloud',
      featured: false,
      title: 'Host Monitoring',
      image: a('img/monitoring.png'),
      links: [{ label: { id: 'Buka Dashboard', en: 'Open Dashboard' }, url: 'https://marsy.my.id/monitoring' }],
      summary: {
        id: 'Pemantauan status host dan latensi endpoint layanan secara real-time dengan riwayat waktu respons serta notifikasi alert otomatis.',
        en: 'Real-time host uptime and endpoint latency monitoring with response-time history and automated alert notifications.'
      },
      problem: {
        id: 'Gangguan layanan atau lonjakan latensi pada domain produksi perlu terdeteksi cepat sebelum dikeluhkan pengguna.',
        en: 'Service downtime or latency spikes across production domains needed instant detection before affecting end users.'
      },
      solution: {
        id: 'Membangun daemon probe berkala dengan penyimpanan metrik ringan dan grafik riwayat waktu respons interaktif.',
        en: 'Built a lightweight periodic probe daemon with compact metric storage and interactive response-time history charts.'
      },
      impact: {
        id: 'Menjaga visibilitas uptime dan latensi seluruh layanan produksi setiap detik dalam satu dashboard terpusat.',
        en: 'Maintains second-by-second uptime and latency visibility across all production services in one centralized dashboard.'
      },
      stack: ['Node.js', 'PHP', 'Chart.js', 'Discord Webhook']
    }
  ],

  experience: [
    {
      id: 'intern',
      num: '01',
      period: { id: 'Juni 2025 - Agustus 2025', en: 'June 2025 - August 2025' },
      title: 'Back-End Developer Intern',
      org: 'Diskominfosantik Kabupaten Serang',
      points: {
        id: [
          'Mengembangkan layanan back-end dan RESTful API untuk sistem informasi pemerintahan berbasis PHP dan Laravel.',
          'Merancang skema basis data MySQL yang efisien serta mengoptimalkan performa query untuk data publik.',
          'Mendukung pemeliharaan berkala, integrasi fitur baru, dan deployment aplikasi langsung di server instansi.'
        ],
        en: [
          'Developed backend services and RESTful APIs for public-sector information systems using PHP and Laravel.',
          'Designed optimized MySQL database schemas and tuned queries for reliable public data access.',
          'Supported ongoing maintenance, new module integrations, and live application deployment in production.'
        ]
      }
    },
    {
      id: 'arcade',
      num: '02',
      period: { id: 'Desember 2024 - Januari 2026', en: 'December 2024 - January 2026' },
      title: 'Google Arcade Facilitator Cohort',
      org: 'Google Cloud Arcade Facilitator Program',
      points: {
        id: [
          'Memfasilitasi dan membimbing lebih dari 100 peserta melalui lab praktis Google Cloud Platform (GCP) dan Generative AI.',
          'Membantu pemahaman manajemen resource cloud, container computing, IAM, jaringan, dan keamanan cloud.',
          'Mengelola kolaborasi serta diskusi pemecahan skenario arsitektur infrastruktur cloud di kelompok belajar.'
        ],
        en: [
          'Facilitated and mentored over 100 participants through hands-on Google Cloud Platform (GCP) and Generative AI labs.',
          'Guided learners on cloud resource management, container computing, IAM, networking, and cloud security.',
          'Coordinated study group milestones and collaborative cloud architecture problem-solving.'
        ]
      }
    },
    {
      id: 'elevaite',
      num: '03',
      period: { id: 'Februari 2025 - Juni 2025', en: 'February 2025 - June 2025' },
      title: 'AI Program Participant (Azure Cloud)',
      org: 'elevAIte with Dicoding · Microsoft',
      points: {
        id: [
          'Mendalami arsitektur Generative AI dan layanan Microsoft Azure untuk integrasi aplikasi AI siap produksi.',
          'Membangun solusi AI berbasis cloud mencakup NLP, vector embeddings, serta deployment model.',
          'Menuntaskan kurikulum intensif dan evaluasi teknis industri dengan standar kompetensi AI global.'
        ],
        en: [
          'Specialized in Generative AI architectures and Microsoft Azure services for production-grade AI applications.',
          'Built cloud-native AI solutions covering NLP, vector embeddings, and automated model deployments.',
          'Graduated through an intensive industry-aligned learning path focused on modern AI engineering.'
        ]
      }
    },
    {
      id: 'bangkit',
      num: '04',
      period: { id: 'Agustus 2024 - Januari 2025', en: 'August 2024 - January 2025' },
      title: 'Cloud Computing Cohort & Capstone Lead',
      org: 'Bangkit Academy by Google, Tokopedia, Gojek & Traveloka',
      points: {
        id: [
          'Meraih predikat Graduate with Distinction dan Top 50 Best Team Capstone ("Mindcraft") dari ribuan peserta nasional.',
          'Memimpin proyek capstone sebagai Project Manager sekaligus Back-End & Cloud Architect lintas divisi.',
          'Merancang arsitektur mikroservis di Google Cloud Platform (GCP), RESTful API inti, CI/CD, dan kontainerisasi Docker.'
        ],
        en: [
          'Earned Graduate with Distinction and Top 50 Best Team Capstone ("Mindcraft") among national cohorts.',
          'Led the cross-functional capstone team as Project Manager and Back-End Cloud Architect.',
          'Architected Google Cloud Platform (GCP) microservices, core RESTful APIs, CI/CD pipelines, and Docker deployments.'
        ]
      }
    },
    {
      id: 'independent',
      num: '05',
      period: { id: 'Oktober 2022 - November 2025', en: 'October 2022 - November 2025' },
      title: 'Independent Cloud Engineer',
      org: 'Cloud Infrastructure & Web Delivery',
      points: {
        id: [
          'Merancang dan mengelola deployment multi-cloud (AWS, GCP, Microsoft Azure, Alibaba Cloud) untuk berbagai beban kerja klien.',
          'Mengimplementasikan deployment full-stack pada Linux VPS, migrasi domain, reverse proxy, dan hardening SSL/TLS.',
          'Membangun dan mengoperasikan aplikasi web mandiri seperti Mars Store dan Flowra Studio hingga stabil di produksi.'
        ],
        en: [
          'Designed and operated multi-cloud deployments across AWS, GCP, Microsoft Azure, and Alibaba Cloud.',
          'Delivered end-to-end Linux VPS deployments, domain migrations, reverse proxy routing, and SSL/TLS hardening.',
          'Architected and operated production platforms including Mars Store and Flowra Studio.'
        ]
      }
    }
  ],

  education: [
    {
      num: '01',
      period: '2022 - 2026',
      institution: 'Universitas Lampung',
      degree: {
        id: 'S1 Teknik Informatika · IPK 3.74 (Cum Laude)',
        en: 'Bachelor of Informatics Engineering · GPA 3.74 (Cum Laude)'
      },
      badge: { id: 'Lulusan Cum Laude', en: 'Cum Laude Honors' },
      highlights: {
        id: [
          'Fokus riset dan rekayasa pada Software Engineering, Back-End Architecture, Cloud Infrastructure, dan Keamanan Server.',
          'Lulusan Bangkit Academy (Google, GoTo, Traveloka) dengan predikat Graduate with Distinction & Top 50 Best Team Capstone.',
          'Menyelesaikan program nasional Studi Independen Bersertifikat (MSIB) Angkatan 7 serta 87+ Google Cloud Skill Badges.'
        ],
        en: [
          'Focused on Software Engineering, Back-End Architecture, Cloud Infrastructure, and Linux Server Hardening.',
          'Bangkit Academy (Google, GoTo, Traveloka) Graduate with Distinction and Top 50 Best Team Capstone ("Mindcraft").',
          'Completed MSIB National Certified Independent Study Batch 7 alongside 87+ verified Google Cloud Skill Badges.'
        ]
      }
    },
    {
      num: '02',
      period: '2019 - 2022',
      institution: 'SMAN 1 Kramatwatu',
      degree: {
        id: 'MIPA (Matematika & Ilmu Pengetahuan Alam) · Nilai Akhir 89.21 / 100',
        en: 'Natural Sciences (MIPA) · Final Grade 89.21 / 100'
      },
      badge: { id: 'Nilai Akhir 89.21', en: 'Final Grade 89.21' },
      highlights: {
        id: [
          'Membangun fondasi analitis kuat pada matematika, logika pemrograman, dan pemecahan masalah terstruktur.',
          'Memulai eksplorasi awal pengembangan web serta administrasi server Linux mandiri sebelum masuk perguruan tinggi.'
        ],
        en: [
          'Built a strong analytical foundation in mathematics, computational logic, and structured problem-solving.',
          'Began hands-on web development and self-hosted Linux server administration prior to university.'
        ]
      }
    }
  ],

  certificates: [
    {
      id: 'ccna-ensa',
      num: '01',
      image: a('img/certs/cert-ccna.webp'),
      issuer: 'Cisco Networking Academy',
      date: { id: '08 Juli 2025', en: '08 Jul 2025' },
      credentialId: 'CCNA-ENSA-2025-0708',
      verifyUrl: 'https://www.credly.com/badges/72d7bd3f-3632-4b50-8f0a-6f749554f6cc',
      category: { id: 'Networking & Security', en: 'Networking & Security' },
      title: {
        id: 'CCNA: Enterprise Networking, Security, and Automation',
        en: 'CCNA: Enterprise Networking, Security, and Automation'
      },
      summary: {
        id: 'Kompetensi jaringan enterprise meliputi routing dinamis OSPF, ACL keamanan jaringan, NAT, VPN, WAN, serta otomasi infrastruktur Cisco.',
        en: 'Enterprise networking competency covering OSPF dynamic routing, security ACLs, NAT, VPN, WAN architecture, and Cisco network automation.'
      }
    },
    {
      id: 'gcp-engineer',
      num: '02',
      image: a('img/certs/cert-gcp-engineer.webp'),
      issuer: 'Dicoding Indonesia · Google Cloud Partner',
      date: { id: '16 November 2024', en: '16 Nov 2024' },
      credentialId: 'KEXLYN8VRZG2',
      verifyUrl: 'https://www.dicoding.com/certificates/KEXLYN8VRZG2',
      category: { id: 'Cloud Infrastructure · 42 Jam', en: 'Cloud Infrastructure · 42 Hours' },
      title: {
        id: 'Menjadi Google Cloud Engineer',
        en: 'Becoming a Google Cloud Engineer'
      },
      summary: {
        id: 'Implementasi standar industri Google Cloud: Compute Engine, layanan data & VPC networking, IAM, Cloud Operations Suite, dan proyek akhir cloud.',
        en: 'Industry-standard Google Cloud implementation across Compute Engine, data services, VPC networking, IAM, Cloud Operations Suite, and capstone deployment.'
      }
    },
    {
      id: 'gcp-ml',
      num: '03',
      image: a('img/certs/cert-gcp-ml.webp'),
      issuer: 'Dicoding Indonesia · Google Cloud Partner',
      date: { id: '04 Desember 2024', en: '04 Dec 2024' },
      credentialId: 'GRX54RGGVP0M',
      verifyUrl: 'https://www.dicoding.com/certificates/GRX54RGGVP0M',
      category: { id: 'Cloud AI & MLOps · 40 Jam', en: 'Cloud AI & MLOps · 40 Hours' },
      title: {
        id: 'Penerapan Machine Learning dengan Google Cloud',
        en: 'Applied Machine Learning on Google Cloud'
      },
      summary: {
        id: 'Pengelolaan model TensorFlow produksi, deployment layanan ML pada Compute Engine dan App Engine, Firestore, serta workflow MLOps Vertex AI.',
        en: 'Production TensorFlow model lifecycle, ML deployment on Compute Engine and App Engine, Firestore storage, and Vertex AI MLOps workflows.'
      }
    },
    {
      id: 'pcap-python',
      num: '04',
      image: a('img/certs/cert-pcap-python.webp'),
      issuer: 'Cisco Networking Academy · OpenEDG Python Institute',
      date: { id: '19 September 2023', en: '19 Sep 2023' },
      credentialId: 'PCAP-PYTHON-20230919',
      verifyUrl: 'https://www.linkedin.com/in/muhamad-arifin-syam/details/certifications/',
      category: { id: 'Python Engineering', en: 'Python Engineering' },
      title: {
        id: 'PCAP: Programming Essentials in Python',
        en: 'PCAP: Programming Essentials in Python'
      },
      summary: {
        id: 'Penguasaan arsitektur pemrograman Python 3: algoritma, struktur data, pemrograman berorientasi objek (OOP), modul, generator, dan manajemen berkas.',
        en: 'Comprehensive Python 3 software engineering covering algorithms, data structures, OOP architecture, modules, generators, and file processing.'
      }
    }
  ],

  cliCertificates: [
    {
      num: '01',
      code: 'CISCO',
      title: {
        id: 'CCNA: Enterprise Networking, Security, and Automation',
        en: 'CCNA: Enterprise Networking, Security, and Automation'
      },
      date: { id: '08 Juli 2025', en: '08 Jul 2025' }
    },
    {
      num: '02',
      code: 'BACKEND',
      title: {
        id: 'Belajar Back-End Pemula dengan JavaScript (Dicoding)',
        en: 'Back-End Development Fundamentals with JavaScript (Dicoding)'
      },
      date: { id: '2025', en: '2025' }
    },
    {
      num: '03',
      code: 'GEN-AI',
      title: {
        id: 'Belajar Penggunaan Generative AI (Dicoding)',
        en: 'Applied Generative AI Fundamentals (Dicoding)'
      },
      date: { id: '2025', en: '2025' }
    },
    {
      num: '04',
      code: 'AI-PROD',
      title: {
        id: 'AI Praktis untuk Produktivitas (Dicoding)',
        en: 'Practical AI for Productivity (Dicoding)'
      },
      date: { id: '2025', en: '2025' }
    },
    {
      num: '05',
      code: 'GCP-ML',
      title: {
        id: 'Penerapan Machine Learning dengan Google Cloud',
        en: 'Applied Machine Learning on Google Cloud'
      },
      date: { id: '04 Desember 2024', en: '04 Dec 2024' }
    },
    {
      num: '06',
      code: 'GCP',
      title: {
        id: 'Menjadi Google Cloud Engineer',
        en: 'Becoming a Google Cloud Engineer'
      },
      date: { id: '16 November 2024', en: '16 Nov 2024' }
    },
    {
      num: '07',
      code: 'CISCO',
      title: {
        id: 'CCNAv7: Introduction to Networks',
        en: 'CCNAv7: Introduction to Networks'
      },
      date: { id: '2024', en: '2024' }
    },
    {
      num: '08',
      code: 'PYTHON',
      title: {
        id: 'PCAP: Programming Essentials in Python',
        en: 'PCAP: Programming Essentials in Python'
      },
      date: { id: '19 September 2023', en: '19 Sep 2023' }
    },
    {
      num: '09',
      code: 'AWS',
      title: {
        id: 'Cloud Practitioner Essentials (AWS Cloud)',
        en: 'Cloud Practitioner Essentials (AWS Cloud)'
      },
      date: { id: '2023', en: '2023' }
    }
  ],

  stack: [
    {
      num: '01',
      icon: 'cloud',
      group: { id: 'Cloud & Infrastruktur', en: 'Cloud & Infrastructure' },
      desc: {
        id: 'Orkestrasi server produksi, reverse proxy, kontainer, dan multi-cloud deployment.',
        en: 'Production server orchestration, reverse proxy routing, containers, and multi-cloud delivery.'
      },
      items: [
        { name: 'Google Cloud', icon: 'gcp' },
        { name: 'AWS', icon: 'aws' },
        { name: 'Azure', icon: 'azure' },
        { name: 'Linux VPS', icon: 'linux' },
        { name: 'Docker', icon: 'docker' },
        { name: 'Apache2', icon: 'apache' },
        { name: 'Cloudflare', icon: 'cloudflare' },
        { name: 'Terraform', icon: 'terraform' }
      ]
    },
    {
      num: '02',
      icon: 'shield',
      group: { id: 'Keamanan & Hardening', en: 'Security & Hardening' },
      desc: {
        id: 'Pertahanan berlapis terhadap pemindaian, autentikasi 2FA, enkripsi, dan audit sistem.',
        en: 'Layered defense against probes, 2FA authentication, TLS enforcement, and immutable auditing.'
      },
      items: [
        { name: 'CrowdSec', icon: 'crowdsec' },
        { name: 'Fail2ban', icon: 'fail2ban' },
        { name: 'UFW Firewall', icon: 'firewall' },
        { name: 'TLS / SSL', icon: 'lock' },
        { name: 'Argon2id & 2FA', icon: 'key' },
        { name: 'SSH Hardening', icon: 'ssh' },
        { name: 'CSP & Headers', icon: 'headers' },
        { name: 'Audit Logging', icon: 'audit' }
      ]
    },
    {
      num: '03',
      icon: 'server',
      group: { id: 'Backend & Basis Data', en: 'Backend & Databases' },
      desc: {
        id: 'Perancangan REST API, worker asinkron, dan persistensi data relasional yang stabil.',
        en: 'REST API design, asynchronous workers, and reliable relational data persistence.'
      },
      items: [
        { name: 'Node.js', icon: 'node' },
        { name: 'Express', icon: 'express' },
        { name: 'Python', icon: 'python' },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'PHP', icon: 'php' },
        { name: 'Laravel', icon: 'laravel' },
        { name: 'PostgreSQL', icon: 'database' },
        { name: 'SQLite & MySQL', icon: 'sqlite' }
      ]
    },
    {
      num: '04',
      icon: 'code',
      group: { id: 'Frontend & Otomasi', en: 'Frontend & Automation' },
      desc: {
        id: 'Antarmuka web responsif modern, pengujian browser otomatis, serta pipeline media.',
        en: 'Responsive modern web interfaces, automated browser verification, and media pipelines.'
      },
      items: [
        { name: 'JavaScript', icon: 'js' },
        { name: 'TypeScript', icon: 'ts' },
        { name: 'React', icon: 'react' },
        { name: 'Next.js', icon: 'nextjs' },
        { name: 'HTML & CSS', icon: 'html' },
        { name: 'Playwright', icon: 'playwright' },
        { name: 'FFmpeg', icon: 'ffmpeg' },
        { name: 'Git & GitHub', icon: 'git' }
      ]
    }
  ]
};
})();
