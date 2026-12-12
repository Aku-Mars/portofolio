(function () {
  'use strict';

  const D = window.MARS_DATA;
  const ASSET_BASE = window.MARS_ASSET_BASE || '.';
  const SECTIONS = ['home', 'experience', 'projects', 'certificates', 'stack', 'contact'];
  let activeSection = 'home';
  let lang = localStorage.getItem('mars_v2_lang') || 'id';
  if (lang !== 'id' && lang !== 'en') lang = 'id';
  let projFilter = 'featured';
  let activeExpIdx = 0;
  let journeyMode = 'experience'; // 'experience' | 'education'
  let activeCertIdx = 0;
  let revealObserver = null;
  let heroRunToken = 0;
  let modalRunToken = 0;
  let lastHeroCmd = null;

  const I18N = {
    id: {
      docTitle: 'Muhamad Arifin Syam | Cloud Engineer & Full-Stack Web Developer',
      navHome: 'Beranda',
      navExperience: 'Pengalaman',
      navProjects: 'Proyek',
      navCertificates: 'Sertifikat',
      navStack: 'Tech',
      navContact: 'Kontak',
      navMore: 'Lainnya',
      drawerHeading: 'Menu Navigasi',
      drawerExperience: 'Pengalaman & Pendidikan',
      drawerStack: 'Ekosistem Teknis',
      drawerContact: 'Kontak & CV',
      drawerCli: 'Buka Interactive CLI',
      drawerCv: 'Unduh CV (PDF)',
      cliRun: 'Jalankan',
      ctaPrimary: 'Lihat Pengalaman',
      ctaCli: 'Buka Terminal',
      consoleTitle: 'Interactive Shell',
      consoleHint: 'Terminal Penuh (Ctrl+K)',
      heroShellHint: 'Ketik perintah langsung di bawah, klik tombol cepat, atau tekan Ctrl+K.',
      heroShellHostVal: 'id-vps · Cloud / Linux / Web Full-Stack',
      heroInputPlaceholder: 'Ketik perintah langsung (whoami, ls projects, edu, certs, help)...',
      modalShellHint: 'Ketik "help" atau klik perintah cepat di atas.',
      catLabels: { cloud: 'CLOUD & KEAMANAN', web: 'WEB', automation: 'OTOMASI' },
      expKicker: '02 / REKAM JEJAK & AKADEMIK',
      expTitle: 'Pengalaman & Pendidikan',
      expSub: 'Kontribusi di instansi pemerintahan, Bangkit Academy, program Google Cloud & Azure AI, serta rekam jejak akademik.',
      tabExperience: 'Pengalaman (5)',
      tabEducation: 'Pendidikan',
      projKicker: '03 / KARYA PRODUKSI',
      projTitle: 'Proyek & Studi Kasus',
      projSub: 'Klik kartu proyek untuk meninjau tantangan teknis, pendekatan arsitektur, dan dampak nyata.',
      filters: { featured: 'Unggulan', all: 'Semua (10)', cloud: 'Cloud & Security', web: 'Web', automation: 'Otomasi' },
      certKicker: '04 / KREDENSIAL TERVERIFIKASI',
      certTitle: 'Sertifikat Pilihan',
      certSub: 'Sertifikasi kompetensi teknis terverifikasi di bidang infrastruktur cloud, jaringan, dan rekayasa perangkat lunak. Pilih item di kiri untuk melihat pratinjau penuh.',
      certZoom: 'Perbesar',
      certVerify: 'Verifikasi',
      certMoreTitle: 'Lihat Seluruh Sertifikat di LinkedIn',
      certMoreSub: '30+ sertifikat & 87 Google Cloud Skill Badges',
      stackKicker: '05 / EKOSISTEM TEKNIS',
      stackTitle: 'Teknologi & Perkakas',
      stackSub: 'Fondasi teknologi yang digunakan setiap hari untuk membangun, mengamankan, dan menjalankan sistem produksi.',
      contactKicker: '06 / KONTAK & DOKUMEN',
      contactTitle: 'Mari Berdiskusi',
      contactSub: 'Terbuka untuk kolaborasi Cloud Engineering, keamanan server Linux VPS, dan pengembangan web full-stack.',
      socialHeading: 'Jejaring & Kontak Langsung',
      copyEmail: 'Salin',
      copiedToast: 'Email berhasil disalin ke clipboard.',
      cvHeading: 'Curriculum Vitae',
      cvBody: 'Ringkasan terstruktur pengalaman kerja, proyek produksi, sertifikasi, dan keahlian teknis dalam format PDF siap baca.',
      cvEnTitle: 'CV Versi Bahasa Inggris',
      cvEnMeta: 'Format ATS · PDF · Terbaru',
      cvIdTitle: 'CV Versi Bahasa Indonesia',
      cvIdMeta: 'Format ATS · PDF · Terbaru',
      cvDownload: 'Unduh',
      modalProblem: 'Tantangan Teknis',
      modalSolution: 'Pendekatan Arsitektur',
      modalImpact: 'Hasil & Dampak',
      footerText: 'Muhamad Arifin Syam · Dirancang dengan arsitektur web presisi.',
      backToTop: 'Ke Atas'
    },
    en: {
      docTitle: 'Muhamad Arifin Syam | Cloud Engineer & Full-Stack Web Developer',
      navHome: 'Home',
      navExperience: 'Experience',
      navProjects: 'Projects',
      navCertificates: 'Certificates',
      navStack: 'Stack',
      navContact: 'Contact',
      navMore: 'More',
      drawerHeading: 'Navigation Menu',
      drawerExperience: 'Experience & Education',
      drawerStack: 'Technical Ecosystem',
      drawerContact: 'Contact & Resume',
      drawerCli: 'Open Interactive CLI',
      drawerCv: 'Download Resume (PDF)',
      cliRun: 'Run',
      ctaPrimary: 'View Experience',
      ctaCli: 'Open Terminal',
      consoleTitle: 'Interactive Shell',
      consoleHint: 'Full Terminal (Ctrl+K)',
      heroShellHint: 'Type directly below, click a quick command, or press Ctrl+K.',
      heroShellHostVal: 'id-vps · Cloud / Linux / Full-Stack Web',
      heroInputPlaceholder: 'Type a command directly (whoami, ls projects, edu, certs, help)...',
      modalShellHint: 'Type "help" or click any quick command above.',
      catLabels: { cloud: 'CLOUD & SECURITY', web: 'WEB', automation: 'AUTOMATION' },
      expKicker: '02 / TRACK RECORD & EDUCATION',
      expTitle: 'Experience & Education',
      expSub: 'Hands-on impact across government back-end systems, Bangkit Academy, Google Cloud & Azure AI, and academic honors.',
      tabExperience: 'Experience (5)',
      tabEducation: 'Education',
      projKicker: '03 / SELECTED ENGINEERING WORK',
      projTitle: 'Projects & Case Studies',
      projSub: 'Select any project card to inspect the technical challenge, architecture approach, and measurable impact.',
      filters: { featured: 'Featured', all: 'All (10)', cloud: 'Cloud & Security', web: 'Web', automation: 'Automation' },
      certKicker: '04 / VERIFIED CREDENTIALS',
      certTitle: 'Featured Certificates',
      certSub: 'Selected verified technical competency certifications across cloud infrastructure, networking, and software engineering. Choose an entry on the left to inspect the full credential.',
      certZoom: 'Zoom',
      certVerify: 'Verify',
      certMoreTitle: 'View All Credentials on LinkedIn',
      certMoreSub: '30+ certificates & 87 Google Cloud Skill Badges',
      stackKicker: '05 / TECHNICAL ECOSYSTEM',
      stackTitle: 'Tools & Technologies',
      stackSub: 'Core platforms, security layers, and frameworks used daily to build and operate production systems.',
      contactKicker: '06 / CONTACT & RESUME',
      contactTitle: 'Get in Touch',
      contactSub: 'Open to discussions on Cloud Engineering, Linux VPS hardening, and full-stack web architecture.',
      socialHeading: 'Direct Channels & Profiles',
      copyEmail: 'Copy',
      copiedToast: 'Email address copied to clipboard.',
      cvHeading: 'Curriculum Vitae',
      cvBody: 'Structured resume covering engineering roles, production systems, verified certifications, and technical stack.',
      cvEnTitle: 'English Resume (CV)',
      cvEnMeta: 'ATS-Ready · PDF · Updated',
      cvIdTitle: 'Indonesian Resume (CV)',
      cvIdMeta: 'ATS-Ready · PDF · Updated',
      cvDownload: 'Download',
      modalProblem: 'Technical Challenge',
      modalSolution: 'Architecture Approach',
      modalImpact: 'Outcome & Impact',
      footerText: 'Muhamad Arifin Syam · Engineered with Quiet Obsidian Precision.',
      backToTop: 'Top'
    }
  };

  /* Bespoke Monochrome / Theme-Matched Inline SVG Icon Library (Zero Emojis) */
  const ICONS = {
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    grad: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',

    gcp: '<path d="M12 3 4.5 7.3v9.4L12 21l7.5-4.3V7.3L12 3Z"/><circle cx="12" cy="12" r="3"/>',
    aws: '<path d="m12 3.2 6 3.3v5.4l-6 3.3-6-3.3V6.5l6-3.3Z"/><path d="m6 6.5 6 3.3 6-3.3"/><line x1="12" y1="9.8" x2="12" y2="15.2"/><path d="M4.2 17.4c4.4 2.8 11.2 2.8 15.4.1"/><path d="m17.8 16.4 2.2 1.1-1.3 2.2"/>',
    azure: '<path d="M13 3 4 19h5.2l4.8-9.2L16.5 15h-5.3L9.7 19H20L13 3Z"/>',
    linux: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><line x1="12" y1="15" x2="17" y2="15"/>',
    docker: '<path d="M3 13h18c-.4 4.2-3.4 7-8.8 7C6.8 20 3.4 17.5 3 13Z"/><rect x="5" y="9" width="3" height="3"/><rect x="9" y="9" width="3" height="3"/><rect x="13" y="9" width="3" height="3"/><rect x="9" y="5" width="3" height="3"/>',
    apache: '<path d="M19 4C11 5.5 6.5 11.5 5 20c3-2.2 6.5-3.4 10-4.2C17.2 12.5 18.8 8.5 19 4Z"/><line x1="5" y1="20" x2="14" y2="10"/>',
    cloudflare: '<path d="M6.5 17.5h11a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.2 9.4 4 4 0 0 0 6.5 17.5Z"/><path d="M9 14h6"/>',
    terraform: '<polygon points="4 4 10 7.5 10 14.5 4 11"/><polygon points="11.5 8.5 17.5 12 17.5 19 11.5 15.5"/><polygon points="18.5 5 11.5 8.5 11.5 15.5 18.5 12"/>',
    crowdsec: '<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z"/><circle cx="12" cy="11" r="2.2"/><path d="M8.5 16c.8-1.5 2-2.2 3.5-2.2s2.7.7 3.5 2.2"/>',
    fail2ban: '<circle cx="12" cy="12" r="9"/><line x1="5.7" y1="5.7" x2="18.3" y2="18.3"/>',
    firewall: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="10" y1="4" x2="10" y2="10"/><line x1="15" y1="10" x2="15" y2="15"/><line x1="9" y1="15" x2="9" y2="20"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    key: '<circle cx="8.5" cy="14.5" r="4.5"/><path d="m12 11 8-8"/><path d="m17 6 3 3"/><path d="m14.5 8.5 2.5 2.5"/>',
    ssh: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M13.5 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/><path d="M15 12l2.5 2.5"/>',
    headers: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><path d="m9.5 14.5 1.8 1.8 3.5-3.5"/>',
    audit: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
    node: '<polygon points="12 2.5 20.5 7.3 20.5 16.7 12 21.5 3.5 16.7 3.5 7.3"/><path d="M9.5 15V9l5 6V9"/>',
    express: '<path d="M4 8h7M4 12h6M4 16h7"/><path d="m14 9 6 7M20 9l-6 7"/>',
    python: '<path d="M12 3c-3 0-4 1.3-4 3v2h4v1H7c-2.2 0-4 1.5-4 4s1.8 4 4 4h1v-2c0-1.7 1.3-3 3-3h4c1.7 0 3-1.3 3-3V6c0-1.7-1.3-3-4-3h-2Z"/><path d="M12 21c3 0 4-1.3 4-3v-2h-4v-1h5c2.2 0 4-1.5 4-4s-1.8-4-4-4h-1v2c0 1.7-1.3 3-3 3h-4c-1.7 0-3 1.3-3 3v3c0 1.7 1.3 3 4 3h2Z"/>',
    fastapi: '<circle cx="12" cy="12" r="9"/><polygon points="13 6.5 8.5 13 12 13 11 17.5 15.5 11 12 11"/>',
    php: '<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M7.5 14v-4h1.8a1.2 1.2 0 0 1 0 2.4H7.5M12 14v-4m0 2h2m0-2v4m2.7 0v-4h1.7a1.2 1.2 0 0 1 0 2.4h-1.7"/>',
    laravel: '<path d="m4 7 4-2.5L12 7v5l4-2.5L20 12v4.5L12 21l-8-4.5V7Z"/><path d="m12 12 4 2.5"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    sqlite: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    js: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 10v5.5a1.5 1.5 0 0 1-3 0"/><path d="M17 11.2c0-1-.9-1.5-2-1.5s-2 .6-2 1.5c0 2.2 4 1.2 4 3.5 0 1-.9 1.7-2.2 1.7-1.1 0-2-.5-2.3-1.3"/>',
    ts: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M6.5 10h5M9 10v7"/><path d="M17.5 11.2c0-1-.9-1.5-2-1.5s-2 .6-2 1.5c0 2.2 4 1.2 4 3.5 0 1-.9 1.7-2.2 1.7-1.1 0-2-.5-2.3-1.3"/>',
    react: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>',
    nextjs: '<circle cx="12" cy="12" r="9"/><path d="M9 16V8l7.8 10.5"/><line x1="15.5" y1="8" x2="15.5" y2="13"/>',
    html: '<polygon points="4 3 20 3 18.5 18.5 12 21 5.5 18.5"/><polyline points="8.5 8 15.5 8 15 13 12 14 9 13"/>',
    playwright: '<path d="M4 5.5C7 4 10 4 12 5.5v9c-2 2.5-5.5 3-8 1v-10Z"/><path d="M20 5.5C17 4 14 4 12 5.5v9c2 2.5 5.5 3 8 1v-10Z"/><circle cx="8" cy="10" r="1"/><circle cx="16" cy="10" r="1"/>',
    ffmpeg: '<rect x="3" y="4" width="18" height="16" rx="2"/><polygon points="10 9 16 12 10 15"/>',
    git: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M6 8.2v7.6"/><path d="M18 8.2c0 4.5-3.5 5.3-12 5.8"/>',

    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    arrowUp: '<polyline points="18 15 12 9 6 15"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>'
  };

  function svgIcon(name, size = 18, cls = '') {
    const body = ICONS[name] || ICONS.code;
    return `<svg class="ui-svg ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function esc(v) {
    return String(v || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function t() { return I18N[lang] || I18N.id; }
  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  function getHeroShellEntries() {
    const tr = t();
    if (!lastHeroCmd) {
      return [
        { type: 'section', title: 'MARS INTERACTIVE SHELL', meta: 'id-vps' },
        { type: 'kv', key: 'Host', val: tr.heroShellHostVal, accent: 'ok' },
        { type: 'muted', text: tr.heroShellHint }
      ];
    }
    const res = window.MarsTerminal.execute(lastHeroCmd, {
      getLang: () => lang,
      setLang: () => {},
      scrollToSection: () => {},
      openProject: () => {}
    });
    if (res && res.clear) return [];
    return [{ type: 'prompt', text: lastHeroCmd }, ...(Array.isArray(res) ? res : [])];
  }

  function showToast(msg) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = msg;
    stack.appendChild(item);
    setTimeout(() => item.remove(), 2600);
  }

  function renderCliEntry(entry, animate = false) {
    if (!entry) return '';
    const animCls = animate ? ' cli-row-enter' : '';
    if (entry.type === 'prompt') {
      return `<div class="cli-row cli-row-cmd${animCls}"><span class="cli-user">mars@id-vps</span><span class="cli-dim">:~$</span> <span class="cli-cmd-text">${esc(entry.text)}</span></div>`;
    }
    if (entry.type === 'section') {
      return `<div class="cli-row cli-row-section${animCls}"><span class="cli-sec-title">${esc(entry.title)}</span>${entry.meta ? `<span class="cli-sec-meta">${esc(entry.meta)}</span>` : ''}</div>`;
    }
    if (entry.type === 'kv') {
      const valCls = entry.accent ? ` cli-val-${entry.accent}` : '';
      return `<div class="cli-row cli-row-kv${animCls}"><span class="cli-key">${esc(entry.key)}</span><span class="cli-dim">:</span><span class="cli-val${valCls}">${esc(entry.val)}</span></div>`;
    }
    if (entry.type === 'cmd') {
      return `<div class="cli-row cli-row-help${animCls}"><span class="cli-help-cmd">${esc(entry.cmd)}</span><span class="cli-help-desc">${esc(entry.desc)}</span></div>`;
    }
    if (entry.type === 'item') {
      return `<div class="cli-row cli-row-item${animCls}"><span class="cli-badge">${esc(entry.badge)}</span><span class="cli-item-id">${esc(entry.id)}</span><span class="cli-item-title">${esc(entry.title)}</span><span class="cli-item-tag">${esc(entry.tag)}</span></div>`;
    }
    if (entry.type === 'stack') {
      const tags = (entry.tags || []).map(x => `<span class="cli-tag">${esc(x)}</span>`).join('');
      return `<div class="cli-row cli-row-stack${animCls}"><span class="cli-stack-grp">${esc(entry.group)}</span><span class="cli-stack-tags">${tags}</span></div>`;
    }
    if (entry.type === 'ok') {
      return `<div class="cli-row cli-row-ok${animCls}"><span class="cli-dot-ok">OK</span> ${esc(entry.text)}</div>`;
    }
    if (entry.type === 'err') {
      return `<div class="cli-row cli-row-err${animCls}"><span class="cli-dot-err">ERR</span> ${esc(entry.text)}</div>`;
    }
    return `<div class="cli-row cli-row-muted${animCls}">${esc(entry.text || '')}</div>`;
  }

  function updateStaticI18n() {
    const tr = t();
    document.documentElement.lang = lang;
    document.title = tr.docTitle;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (tr[k]) el.textContent = tr[k];
    });
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      const active = btn.dataset.setLang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const drawerCv = document.getElementById('drawerCvLink');
    if (drawerCv) drawerCv.setAttribute('href', D.profile.cv[lang]);
    const cliInp = document.getElementById('cliInput');
    if (cliInp) {
      cliInp.placeholder = lang === 'id'
        ? 'Ketik perintah (help, whoami, ls projects, cat flowra, edu, certs)...'
        : 'Type command (help, whoami, ls projects, cat flowra, edu, certs)...';
    }
  }

  /* Zero-Orphan Bento Grid Builder */
  function getFilteredProjects() {
    if (projFilter === 'featured') return D.projects.filter(p => p.featured);
    if (projFilter === 'all') return D.projects;
    return D.projects.filter(p => p.category === projFilter);
  }

  function buildProjectsCardsHtml() {
    const tr = t();
    const list = getFilteredProjects();
    return list.map((p, idx) => {
      const isWide = (list.length === 4 && (idx === 0 || idx === 3)) || (list.length === 5 && idx === 0);
      const catLabel = tr.catLabels[p.category] || p.category.toUpperCase();
      return `
        <button type="button" class="bento-card${isWide ? ' is-wide' : ''}" data-project-id="${esc(p.id)}">
          <div class="bento-thumb-wrap">
            <img class="bento-thumb" src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" width="800" height="450">
          </div>
          <div class="bento-body">
            <div>
              <span class="mono card-kicker">${esc(p.num)} / ${esc(catLabel)}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.summary[lang])}</p>
            </div>
            <div class="chips">${p.stack.map(s => `<span class="mono chip">${esc(s)}</span>`).join('')}</div>
          </div>
        </button>
      `;
    }).join('');
  }

  function syncBentoGridClass(gridEl) {
    if (!gridEl) return;
    gridEl.classList.toggle('is-two-col', getFilteredProjects().length === 2);
  }

  function buildExpDetailHtml(idx) {
    const exp = D.experience[idx] || D.experience[0];
    return `
      <span class="mono exp-detail-period">${esc(exp.period[lang])}</span>
      <h3>${esc(exp.title)}</h3>
      <p class="journey-org mono">${esc(exp.org)}</p>
      <ul class="journey-points">
        ${exp.points[lang].map(pt => `<li>${esc(pt)}</li>`).join('')}
      </ul>
    `;
  }

  function buildJourneyBodyHtml() {
    if (journeyMode === 'education') {
      return `
        <div class="edu-grid">
          ${D.education.map(ed => `
            <article class="edu-card">
              <div class="edu-card-top">
                <div class="edu-icon">${svgIcon('grad', 20)}</div>
                <span class="mono edu-badge">${esc(ed.badge[lang])}</span>
              </div>
              <span class="mono edu-period">${esc(ed.num)} · ${esc(ed.period)}</span>
              <h3>${esc(ed.institution)}</h3>
              <p class="edu-degree mono">${esc(ed.degree[lang])}</p>
              <ul class="journey-points">
                ${ed.highlights[lang].map(h => `<li>${esc(h)}</li>`).join('')}
              </ul>
            </article>
          `).join('')}
        </div>
      `;
    }

    const expTabsHtml = D.experience.map((e, i) => `
      <button type="button" class="journey-tab${i === activeExpIdx ? ' is-active' : ''}" data-exp-idx="${i}" role="tab" aria-selected="${i === activeExpIdx ? 'true' : 'false'}">
        <span class="mono">${e.num} · ${esc(e.period[lang])}</span>
        <strong>${esc(e.title)}</strong>
        <small>${esc(e.org)}</small>
      </button>
    `).join('');

    return `
      <div class="journey-split">
        <div id="expTabs" class="journey-tabs" role="tablist">${expTabsHtml}</div>
        <article id="expDetail" class="journey-detail" role="tabpanel">${buildExpDetailHtml(activeExpIdx)}</article>
      </div>
    `;
  }

  function buildCertStageHtml(idx) {
    const tr = t();
    const cert = D.certificates[idx] || D.certificates[0];
    return `
      <button type="button" class="cert-stage-frame" data-open-cert="${idx}" aria-label="${esc(cert.title[lang])}">
        <img class="cert-stage-img" src="${esc(cert.image)}" alt="${esc(cert.title[lang])}" width="1280" height="905">
        <span class="cert-zoom-badge mono">${svgIcon('zoom', 14)} ${esc(tr.certZoom)}</span>
      </button>
      <div class="cert-stage-meta">
        <div class="cert-stage-info">
          <span class="mono cert-stage-kicker">${esc(cert.num)} / ${esc(cert.category[lang])}</span>
          <h3>${esc(cert.title[lang])}</h3>
          <p class="cert-stage-issuer mono">${esc(cert.issuer)} · ${esc(cert.date[lang])}</p>
          <p class="cert-stage-desc">${esc(cert.summary[lang])}</p>
        </div>
        <div class="cert-stage-actions">
          <span class="mono cert-cred-id">ID: ${esc(cert.credentialId)}</span>
          <div class="cert-stage-btns">
            <button type="button" class="btn-secondary cert-action-btn" data-open-cert="${idx}">
              ${svgIcon('zoom', 15)} <span>${esc(tr.certZoom)}</span>
            </button>
            <a href="${esc(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary cert-action-btn">
              <span>${esc(tr.certVerify)}</span> ${svgIcon('external', 14)}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  /* Render Entire 6-Section Vertical Scroll Document */
  function renderAllSections() {
    const tr = t();
    const p = D.profile;
    const mount = document.getElementById('pageContent');
    if (!mount) return;

    const heroLogsHtml = getHeroShellEntries().map(e => renderCliEntry(e, false)).join('');
    const metricsHtml = p.metrics.map(m => {
      const valText = typeof m.value === 'object' ? m.value[lang] : m.value;
      return `
      <div class="hero-metric">
        <strong class="hero-metric-val">${esc(valText)}</strong>
        <span class="mono hero-metric-lbl">${esc(m.label[lang])}</span>
      </div>
    `;
    }).join('');

    const filterKeys = ['featured', 'all', 'cloud', 'web', 'automation'];
    const filtersHtml = filterKeys.map(k => `
      <button type="button" class="mode-btn${projFilter === k ? ' is-active' : ''}" data-proj-filter="${k}">${esc(tr.filters[k])}</button>
    `).join('');

    const certListHtml = D.certificates.map((c, i) => `
      <button type="button" class="cert-menu-item${i === activeCertIdx ? ' is-active' : ''}" data-cert-select="${i}" role="tab" aria-selected="${i === activeCertIdx ? 'true' : 'false'}">
        <span class="mono cert-menu-num">${c.num}</span>
        <div class="cert-menu-body">
          <strong>${esc(c.title[lang])}</strong>
          <span class="mono">${esc(c.issuer)} · ${esc(c.date[lang])}</span>
        </div>
        <span class="cert-menu-arrow">${svgIcon('chevronRight', 15)}</span>
      </button>
    `).join('');

    const stackGroupsHtml = D.stack.map(grp => `
      <article class="stack-domain-card">
        <div class="stack-domain-head">
          <div class="stack-domain-icon">${svgIcon(grp.icon, 20)}</div>
          <div>
            <span class="mono stack-domain-num">${grp.num}</span>
            <h3>${esc(grp.group[lang])}</h3>
            <p>${esc(grp.desc[lang])}</p>
          </div>
        </div>
        <div class="tech-grid">
          ${grp.items.map(item => `
            <div class="tech-tile">
              <span class="tech-tile-icon">${svgIcon(item.icon, 18)}</span>
              <span class="tech-tile-name mono">${esc(item.name)}</span>
            </div>
          `).join('')}
        </div>
      </article>
    `).join('');

    const socialsHtml = p.socials.map(s => {
      const handleText = typeof s.handle === 'object' ? s.handle[lang] : s.handle;
      return `
        <a class="social-icon-tile" href="${esc(s.url)}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${esc(s.label)} (${esc(handleText)})" title="${esc(s.label)}">
          <span class="social-svg-wrap">${svgIcon(s.id, 22)}</span>
          <span class="social-label">${esc(s.label)}</span>
          <span class="social-handle mono">${esc(handleText)}</span>
        </a>
      `;
    }).join('');

    mount.innerHTML = `
      <!-- 01 HOME (Above-the-Fold Portrait + Proof Metrics + Live Inline Typing Shell) -->
      <section id="home" class="page-section section-hero" data-section="home">
        <div class="hero-top-grid">
          <div class="hero-copy reveal is-visible">
            <div class="hero-brand-strip mono">
              <span>${esc(p.role[lang])}</span>
            </div>
            <h1 class="hero-title">${esc(p.headline[lang])}</h1>
            <p class="hero-sub">${esc(p.subtext[lang])}</p>
            <div class="hero-metrics-strip">${metricsHtml}</div>
          </div>

          <figure class="hero-portrait-card reveal is-visible">
            <div class="portrait-frame">
              <img src="${esc(p.avatar)}" alt="${esc(p.name)}" class="portrait-img" width="720" height="900">
            </div>
            <figcaption class="portrait-caption">
              <div>
                <strong>${esc(p.name)}</strong>
                <span class="mono">${esc(p.location)}</span>
              </div>
              <img src="${ASSET_BASE}/img/brand-squircle.png?v=7" alt="" class="portrait-badge-logo" width="30" height="30">
            </figcaption>
          </figure>
        </div>

        <aside class="hero-console reveal is-visible" aria-label="Interactive Engineering Console">
          <div class="hero-console-head">
            <div class="hero-console-title mono">
              ${svgIcon('terminal', 15)}
              <span>mars@id-vps:~$</span>
              <span class="console-sub-label">${esc(tr.consoleTitle)}</span>
            </div>
            <button type="button" class="console-expand-btn mono" data-open-cli="1">${esc(tr.consoleHint)}</button>
          </div>
          <div id="heroTermOutput" class="hero-mini-term mono">${heroLogsHtml}</div>
          <form id="heroCliForm" class="hero-cli-form" autocomplete="off">
            <span class="mono cli-prompt">mars@id-vps:~$</span>
            <input type="text" id="heroCliInput" class="cli-input mono" placeholder="${esc(tr.heroInputPlaceholder)}" aria-label="Inline terminal command input">
            <button type="submit" class="hero-cli-submit mono">${esc(tr.cliRun)}</button>
          </form>
          <div class="hero-term-cmds">
            <button type="button" class="cli-pill mono${lastHeroCmd === 'whoami' ? ' is-running' : ''}" data-hero-cmd="whoami">whoami</button>
            <button type="button" class="cli-pill mono${lastHeroCmd === 'edu' ? ' is-running' : ''}" data-hero-cmd="edu">edu</button>
            <button type="button" class="cli-pill mono${lastHeroCmd === 'ls projects' ? ' is-running' : ''}" data-hero-cmd="ls projects">ls projects</button>
            <button type="button" class="cli-pill mono${lastHeroCmd === 'cat flowra' ? ' is-running' : ''}" data-hero-cmd="cat flowra">cat flowra</button>
            <button type="button" class="cli-pill mono${lastHeroCmd === 'certs' ? ' is-running' : ''}" data-hero-cmd="certs">certs</button>
            <button type="button" class="cli-pill mono${lastHeroCmd === 'stack' ? ' is-running' : ''}" data-hero-cmd="stack">stack</button>
            <button type="button" class="cli-pill mono${lastHeroCmd === 'help' ? ' is-running' : ''}" data-hero-cmd="help">help</button>
          </div>
        </aside>
      </section>

      <!-- 02 EXPERIENCE & EDUCATION -->
      <section id="experience" class="page-section" data-section="experience">
        <div class="page-head reveal">
          <div>
            <span class="mono kicker">${esc(tr.expKicker)}</span>
            <h2 class="page-title">${esc(tr.expTitle)}</h2>
            <p class="page-sub">${esc(tr.expSub)}</p>
          </div>
          <div class="filter-row" id="journeyModeTabs" role="tablist">
            <button type="button" class="mode-btn${journeyMode === 'experience' ? ' is-active' : ''}" data-journey-mode="experience" role="tab" aria-selected="${journeyMode === 'experience' ? 'true' : 'false'}">${esc(tr.tabExperience)}</button>
            <button type="button" class="mode-btn${journeyMode === 'education' ? ' is-active' : ''}" data-journey-mode="education" role="tab" aria-selected="${journeyMode === 'education' ? 'true' : 'false'}">${esc(tr.tabEducation)}</button>
          </div>
        </div>
        <div id="journeyStage" class="journey-stage reveal">${buildJourneyBodyHtml()}</div>
      </section>

      <!-- 03 PROJECTS -->
      <section id="projects" class="page-section" data-section="projects">
        <div class="page-head reveal">
          <div>
            <span class="mono kicker">${esc(tr.projKicker)}</span>
            <h2 class="page-title">${esc(tr.projTitle)}</h2>
            <p class="page-sub">${esc(tr.projSub)}</p>
          </div>
          <div class="filter-row" id="projFilters">${filtersHtml}</div>
        </div>
        <div id="projectsBento" class="bento reveal">${buildProjectsCardsHtml()}</div>
      </section>

      <!-- 04 CERTIFICATES -->
      <section id="certificates" class="page-section" data-section="certificates">
        <div class="page-head reveal">
          <div>
            <span class="mono kicker">${esc(tr.certKicker)}</span>
            <h2 class="page-title">${esc(tr.certTitle)}</h2>
            <p class="page-sub">${esc(tr.certSub)}</p>
          </div>
        </div>
        <div class="cert-showcase reveal">
          <div class="cert-sidebar">
            <div id="certMenuList" class="cert-menu-list" role="tablist">${certListHtml}</div>
            <a href="${esc(p.linkedinCertsUrl)}" target="_blank" rel="noopener noreferrer" class="cert-linkedin-cta">
              <span class="cert-linkedin-icon">${svgIcon('linkedin', 18)}</span>
              <div class="cert-linkedin-copy">
                <strong>${esc(tr.certMoreTitle)}</strong>
                <span class="mono">${esc(tr.certMoreSub)}</span>
              </div>
              <span class="cert-linkedin-ext">${svgIcon('external', 15)}</span>
            </a>
          </div>
          <article id="certPreviewStage" class="cert-stage" role="tabpanel">${buildCertStageHtml(activeCertIdx)}</article>
        </div>
      </section>

      <!-- 05 TECH STACK -->
      <section id="stack" class="page-section" data-section="stack">
        <div class="page-head reveal">
          <div>
            <span class="mono kicker">${esc(tr.stackKicker)}</span>
            <h2 class="page-title">${esc(tr.stackTitle)}</h2>
            <p class="page-sub">${esc(tr.stackSub)}</p>
          </div>
        </div>
        <div class="stack-domains-grid reveal">${stackGroupsHtml}</div>
      </section>

      <!-- 06 CONTACT & CV -->
      <section id="contact" class="page-section section-contact" data-section="contact">
        <div class="page-head reveal">
          <div>
            <span class="mono kicker">${esc(tr.contactKicker)}</span>
            <h2 class="page-title">${esc(tr.contactTitle)}</h2>
            <p class="page-sub">${esc(tr.contactSub)}</p>
          </div>
        </div>

        <div class="contact-grid reveal">
          <div class="contact-card">
            <div class="contact-card-head">
              <h3>${esc(tr.socialHeading)}</h3>
              <p>${esc(p.campus[lang])} · ${esc(p.location)}</p>
            </div>
            <div class="email-copy-box">
              <div class="email-text-wrap">
                <span class="email-svg">${svgIcon('email', 16)}</span>
                <span class="mono email-addr">${esc(p.email)}</span>
              </div>
              <button type="button" id="btnCopyEmail" class="btn-secondary copy-btn">
                ${svgIcon('copy', 14)} <span>${esc(tr.copyEmail)}</span>
              </button>
            </div>
            <div class="social-icons-grid">${socialsHtml}</div>
          </div>

          <div class="contact-card cv-card">
            <div class="cv-head-row">
              <div class="cv-emblem">${svgIcon('file', 22)}</div>
              <div>
                <h3>${esc(tr.cvHeading)}</h3>
                <p class="cv-desc">${esc(tr.cvBody)}</p>
              </div>
            </div>
            <div class="cv-rows">
              <a href="${esc(p.cv.en)}" target="_blank" rel="noopener noreferrer" class="cv-row cv-row-primary">
                <span class="mono cv-lang-badge">EN</span>
                <div class="cv-row-meta">
                  <strong>${esc(tr.cvEnTitle)}</strong>
                  <span class="mono">${esc(tr.cvEnMeta)}</span>
                </div>
                <span class="cv-dl-pill mono">${svgIcon('download', 14)} ${esc(tr.cvDownload)}</span>
              </a>
              <a href="${esc(p.cv.id)}" target="_blank" rel="noopener noreferrer" class="cv-row">
                <span class="mono cv-lang-badge">ID</span>
                <div class="cv-row-meta">
                  <strong>${esc(tr.cvIdTitle)}</strong>
                  <span class="mono">${esc(tr.cvIdMeta)}</span>
                </div>
                <span class="cv-dl-pill mono">${svgIcon('download', 14)} ${esc(tr.cvDownload)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer class="site-footer">
        <div class="footer-brand">
          <img src="${ASSET_BASE}/img/brand-squircle.png?v=7" alt="" width="24" height="24" class="footer-logo">
          <span class="mono">${esc(tr.footerText)}</span>
        </div>
        <button type="button" class="btn-secondary footer-top-btn" data-scroll-to="home">
          ${svgIcon('arrowUp', 14)} <span>${esc(tr.backToTop)}</span>
        </button>
      </footer>
    `;

    syncBentoGridClass(document.getElementById('projectsBento'));
    updateStaticI18n();
    bindCardTilt();
    setupRevealObserver();
    syncActiveNav(activeSection);
    preloadCertificateImages();
  }

  function preloadCertificateImages() {
    D.certificates.forEach(c => {
      const img = new Image();
      img.src = c.image;
    });
  }

  /* Smooth Targeted Switchers (Zero Full-Page Blink) */
  function switchJourneyMode(mode) {
    if (mode !== 'experience' && mode !== 'education') return;
    if (mode === journeyMode) return;
    journeyMode = mode;
    document.querySelectorAll('#journeyModeTabs [data-journey-mode]').forEach(btn => {
      const active = btn.dataset.journeyMode === journeyMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const stageEl = document.getElementById('journeyStage');
    if (!stageEl) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      stageEl.innerHTML = buildJourneyBodyHtml();
      return;
    }
    stageEl.classList.add('is-swapping');
    setTimeout(() => {
      stageEl.innerHTML = buildJourneyBodyHtml();
      requestAnimationFrame(() => stageEl.classList.remove('is-swapping'));
    }, 145);
  }

  function switchProjectFilter(newFilter) {
    if (newFilter === projFilter) return;
    projFilter = newFilter;
    document.querySelectorAll('#projFilters [data-proj-filter]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.projFilter === projFilter);
    });
    const grid = document.getElementById('projectsBento');
    if (!grid) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      syncBentoGridClass(grid);
      grid.innerHTML = buildProjectsCardsHtml();
      bindCardTilt();
      return;
    }
    grid.classList.add('is-swapping');
    setTimeout(() => {
      syncBentoGridClass(grid);
      grid.innerHTML = buildProjectsCardsHtml();
      bindCardTilt();
      requestAnimationFrame(() => grid.classList.remove('is-swapping'));
    }, 140);
  }

  function switchExperience(idx) {
    const next = Number(idx);
    if (next === activeExpIdx) return;
    activeExpIdx = next;
    document.querySelectorAll('#expTabs [data-exp-idx]').forEach(btn => {
      const active = Number(btn.dataset.expIdx) === activeExpIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const panel = document.getElementById('expDetail');
    if (!panel) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      panel.innerHTML = buildExpDetailHtml(activeExpIdx);
      return;
    }
    panel.classList.add('is-swapping');
    setTimeout(() => {
      panel.innerHTML = buildExpDetailHtml(activeExpIdx);
      requestAnimationFrame(() => panel.classList.remove('is-swapping'));
    }, 150);
  }

  function switchCertificate(idx) {
    const next = Number(idx);
    if (next === activeCertIdx) return;
    activeCertIdx = next;
    document.querySelectorAll('#certMenuList [data-cert-select]').forEach(btn => {
      const active = Number(btn.dataset.certSelect) === activeCertIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const stage = document.getElementById('certPreviewStage');
    if (!stage) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      stage.innerHTML = buildCertStageHtml(activeCertIdx);
      return;
    }
    stage.classList.add('is-swapping');
    setTimeout(() => {
      stage.innerHTML = buildCertStageHtml(activeCertIdx);
      requestAnimationFrame(() => stage.classList.remove('is-swapping'));
    }, 160);
  }

  /* Smooth Scroll Navigation & Scroll-Spy */
  function scrollToSection(sectionId, instant = false) {
    if (!SECTIONS.includes(sectionId)) return;
    closeDrawer();
    const target = document.getElementById(sectionId);
    const stage = document.getElementById('pageStage');
    if (!target || !stage) return;
    const top = Math.max(0, target.offsetTop - 20);
    stage.scrollTo({ top, behavior: instant ? 'auto' : 'smooth' });
    syncActiveNav(sectionId);
  }

  function syncActiveNav(secId) {
    activeSection = secId;
    document.querySelectorAll('[data-scroll-to]').forEach(el => {
      if (el.classList.contains('nav-btn') || el.classList.contains('rail-dot') || el.classList.contains('mob-tab') || el.classList.contains('drawer-item')) {
        el.classList.toggle('is-active', el.dataset.scrollTo === secId);
      }
    });
    const idx = Math.max(0, SECTIONS.indexOf(secId));
    const prog = document.getElementById('railProgress');
    if (prog) prog.style.height = `${((idx + 1) / SECTIONS.length) * 100}%`;
    if (window.location.hash !== '#' + secId) {
      window.history.replaceState(null, '', '#' + secId);
    }
  }

  function updateScrollSpy() {
    const stage = document.getElementById('pageStage');
    if (!stage) return;
    const scrollPos = stage.scrollTop + Math.min(220, stage.clientHeight * 0.34);
    let current = SECTIONS[0];
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
      }
    }
    if (stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 24) {
      current = SECTIONS[SECTIONS.length - 1];
    }
    if (current !== activeSection) {
      syncActiveNav(current);
    }
  }

  /* Reveal-Once Observer */
  function setupRevealObserver() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!els.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const stage = document.getElementById('pageStage');
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
          setTimeout(() => entry.target.classList.remove('reveal', 'is-visible'), 1850);
        }
      });
    }, { root: stage, rootMargin: '0px 0px -80px 0px', threshold: 0.12 });
    els.forEach(el => revealObserver.observe(el));
  }

  /* Subtle 3D Micro-Tilt on Desktop Project Cards */
  function bindCardTilt() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.bento-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* Modals & Drawer (Smooth unhurried pop-up choreography) */
  function openProjectModal(id) {
    const proj = D.projects.find(p => p.id === id);
    if (!proj) return;
    const tr = t();
    const catLbl = tr.catLabels[proj.category] || proj.category.toUpperCase();
    document.getElementById('modalTag').textContent = `${proj.num} / ${catLbl}`;
    document.getElementById('modalTitle').textContent = proj.title;
    const img = document.getElementById('modalImage');
    img.src = proj.image;
    img.alt = proj.title;
    img.classList.remove('is-cert-preview');
    img.hidden = false;
    document.getElementById('modalSummary').textContent = proj.summary[lang];
    document.getElementById('modalGrid').hidden = false;
    document.getElementById('modalProblemLabel').textContent = tr.modalProblem;
    document.getElementById('modalSolutionLabel').textContent = tr.modalSolution;
    document.getElementById('modalImpactLabel').textContent = tr.modalImpact;
    document.getElementById('modalProblem').textContent = proj.problem[lang];
    document.getElementById('modalSolution').textContent = proj.solution[lang];
    document.getElementById('modalImpact').textContent = proj.impact[lang];
    document.getElementById('modalStack').innerHTML = proj.stack.map(s => `<span class="mono chip">${esc(s)}</span>`).join('');
    const linksEl = document.getElementById('modalLinks');
    const linksList = proj.links || [];
    linksEl.innerHTML = linksList.map(l => `
      <a href="${esc(l.url)}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn-primary">${esc(l.label[lang])} ${svgIcon('external', 14)}</a>
    `).join('');
    linksEl.hidden = linksList.length === 0;
    const m = document.getElementById('detailModal');
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
    m.scrollTop = 0;
    const card = m.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
    requestAnimationFrame(() => {
      m.classList.add('is-open');
      m.scrollTop = 0;
      if (card) card.scrollTop = 0;
    });
  }

  function openCertModal(idx) {
    const cert = D.certificates[Number(idx)];
    if (!cert) return;
    const tr = t();
    document.getElementById('modalTag').textContent = `${cert.num} / ${cert.issuer.toUpperCase()}`;
    document.getElementById('modalTitle').textContent = cert.title[lang];
    const img = document.getElementById('modalImage');
    img.src = cert.image;
    img.alt = cert.title[lang];
    img.classList.add('is-cert-preview');
    img.hidden = false;
    document.getElementById('modalSummary').textContent = `${cert.summary[lang]} (${cert.date[lang]} · ID: ${cert.credentialId})`;
    document.getElementById('modalGrid').hidden = true;
    document.getElementById('modalStack').innerHTML = '';
    const linksEl = document.getElementById('modalLinks');
    linksEl.hidden = false;
    linksEl.innerHTML = `
      <a href="${esc(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${esc(tr.certVerify)} ${svgIcon('external', 14)}</a>
      <a href="${esc(D.profile.linkedinCertsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">LinkedIn ${svgIcon('external', 14)}</a>
    `;
    const m = document.getElementById('detailModal');
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
    m.scrollTop = 0;
    const card = m.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
    requestAnimationFrame(() => {
      m.classList.add('is-open');
      m.scrollTop = 0;
      if (card) card.scrollTop = 0;
    });
  }

  function closeDetailModal() {
    const m = document.getElementById('detailModal');
    if (m.hidden) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      if (!m.classList.contains('is-open')) m.hidden = true;
    }, 320);
  }

  function openDrawer() {
    document.getElementById('drawerBackdrop').hidden = false;
    document.getElementById('mobileDrawer').classList.add('is-open');
    document.getElementById('mobileDrawer').setAttribute('aria-hidden', 'false');
    const tb = document.getElementById('btnTabMore');
    if (tb) tb.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    document.getElementById('drawerBackdrop').hidden = true;
    document.getElementById('mobileDrawer').classList.remove('is-open');
    document.getElementById('mobileDrawer').setAttribute('aria-hidden', 'true');
    const tb = document.getElementById('btnTabMore');
    if (tb) tb.setAttribute('aria-expanded', 'false');
  }

  /* Language Setter (Re-renders UI & CLI cleanly while preserving scroll!) */
  function setLanguage(newLang) {
    if (newLang !== 'id' && newLang !== 'en') return;
    if (newLang === lang) return;
    heroRunToken++;
    modalRunToken++;
    lang = newLang;
    localStorage.setItem('mars_v2_lang', lang);
    const stage = document.getElementById('pageStage');
    const savedScroll = stage ? stage.scrollTop : 0;
    renderAllSections();
    const cliOut = document.getElementById('cliOutput');
    if (cliOut) cliOut.innerHTML = '';
    if (stage) stage.scrollTop = savedScroll;
  }

  /* Typewriter + Sequential Streaming Output CLI Engine (Hero Inline & Ctrl+K Modal) */
  async function streamCliCommand(raw, target = 'modal', animatePrompt = true) {
    const out = document.getElementById(target === 'hero' ? 'heroTermOutput' : 'cliOutput');
    if (!out) return;

    const myToken = target === 'hero' ? ++heroRunToken : ++modalRunToken;
    const isAlive = () => (target === 'hero' ? heroRunToken === myToken : modalRunToken === myToken);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = {
      getLang: () => lang,
      setLang: (l) => setLanguage(l),
      scrollToSection: (sec) => { closeCliModal(); scrollToSection(sec); },
      openProject: (id) => { closeCliModal(); openProjectModal(id); }
    };

    const trimmed = String(raw || '').trim();
    if (!trimmed) return;

    if (target === 'hero') {
      document.querySelectorAll('[data-hero-cmd]').forEach(b => {
        b.classList.toggle('is-running', b.dataset.heroCmd === trimmed);
      });
    }

    if (trimmed.toLowerCase() === 'clear') {
      if (target === 'hero') lastHeroCmd = null;
      out.innerHTML = '';
      return;
    }

    if (target === 'hero') {
      out.innerHTML = '';
      lastHeroCmd = trimmed;
    }

    const promptRow = document.createElement('div');
    promptRow.className = 'cli-row cli-row-cmd';
    promptRow.innerHTML = '<span class="cli-user">mars@id-vps</span><span class="cli-dim">:~$</span> <span class="cli-cmd-text"></span><span class="cli-cursor" aria-hidden="true"></span>';
    out.appendChild(promptRow);
    out.scrollTop = out.scrollHeight;

    const cmdSpan = promptRow.querySelector('.cli-cmd-text');
    const cursorEl = promptRow.querySelector('.cli-cursor');

    if (reduced || !animatePrompt) {
      cmdSpan.textContent = trimmed;
    } else {
      const inp = target === 'modal'
        ? document.getElementById('cliInput')
        : document.getElementById('heroCliInput');
      for (let i = 1; i <= trimmed.length; i++) {
        if (!isAlive()) return;
        const slice = trimmed.slice(0, i);
        cmdSpan.textContent = slice;
        if (inp && animatePrompt) inp.value = slice;
        await wait(24 + Math.floor(Math.random() * 14));
      }
      if (inp && animatePrompt) inp.value = '';
      await wait(85);
    }

    if (!isAlive()) return;
    if (cursorEl) cursorEl.remove();

    const res = window.MarsTerminal.execute(trimmed, ctx);
    if (!isAlive()) return;

    if (res && res.clear) {
      if (target === 'hero') lastHeroCmd = null;
      out.innerHTML = '';
      return;
    }

    const entries = Array.isArray(res) ? res : [];

    if (reduced) {
      entries.forEach(entry => out.insertAdjacentHTML('beforeend', renderCliEntry(entry, false)));
      out.scrollTop = target === 'hero' ? 0 : out.scrollHeight;
      return;
    }

    for (const entry of entries) {
      if (!isAlive()) return;
      out.insertAdjacentHTML('beforeend', renderCliEntry(entry, true));
      out.scrollTop = out.scrollHeight;
      await wait(52);
    }
  }

  function openCliModal() {
    closeDrawer();
    const m = document.getElementById('cliModal');
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => m.classList.add('is-open'));
    const out = document.getElementById('cliOutput');
    if (out && out.children.length === 0) {
      const tr = t();
      out.insertAdjacentHTML('beforeend', renderCliEntry({ type: 'section', title: 'MARS INTERACTIVE CONSOLE', meta: 'id-vps' }, true));
      out.insertAdjacentHTML('beforeend', renderCliEntry({ type: 'kv', key: 'Host', val: tr.heroShellHostVal, accent: 'ok' }, true));
      out.insertAdjacentHTML('beforeend', renderCliEntry({ type: 'muted', text: tr.modalShellHint }, true));
    }
    setTimeout(() => document.getElementById('cliInput')?.focus(), 140);
  }

  function closeCliModal() {
    modalRunToken++;
    const m = document.getElementById('cliModal');
    if (m.hidden) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      if (!m.classList.contains('is-open')) m.hidden = true;
    }, 320);
  }

  /* Lively Kinetic Constellation Network Background */
  function initBgCanvas() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, mx = -999, my = -999;
    let time = 0;
    const pts = [];
    const pulses = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      pts.length = 0;
      pulses.length = 0;
      const count = Math.min(76, Math.max(38, Math.floor((w * h) / 17500)));
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.42 + Math.random() * 0.46;
        pts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          isHub: i % 5 === 0
        });
      }
    }

    function tick() {
      time += 0.018;
      ctx.clearRect(0, 0, w, h);
      const linkDist = w < 640 ? 128 : 172;
      const mouseDist = 225;

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx + Math.sin(time + a.phase) * 0.14;
        a.y += a.vy + Math.cos(time * 0.9 + a.phase) * 0.14;

        const mdx = mx - a.x;
        const mdy = my - a.y;
        const md = Math.hypot(mdx, mdy);
        if (md > 18 && md < mouseDist) {
          const pull = (1 - md / mouseDist) * 0.018;
          a.x += mdx * pull;
          a.y += mdy * pull;
        }

        if (a.x < -10) a.x = w + 10;
        if (a.x > w + 10) a.x = -10;
        if (a.y < -10) a.y = h + 10;
        if (a.y > h + 10) a.y = -10;

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const strength = 1 - dist / linkDist;
            const mdB = Math.hypot(mx - b.x, my - b.y);
            const nearest = Math.min(md, mdB);
            const hoverBoost = nearest < mouseDist ? (1 - nearest / mouseDist) : 0;
            const alpha = strength * (0.20 + hoverBoost * 0.58);
            ctx.strokeStyle = hoverBoost > 0
              ? `rgba(229, 201, 147, ${alpha.toFixed(3)})`
              : `rgba(199, 169, 113, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75 + strength * 0.45 + hoverBoost * 0.65;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (pulses.length < 14 && strength > 0.42 && Math.random() < 0.0018) {
              pulses.push({ from: a, to: b, t: 0, speed: 0.016 + Math.random() * 0.018 });
            }
          }
        }

        if (md < mouseDist) {
          const ms = 1 - md / mouseDist;
          ctx.strokeStyle = `rgba(229, 201, 147, ${(ms * 0.64).toFixed(3)})`;
          ctx.lineWidth = 0.9 + ms * 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      }

      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.t += p.speed;
        const d = Math.hypot(p.from.x - p.to.x, p.from.y - p.to.y);
        if (p.t >= 1 || d > linkDist * 1.25) {
          pulses.splice(k, 1);
          continue;
        }
        const px = p.from.x + (p.to.x - p.from.x) * p.t;
        const py = p.from.y + (p.to.y - p.from.y) * p.t;
        const fade = Math.sin(p.t * Math.PI);
        ctx.fillStyle = `rgba(242, 239, 233, ${(fade * 0.60).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const md = Math.hypot(mx - a.x, my - a.y);
        const hoverBoost = md < mouseDist ? (1 - md / mouseDist) : 0;
        const pulse = 1 + Math.sin(time * 2.2 + a.phase) * 0.22;
        if (a.isHub || hoverBoost > 0.05) {
          ctx.fillStyle = `rgba(229, 201, 147, ${(0.12 + hoverBoost * 0.30).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r * (2.4 + hoverBoost * 1.4) * pulse, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = hoverBoost > 0.05
          ? `rgba(255, 246, 224, ${(0.56 + hoverBoost * 0.44).toFixed(3)})`
          : (a.isHub ? 'rgba(242, 239, 233, 0.54)' : 'rgba(199, 169, 113, 0.52)');
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * (1 + hoverBoost * 0.35) * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    window.addEventListener('mouseleave', () => { mx = -999; my = -999; });
    requestAnimationFrame(tick);
  }

  /* Cinematic Orbital Intro */
  function runIntro() {
    const intro = document.getElementById('introCurtain');
    const counter = document.getElementById('introCounter');
    if (!intro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (intro) intro.classList.add('is-done');
      return;
    }
    let val = 0;
    const timer = setInterval(() => {
      val = Math.min(100, val + 14);
      if (counter) counter.textContent = String(val).padStart(2, '0');
      if (val >= 100) {
        clearInterval(timer);
        setTimeout(() => intro.classList.add('is-done'), 160);
      }
    }, 75);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAllSections();
    runIntro();
    initBgCanvas();

    const hash = (window.location.hash || '').replace('#', '').toLowerCase();
    if (SECTIONS.includes(hash) && hash !== 'home') {
      setTimeout(() => scrollToSection(hash, true), 60);
    }

    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'heroCliForm') {
        e.preventDefault();
        const inp = document.getElementById('heroCliInput');
        if (!inp) return;
        const val = inp.value.trim();
        if (!val) return;
        inp.value = '';
        streamCliCommand(val, 'hero', false);
      }
    });

    document.addEventListener('click', (e) => {
      const scrollBtn = e.target.closest('[data-scroll-to]');
      if (scrollBtn) {
        e.preventDefault();
        scrollToSection(scrollBtn.dataset.scrollTo);
        return;
      }

      const langOpt = e.target.closest('[data-set-lang]');
      if (langOpt) {
        setLanguage(langOpt.dataset.setLang);
        return;
      }

      const cliOpen = e.target.closest('[data-open-cli]');
      if (cliOpen) { openCliModal(); return; }

      const heroCmd = e.target.closest('[data-hero-cmd]');
      if (heroCmd) { streamCliCommand(heroCmd.dataset.heroCmd, 'hero', true); return; }

      const cliPill = e.target.closest('[data-cli-cmd]');
      if (cliPill) { streamCliCommand(cliPill.dataset.cliCmd, 'modal', true); return; }

      const jMode = e.target.closest('[data-journey-mode]');
      if (jMode) { switchJourneyMode(jMode.dataset.journeyMode); return; }

      const fBtn = e.target.closest('[data-proj-filter]');
      if (fBtn) { switchProjectFilter(fBtn.dataset.projFilter); return; }

      const expBtn = e.target.closest('[data-exp-idx]');
      if (expBtn) { switchExperience(expBtn.dataset.expIdx); return; }

      const certSel = e.target.closest('[data-cert-select]');
      if (certSel) { switchCertificate(certSel.dataset.certSelect); return; }

      const certZoom = e.target.closest('[data-open-cert]');
      if (certZoom) { openCertModal(certZoom.dataset.openCert); return; }

      const projCard = e.target.closest('[data-project-id]');
      if (projCard) { openProjectModal(projCard.dataset.projectId); return; }

      if (e.target.closest('#btnCopyEmail')) {
        navigator.clipboard?.writeText(D.profile.email).catch(() => {});
        showToast(t().copiedToast);
      }
    });

    document.getElementById('btnOpenTerminal').addEventListener('click', openCliModal);
    document.getElementById('btnDrawerCli').addEventListener('click', openCliModal);
    document.getElementById('btnCloseCli').addEventListener('click', closeCliModal);
    document.getElementById('cliModal').addEventListener('click', (e) => { if (e.target.id === 'cliModal') closeCliModal(); });
    document.getElementById('cliForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('cliInput');
      const val = inp.value.trim();
      if (!val) return;
      inp.value = '';
      streamCliCommand(val, 'modal', false);
    });

    document.getElementById('btnTabMore').addEventListener('click', openDrawer);
    document.getElementById('btnCloseDrawer').addEventListener('click', closeDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
    document.getElementById('btnCloseModal').addEventListener('click', closeDetailModal);
    document.getElementById('detailModal').addEventListener('click', (e) => { if (e.target.id === 'detailModal') closeDetailModal(); });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (document.getElementById('cliModal').hidden) openCliModal();
        else closeCliModal();
        return;
      }
      if (e.key === 'Escape') {
        closeDetailModal();
        closeCliModal();
        closeDrawer();
      }
    });

    let scTimer = null;
    let spyQueued = false;
    const stage = document.getElementById('pageStage');
    if (stage) {
      stage.addEventListener('scroll', () => {
        stage.classList.add('is-scrolling');
        clearTimeout(scTimer);
        scTimer = setTimeout(() => stage.classList.remove('is-scrolling'), 900);
        if (!spyQueued) {
          spyQueued = true;
          requestAnimationFrame(() => {
            updateScrollSpy();
            spyQueued = false;
          });
        }
      }, { passive: true });
    }
  });
})();
