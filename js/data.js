window.PORTFOLIO_DATA = {
  profile: {
    name: 'Muhamad Arifin Syam',
    role: {
      id: 'Cloud Engineer & Full-Stack Web Developer',
      en: 'Cloud Engineer & Full-Stack Web Developer'
    },
    campus: {
      id: 'Teknik Informatika, Universitas Lampung',
      en: 'Informatics Engineering, University of Lampung'
    },
    headline: {
      id: 'Merancang infrastruktur cloud yang aman, arsitektur web bersih, dan sistem otomasi produksi.',
      en: 'Designing resilient cloud infrastructure, clean web architecture, and production automation systems.'
    },
    bio: {
      id: 'Mahasiswa Teknik Informatika dengan fokus utama pada Cloud Engineering, keamanan server Linux VPS, dan pengembangan aplikasi web end-to-end.',
      en: 'Informatics Engineering student focused on Cloud Engineering, Linux VPS security hardening, and end-to-end full-stack web development.'
    },
    location: 'Indonesia (UTC+7)',
    email: 'muhamadarifinsyam@gmail.com',
    avatar: '/portofolio/img/Mars.jpg',
    cv: { id: '/portofolio/CV_id.pdf', en: '/portofolio/CV_en.pdf' },
    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhamad-arifin-syam' },
      { label: 'GitHub', url: 'https://github.com/Aku-Mars' },
      { label: 'Instagram', url: 'https://instagram.com/m_arifin_syam' },
      { label: 'Email', url: 'mailto:muhamadarifinsyam@gmail.com' }
    ]
  },
  experience: [
    {
      period: { id: 'Desember 2024 - Januari 2026', en: 'December 2024 - January 2026' },
      title: 'Google Arcade Facilitator Cohort',
      org: 'Google Cloud Arcade Facilitator Program',
      points: {
        id: [
          'Memfasilitasi dan membimbing lebih dari 100 peserta melalui lab praktis Google Cloud Platform (GCP).',
          'Membantu pemahaman arsitektur Cloud Computing, IAM, jaringan, dan deployment terstruktur.',
          'Mengelola aktivitas serta kolaborasi di dalam kelompok belajar.'
        ],
        en: [
          'Facilitated and mentored over 100 participants through hands-on Google Cloud Platform (GCP) labs.',
          'Guided learners on Cloud Computing architecture, IAM, networking, and structured deployments.',
          'Coordinated study group milestones and collaborative technical problem-solving.'
        ]
      }
    },
    {
      period: { id: 'Juni 2025 - Agustus 2025', en: 'June 2025 - August 2025' },
      title: 'Back End Developer Intern',
      org: 'Diskominfosantik Kabupaten Serang',
      points: {
        id: [
          'Bertanggung jawab atas pengembangan dan operasional sistem back-end aplikasi layanan.',
          'Mengimplementasikan fitur dan API menggunakan PHP, Laravel, dan MySQL.',
          'Mendukung pemeliharaan serta optimalisasi performa sistem di lingkungan pemerintahan.'
        ],
        en: [
          'Developed and maintained production back-end services for public-sector web applications.',
          'Implemented features and database workflows using PHP, Laravel, and MySQL.',
          'Supported system reliability, troubleshooting, and query optimization.'
        ]
      }
    },
    {
      period: { id: 'Oktober 2022 - November 2025', en: 'October 2022 - November 2025' },
      title: 'Freelance Cloud Engineer',
      org: 'Independent Cloud & Web Delivery',
      points: {
        id: [
          'Menyediakan solusi cloud computing dan pengembangan web untuk berbagai kebutuhan klien.',
          'Berpengalaman mengelola layanan AWS, GCP, Microsoft Azure, dan Alibaba Cloud.',
          'Merancang dan mendeploy aplikasi toko online Mars Store hingga berjalan stabil di VPS.'
        ],
        en: [
          'Delivered cloud infrastructure and full-stack web solutions for diverse client workloads.',
          'Managed deployments across AWS, GCP, Microsoft Azure, and Alibaba Cloud.',
          'Architected and deployed the Mars Store web platform from design to production VPS.'
        ]
      }
    }
  ],
  projects: [
    {
      id: 'flowra',
      num: '01',
      category: 'automation',
      featured: true,
      title: 'Flowra Studio',
      image: '/portofolio/img/flowra.png',
      links: [{ label: { id: 'Buka Aplikasi', en: 'Open App' }, url: 'https://flowra.marsy.my.id' }],
      summary: {
        id: 'Dashboard web untuk mengelola render dan unggah YouTube terjadwal dengan FFmpeg, AI Metadata, dan auto-reply adaptif.',
        en: 'Web platform for batch YouTube rendering and scheduled publishing with FFmpeg, AI metadata, and adaptive auto-reply.'
      },
      problem: {
        id: 'Penjadwalan lintas kanal dan balasan komentar manual sulit menjaga konsistensi serta rawan menabrak batas kuota API.',
        en: 'Cross-channel video scheduling and manual comment moderation risked API quota spikes and inconsistent replies.'
      },
      solution: {
        id: 'Membangun scheduler kuota harian mandiri, generator latar prosedural NumPy, dan engine balasan berbasis konteks deskripsi.',
        en: 'Engineered a quota-aware scheduler, NumPy procedural background generator, and context-grounded reply pipeline.'
      },
      stack: ['Node.js', 'Express', 'SQLite', 'Python', 'FFmpeg']
    },
    {
      id: 'acaris',
      num: '02',
      category: 'web',
      featured: true,
      title: 'Acaris',
      image: '/portofolio/img/acaris.png',
      links: [
        { label: { id: 'Lihat GitHub', en: 'View GitHub' }, url: 'https://github.com/Acaris-App' },
        { label: { id: 'Unduh APK', en: 'Download APK' }, url: '/apk/Acaris_S.apk' }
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
      stack: ['Microservices', 'n8n', 'Node.js', 'AI Chatbot', 'Android']
    },
    {
      id: 'nugasin',
      num: '03',
      category: 'web',
      featured: true,
      title: 'NugasIn',
      image: '/portofolio/img/nugasin.png',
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
      stack: ['Next.js', 'Express', 'SQLite', 'Baileys', 'PM2']
    },
    {
      id: 'monitoring',
      num: '04',
      category: 'cloud',
      featured: true,
      title: 'Host Monitoring & SOC',
      image: '/portofolio/img/monitoring.png',
      links: [{ label: { id: 'Buka Dashboard', en: 'Open Dashboard' }, url: 'https://marsy.my.id/monitoring' }],
      summary: {
        id: 'Pemantauan status host real-time, waktu respons layanan, dan notifikasi insiden terintegrasi keamanan server.',
        en: 'Real-time host availability monitoring, response latency tracking, and integrated security incident alerting.'
      },
      problem: {
        id: 'Gangguan layanan dan lonjakan beban server perlu terdeteksi cepat sebelum berdampak ke pengguna akhir.',
        en: 'Service downtime and resource spikes needed rapid detection before impacting production users.'
      },
      solution: {
        id: 'Membangun daemon pemantau berkala dengan alert webhook serta integrasi pertahanan IP berlapis.',
        en: 'Built a lightweight monitoring daemon with automated alerts and layered host firewall integration.'
      },
      stack: ['Node.js', 'Linux VPS', 'CrowdSec', 'Fail2ban', 'UFW']
    },
    {
      id: 'jawari',
      num: '05',
      category: 'web',
      featured: false,
      title: 'Jawari Kabupaten Serang',
      image: '/portofolio/img/Jawari.png',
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
      stack: ['PHP', 'Laravel', 'MySQL', 'Bootstrap']
    },
    {
      id: 'planner',
      num: '06',
      category: 'web',
      featured: false,
      title: 'Mars Planner',
      image: '/portofolio/img/plan.png',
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
      stack: ['JavaScript', 'HTML/CSS', 'REST API', 'Apache2']
    },
    {
      id: 'marsstore',
      num: '07',
      category: 'cloud',
      featured: false,
      title: 'Mars Store',
      image: '/portofolio/img/shop.png',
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
      stack: ['Web Stack', 'Linux VPS', 'Apache2', 'SQLite']
    },
    {
      id: 'shortlink',
      num: '08',
      category: 'web',
      featured: false,
      title: 'Mars Shortlink',
      image: '/portofolio/img/name.png',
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
      stack: ['Node.js', 'Express', 'SQLite', 'QR Code']
    },
    {
      id: 'renderlite',
      num: '09',
      category: 'automation',
      featured: false,
      title: 'ChatGPT Render Lite',
      image: '/portofolio/img/render.png',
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
      stack: ['JavaScript', 'Chrome Extension API', 'DOM']
    }
  ],
  certificates: [
    {
      image: '/portofolio/img/ser.png',
      title: { id: 'Belajar Back-End Pemula dengan JavaScript', en: 'Back-End Development Fundamentals with JavaScript' }
    },
    {
      image: '/portofolio/img/cloud.png',
      title: { id: 'Menjadi Google Cloud Engineer', en: 'Becoming a Google Cloud Engineer' }
    },
    {
      image: '/portofolio/img/ai.png',
      title: { id: 'Belajar Penggunaan Generative AI', en: 'Applied Generative AI Fundamentals' }
    },
    {
      image: '/portofolio/img/ccna.png',
      title: { id: 'CCNA: Enterprise Networking, Security, and Automation', en: 'CCNA: Enterprise Networking, Security, and Automation' }
    }
  ],
  stack: [
    { group: 'Cloud & Infrastructure', items: 'GCP, AWS, Microsoft Azure, Alibaba Cloud, Linux VPS, Docker, Apache2, Cloudflare' },
    { group: 'Security & Operations', items: 'CrowdSec, Fail2ban, UFW, TLS/SSL, Argon2id, TOTP 2FA, Audit Logging' },
    { group: 'Backend & Databases', items: 'Node.js, Express, Python, FastAPI, PHP, Laravel, MySQL, SQLite, PostgreSQL' },
    { group: 'Frontend & Automation', items: 'JavaScript, TypeScript, React, Next.js, HTML/CSS, Playwright, FFmpeg, Git' }
  ]
};
