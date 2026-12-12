window.MarsTerminal = (function () {
  'use strict';

  const CAT_LABELS = {
    id: { cloud: 'CLOUD', web: 'WEB', automation: 'OTOMASI' },
    en: { cloud: 'CLOUD', web: 'WEB', automation: 'AUTOMATION' }
  };

  function execute(rawCmd, ctx) {
    const cmd = String(rawCmd || '').trim();
    const parts = cmd.toLowerCase().split(/\s+/);
    const root = parts[0] || '';
    const arg = parts.slice(1).join(' ');
    const D = window.MARS_DATA;
    const lang = ctx.getLang();
    const isId = lang === 'id';

    if (!cmd) return [];

    if (root === 'clear') {
      return { clear: true };
    }

    if (root === 'help') {
      return [
        { type: 'section', title: isId ? 'DAFTAR PERINTAH' : 'AVAILABLE COMMANDS', meta: 'id-vps' },
        { type: 'cmd', cmd: 'whoami', desc: isId ? 'Ringkasan profil & spesialisasi' : 'Engineer profile summary' },
        { type: 'cmd', cmd: 'edu', desc: isId ? 'Riwayat pendidikan & predikat Cum Laude' : 'Education & Cum Laude honors' },
        { type: 'cmd', cmd: 'ls projects', desc: isId ? 'Tampilkan seluruh 10 proyek produksi' : 'List all 10 production projects' },
        { type: 'cmd', cmd: 'cat <id>', desc: isId ? 'Detail & dampak proyek (mis. cat flowra)' : 'Inspect project & impact (e.g. cat flowra)' },
        { type: 'cmd', cmd: 'open <id>', desc: isId ? 'Buka modal studi kasus proyek' : 'Open project case-study modal' },
        { type: 'cmd', cmd: 'certs', desc: isId ? 'Lihat seluruh daftar sertifikasi terverifikasi' : 'List all verified certifications' },
        { type: 'cmd', cmd: 'stack', desc: isId ? 'Ringkasan ekosistem teknis utama' : 'Print core technical ecosystem' },
        { type: 'cmd', cmd: 'goto <sec>', desc: 'home | experience | projects | certs | stack | contact' },
        { type: 'cmd', cmd: 'lang <id|en>', desc: isId ? 'Ganti bahasa antarmuka' : 'Switch interface language' },
        { type: 'cmd', cmd: 'cv / contact', desc: isId ? 'Tautan unduh CV & kontak langsung' : 'Resume links & direct contact' },
        { type: 'cmd', cmd: 'clear', desc: isId ? 'Bersihkan layar terminal' : 'Clear terminal history' }
      ];
    }

    if (root === 'whoami') {
      return [
        { type: 'section', title: D.profile.name.toUpperCase(), meta: D.profile.handle },
        { type: 'kv', key: isId ? 'Peran' : 'Role', val: D.profile.role[lang], accent: 'brass' },
        { type: 'kv', key: isId ? 'Kampus' : 'Campus', val: D.profile.campus[lang] },
        { type: 'kv', key: isId ? 'Lokasi' : 'Region', val: D.profile.location },
        { type: 'kv', key: 'Email', val: D.profile.email, accent: 'link' },
        {
          type: 'kv',
          key: isId ? 'Fokus' : 'Focus',
          val: isId ? 'Infrastruktur Cloud · Keamanan Linux · Web Full-Stack' : 'Cloud Infrastructure · Linux Security · Full-Stack Web',
          accent: 'ok'
        }
      ];
    }

    if (root === 'edu' || root === 'education' || root === 'pendidikan') {
      return [
        { type: 'section', title: isId ? 'PENDIDIKAN & PRESTASI' : 'EDUCATION & HONORS', meta: 'GPA 3.74' },
        ...D.education.map(ed => ({
          type: 'item',
          badge: ed.num,
          id: ed.period,
          title: `${ed.institution} (${ed.degree[lang]})`,
          tag: ed.badge[lang]
        })),
        {
          type: 'muted',
          text: isId
            ? 'Sorotan: Bangkit Academy Graduate with Distinction & Top 50 Best Team Capstone.'
            : 'Highlight: Bangkit Academy Graduate with Distinction & Top 50 Best Team Capstone.'
        }
      ];
    }

    if (cmd.toLowerCase() === 'ls projects' || root === 'projects' || root === 'ls') {
      return [
        {
          type: 'section',
          title: isId ? 'PROYEK PRODUKSI' : 'PRODUCTION PROJECTS',
          meta: isId ? `${D.projects.length} proyek` : `${D.projects.length} items`
        },
        ...D.projects.map(p => ({
          type: 'item',
          badge: p.num,
          id: p.id,
          title: p.title,
          tag: (CAT_LABELS[lang] && CAT_LABELS[lang][p.category]) || p.category.toUpperCase()
        })),
        {
          type: 'muted',
          text: isId
            ? 'Tip: ketik "cat flowra" atau "open flowra" untuk melihat studi kasus.'
            : 'Tip: run "cat flowra" or "open flowra" to inspect a case study.'
        }
      ];
    }

    if (root === 'stack') {
      return [
        {
          type: 'section',
          title: isId ? 'EKOSISTEM TEKNIS' : 'TECHNICAL ECOSYSTEM',
          meta: isId ? '4 bidang' : '4 domains'
        },
        ...D.stack.map(s => ({
          type: 'stack',
          group: s.group[lang],
          tags: s.items.map(it => it.name)
        }))
      ];
    }

    if (root === 'certs' || root === 'certificates') {
      const allCerts = D.cliCertificates || D.certificates;
      const shortLabels = { 'ccna-ensa': 'CISCO', 'gcp-engineer': 'GCP', 'gcp-ml': 'GCP-ML', 'pcap-python': 'PYTHON' };
      return [
        {
          type: 'section',
          title: isId ? 'SEMUA SERTIFIKAT' : 'ALL CERTIFICATES',
          meta: isId ? `${allCerts.length} Terverifikasi` : `${allCerts.length} Verified`
        },
        ...allCerts.map(c => ({
          type: 'item',
          badge: c.num,
          id: c.code || shortLabels[c.id] || c.num,
          title: c.title[lang],
          tag: c.date[lang]
        })),
        {
          type: 'muted',
          text: isId
            ? 'Tip: ketik "goto certs" untuk melihat 4 pratinjau sertifikat pilihan & tautan LinkedIn.'
            : 'Tip: run "goto certs" to preview featured certificates & LinkedIn credentials.'
        }
      ];
    }

    if (root === 'cv') {
      return [
        { type: 'section', title: 'CURRICULUM VITAE', meta: 'PDF' },
        { type: 'kv', key: isId ? 'Inggris' : 'English', val: D.profile.cv.en, accent: 'link' },
        { type: 'kv', key: isId ? 'Indonesia' : 'Indonesian', val: D.profile.cv.id, accent: 'link' },
        {
          type: 'muted',
          text: isId
            ? 'Tip: jalankan "goto contact" untuk mengunduh langsung.'
            : 'Tip: run "goto contact" to download directly.'
        }
      ];
    }

    if (root === 'contact') {
      ctx.scrollToSection('contact');
      return [
        { type: 'ok', text: isId ? 'Menuju bagian 06 Kontak...' : 'Scrolling to 06 Contact...' },
        { type: 'kv', key: 'Email', val: D.profile.email, accent: 'link' },
        { type: 'kv', key: 'GitHub', val: 'github.com/Aku-Mars' },
        { type: 'kv', key: 'LinkedIn', val: 'linkedin.com/in/muhamad-arifin-syam' }
      ];
    }

    if (root === 'goto' && arg) {
      const map = {
        home: 'home', beranda: 'home', '1': 'home',
        experience: 'experience', pengalaman: 'experience', exp: 'experience', edu: 'experience', '2': 'experience',
        projects: 'projects', proyek: 'projects', '3': 'projects',
        certificates: 'certificates', certs: 'certificates', cert: 'certificates', sertifikat: 'certificates', '4': 'certificates',
        stack: 'stack', tech: 'stack', skills: 'stack', '5': 'stack',
        contact: 'contact', kontak: 'contact', cv: 'contact', '6': 'contact'
      };
      if (arg in map) {
        const target = map[arg];
        ctx.scrollToSection(target);
        return [{ type: 'ok', text: isId ? `Berpindah ke -> #${target}` : `Scrolled -> #${target}` }];
      }
      return [{
        type: 'err',
        text: isId
          ? `Bagian "${arg}" tidak ditemukan. Coba: home, experience, projects, certs, stack, contact`
          : `Section "${arg}" not found. Try: home, experience, projects, certs, stack, contact`
      }];
    }

    if (root === 'lang' && (arg === 'id' || arg === 'en')) {
      ctx.setLang(arg);
      return [{
        type: 'ok',
        text: arg === 'id' ? 'Bahasa diubah -> ID (Indonesia)' : 'Language switched -> EN (English)'
      }];
    }

    if (root === 'open' && arg) {
      const proj = D.projects.find(p => p.id === arg || p.title.toLowerCase().includes(arg));
      if (proj) {
        ctx.openProject(proj.id);
        return [{
          type: 'ok',
          text: isId ? `Membuka studi kasus -> ${proj.title}` : `Opening case study modal -> ${proj.title}`
        }];
      }
      return [{
        type: 'err',
        text: isId
          ? `Proyek "${arg}" tidak ditemukan. Jalankan "ls projects" untuk melihat daftar ID.`
          : `Project "${arg}" not found. Run "ls projects" to view valid IDs.`
      }];
    }

    if (root === 'cat' && arg) {
      const proj = D.projects.find(p => p.id === arg || p.title.toLowerCase().includes(arg));
      if (proj) {
        const catLbl = (CAT_LABELS[lang] && CAT_LABELS[lang][proj.category]) || proj.category.toUpperCase();
        return [
          { type: 'section', title: proj.title.toUpperCase(), meta: catLbl },
          { type: 'kv', key: isId ? 'Ringkas' : 'Summary', val: proj.summary[lang] },
          { type: 'kv', key: isId ? 'Solusi' : 'Solution', val: proj.solution[lang] },
          { type: 'kv', key: isId ? 'Dampak' : 'Impact', val: proj.impact[lang], accent: 'ok' },
          { type: 'kv', key: 'Stack', val: proj.stack.join(' · '), accent: 'brass' },
          {
            type: 'muted',
            text: isId
              ? `Jalankan "open ${proj.id}" untuk melihat detail lengkap & tautan.`
              : `Run "open ${proj.id}" to inspect full case study & links.`
          }
        ];
      }
      const cert = D.certificates.find(c => c.id === arg || c.title.en.toLowerCase().includes(arg) || c.title.id.toLowerCase().includes(arg));
      if (cert) {
        return [
          { type: 'section', title: cert.title[lang].toUpperCase(), meta: cert.date[lang] },
          { type: 'kv', key: isId ? 'Penerbit' : 'Issuer', val: cert.issuer, accent: 'brass' },
          { type: 'kv', key: 'ID', val: cert.credentialId, accent: 'link' },
          { type: 'kv', key: isId ? 'Cakupan' : 'Scope', val: cert.summary[lang] }
        ];
      }
      return [{
        type: 'err',
        text: isId
          ? `Entri "${arg}" tidak ditemukan. Coba "cat flowra", "cat nugasin", atau "cat ccna".`
          : `Entry "${arg}" not found. Try "cat flowra", "cat nugasin", or "cat ccna".`
      }];
    }

    return [{
      type: 'err',
      text: isId
        ? `Perintah "${cmd}" tidak dikenali. Ketik "help" untuk daftar perintah.`
        : `Unknown command "${cmd}". Type "help" for available commands.`
    }];
  }

  return { execute };
})();
