(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  let lang = localStorage.getItem('mars_portfolio_lang') || 'id';
  let filter = 'featured';
  let showAllProjects = false;

  const I18N = {
    id: {
      nav: {
        profil: 'Profil',
        pengalaman: 'Pengalaman',
        proyek: 'Proyek',
        sertifikat: 'Sertifikat',
        tech: 'Tech',
        kontak: 'Kontak'
      },
      heroCtaWork: 'Lihat Proyek',
      heroCtaCv: 'Unduh CV',
      asideCampus: 'Kampus',
      asideFocus: 'Fokus',
      asideFocusVal: 'Cloud, Security & Web',
      asideLocation: 'Lokasi',
      asideEmail: 'Email',
      expKicker: '01 / Rekam Jejak',
      expTitle: 'Pengalaman',
      expSub: 'Perjalanan dalam rekayasa cloud, pengembangan backend, dan operasional sistem produksi.',
      projKicker: '02 / Karya Pilihan',
      projTitle: 'Proyek & Studi Kasus',
      projSub: 'Klik salah satu kartu untuk melihat tantangan teknis, arsitektur solusi, dan tautan aplikasi.',
      filters: { featured: 'Unggulan', all: 'Semua', cloud: 'Cloud & Security', web: 'Web', automation: 'Otomasi' },
      showMore: 'Tampilkan Semua Proyek',
      showLess: 'Tampilkan Ringkas',
      certKicker: '03 / Kredensial',
      certTitle: 'Sertifikat & Pelatihan',
      certSub: 'Klik sertifikat untuk memperbesar pratinjau dokumen.',
      certViewAll: 'Lihat Semua di LinkedIn',
      techKicker: '04 / Ekosistem Teknis',
      techTitle: 'Tech & Tools',
      techSub: 'Perangkat, bahasa, dan infrastruktur yang digunakan sehari-hari.',
      contactKicker: '05 / Korespondensi & CV',
      contactTitle: 'Kontak & Dokumen CV',
      contactSub: 'Terbuka untuk diskusi proyek cloud engineering, backend API, dan pengembangan web full-stack.',
      cvTitle: 'Unduh Curriculum Vitae',
      cvDesc: 'Dokumen ringkas berisi pengalaman kerja, proyek produksi, sertifikasi, dan kompetensi teknis.',
      cvBtnEn: 'Unduh CV (English)',
      cvBtnId: 'Unduh CV (Indonesia)',
      modalProblem: 'Tantangan Teknis',
      modalSolution: 'Pendekatan Arsitektur',
      drawerTitle: 'Navigasi'
    },
    en: {
      nav: {
        profil: 'Profile',
        pengalaman: 'Experience',
        proyek: 'Projects',
        sertifikat: 'Certificates',
        tech: 'Tech',
        kontak: 'Contact'
      },
      heroCtaWork: 'View Projects',
      heroCtaCv: 'Download CV',
      asideCampus: 'University',
      asideFocus: 'Focus',
      asideFocusVal: 'Cloud, Security & Web',
      asideLocation: 'Location',
      asideEmail: 'Email',
      expKicker: '01 / Track Record',
      expTitle: 'Experience',
      expSub: 'Journey across cloud engineering, back-end development, and production server operations.',
      projKicker: '02 / Selected Work',
      projTitle: 'Projects & Case Studies',
      projSub: 'Select any card to inspect the technical challenge, architecture approach, and live links.',
      filters: { featured: 'Featured', all: 'All', cloud: 'Cloud & Security', web: 'Web', automation: 'Automation' },
      showMore: 'Show All Projects',
      showLess: 'Show Less',
      certKicker: '03 / Credentials',
      certTitle: 'Certificates & Training',
      certSub: 'Select any certificate card to view a larger preview.',
      certViewAll: 'View All on LinkedIn',
      techKicker: '04 / Technical Stack',
      techTitle: 'Tech & Tools',
      techSub: 'Core frameworks, databases, cloud platforms, and tooling used in daily production.',
      contactKicker: '05 / Contact & Resume',
      contactTitle: 'Contact & Curriculum Vitae',
      contactSub: 'Open to technical discussions on cloud engineering, back-end APIs, and full-stack web delivery.',
      cvTitle: 'Download Curriculum Vitae',
      cvDesc: 'Concise resume detailing engineering experience, production systems, certifications, and stack.',
      cvBtnEn: 'Download CV (English)',
      cvBtnId: 'Download CV (Indonesian)',
      modalProblem: 'Technical Challenge',
      modalSolution: 'Architecture Approach',
      drawerTitle: 'Navigation'
    }
  };

  function esc(v) {
    return String(v || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function t() {
    return I18N[lang] || I18N.id;
  }

  function renderNavAndLabels() {
    const tr = t();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n-nav]').forEach(el => {
      const key = el.dataset.i18nNav;
      if (tr.nav[key]) el.textContent = tr.nav[key];
    });
    const langBtn = document.getElementById('btnLangToggle');
    if (langBtn) langBtn.textContent = lang === 'id' ? 'EN' : 'ID';
    const drawerTitle = document.getElementById('drawerTitle');
    if (drawerTitle) drawerTitle.textContent = tr.drawerTitle;
  }

  function getFilteredProjects() {
    if (filter === 'featured') {
      return showAllProjects ? DATA.projects : DATA.projects.filter(p => p.featured);
    }
    if (filter === 'all') return DATA.projects;
    return DATA.projects.filter(p => p.category === filter);
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projectsBento');
    const toggleBtn = document.getElementById('btnToggleProjects');
    if (!grid) return;

    const list = getFilteredProjects();
    grid.innerHTML = list.map((p, idx) => {
      const isWide = (idx === 0 || (list.length >= 4 && idx === 3));
      return `
        <button type="button" class="bento-card${isWide ? ' is-wide' : ''}" data-project-id="${esc(p.id)}">
          <div class="bento-thumb-wrap">
            <img class="bento-thumb" src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" width="800" height="450">
          </div>
          <div class="bento-body">
            <div>
              <span class="mono kicker" style="margin-bottom:0.25rem;">${esc(p.num)} / ${esc(p.category.toUpperCase())}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.summary[lang])}</p>
            </div>
            <div class="chips">
              ${p.stack.map(s => `<span class="mono chip">${esc(s)}</span>`).join('')}
            </div>
          </div>
        </button>
      `;
    }).join('');

    if (toggleBtn) {
      if (filter === 'featured') {
        toggleBtn.hidden = false;
        toggleBtn.textContent = showAllProjects ? t().showLess : t().showMore;
      } else {
        toggleBtn.hidden = true;
      }
    }
  }

  function renderMain() {
    const tr = t();
    const p = DATA.profile;

    const expHtml = DATA.experience.map((e, i) => `
      <article class="card">
        <span class="mono kicker" style="margin-bottom:0.35rem;">0${i + 1} / ${esc(e.period[lang])}</span>
        <h3>${esc(e.title)}</h3>
        <p class="card-org">${esc(e.org)}</p>
        <ul class="exp-list">
          ${e.points[lang].map(pt => `<li>${esc(pt)}</li>`).join('')}
        </ul>
      </article>
    `).join('');

    const filterKeys = ['featured', 'all', 'cloud', 'web', 'automation'];
    const filtersHtml = filterKeys.map(k => `
      <button type="button" class="filter-btn${filter === k ? ' is-active' : ''}" data-filter="${k}">${esc(tr.filters[k])}</button>
    `).join('');

    const certsHtml = DATA.certificates.map((c, idx) => `
      <button type="button" class="cert-card" data-cert-idx="${idx}">
        <div class="cert-img-wrap">
          <img class="cert-img" src="${esc(c.image)}" alt="${esc(c.title[lang])}" loading="lazy" width="640" height="440">
        </div>
        <p class="cert-caption mono">${esc(c.title[lang])}</p>
      </button>
    `).join('');

    const stackHtml = DATA.stack.map(s => `
      <div class="card">
        <h3>${esc(s.group)}</h3>
        <p class="mono" style="font-size:0.84rem;color:var(--muted);margin:0;">${esc(s.items)}</p>
      </div>
    `).join('');

    const socialsHtml = p.socials.map(s => `
      <a class="btn-secondary" href="${esc(s.url)}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${esc(s.label)}</a>
    `).join('');

    document.getElementById('portfolioMain').innerHTML = `
      <section class="hero-sec" id="profil">
        <div class="hero-grid">
          <div>
            <span class="mono kicker">${esc(p.role[lang])}</span>
            <h1 class="hero-title">${esc(p.headline[lang])}</h1>
            <p class="hero-lead">${esc(p.bio[lang])}</p>
            <div class="btn-row">
              <a href="#proyek" class="btn-primary">${esc(tr.heroCtaWork)}</a>
              <a href="#kontak" class="btn-secondary">${esc(tr.heroCtaCv)}</a>
            </div>
          </div>
          <aside class="aside-box" aria-label="Profile Summary">
            <div class="aside-profile">
              <img class="aside-avatar" src="${esc(p.avatar)}" alt="${esc(p.name)}" width="52" height="52">
              <div>
                <strong>${esc(p.name)}</strong>
                <div class="mono" style="font-size:0.78rem;color:var(--muted);">${esc(p.campus[lang])}</div>
              </div>
            </div>
            <div class="aside-row"><span>${esc(tr.asideFocus)}</span><strong>${esc(tr.asideFocusVal)}</strong></div>
            <div class="aside-row"><span>${esc(tr.asideLocation)}</span><span>${esc(p.location)}</span></div>
            <div class="aside-row"><span>${esc(tr.asideEmail)}</span><span class="mono">${esc(p.email)}</span></div>
          </aside>
        </div>
      </section>

      <section class="sec" id="pengalaman">
        <div class="sec-head">
          <div>
            <span class="mono kicker">${esc(tr.expKicker)}</span>
            <h2 class="sec-title">${esc(tr.expTitle)}</h2>
            <p class="sec-sub">${esc(tr.expSub)}</p>
          </div>
        </div>
        <div class="three-col">${expHtml}</div>
      </section>

      <section class="sec" id="proyek">
        <div class="sec-head">
          <div>
            <span class="mono kicker">${esc(tr.projKicker)}</span>
            <h2 class="sec-title">${esc(tr.projTitle)}</h2>
            <p class="sec-sub">${esc(tr.projSub)}</p>
          </div>
          <div class="filter-row" role="tablist" aria-label="Filter projects">${filtersHtml}</div>
        </div>
        <div id="projectsBento" class="bento"></div>
        <div class="bento-more">
          <button type="button" id="btnToggleProjects" class="btn-secondary"></button>
        </div>
      </section>

      <section class="sec" id="sertifikat">
        <div class="sec-head">
          <div>
            <span class="mono kicker">${esc(tr.certKicker)}</span>
            <h2 class="sec-title">${esc(tr.certTitle)}</h2>
            <p class="sec-sub">${esc(tr.certSub)}</p>
          </div>
          <a href="https://www.linkedin.com/in/muhamad-arifin-syam/details/certifications/" target="_blank" rel="noopener noreferrer" class="btn-secondary">${esc(tr.certViewAll)}</a>
        </div>
        <div class="two-col">${certsHtml}</div>
      </section>

      <section class="sec" id="tech">
        <div class="sec-head">
          <div>
            <span class="mono kicker">${esc(tr.techKicker)}</span>
            <h2 class="sec-title">${esc(tr.techTitle)}</h2>
            <p class="sec-sub">${esc(tr.techSub)}</p>
          </div>
        </div>
        <div class="two-col">${stackHtml}</div>
      </section>

      <section class="sec" id="kontak">
        <div class="sec-head">
          <div>
            <span class="mono kicker">${esc(tr.contactKicker)}</span>
            <h2 class="sec-title">${esc(tr.contactTitle)}</h2>
            <p class="sec-sub">${esc(tr.contactSub)}</p>
          </div>
        </div>
        <div class="contact-grid">
          <div class="card">
            <h3>${esc(p.name)}</h3>
            <p style="color:var(--muted);margin:0 0 0.75rem;">${esc(p.campus[lang])}</p>
            <p class="mono" style="font-size:0.86rem;margin:0;">${esc(p.email)}</p>
            <div class="social-links">${socialsHtml}</div>
          </div>
          <div class="card">
            <h3>${esc(tr.cvTitle)}</h3>
            <p style="color:var(--muted);font-size:0.9rem;margin:0 0 1.15rem;">${esc(tr.cvDesc)}</p>
            <div class="btn-row">
              <a href="${esc(p.cv.en)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${esc(tr.cvBtnEn)}</a>
              <a href="${esc(p.cv.id)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${esc(tr.cvBtnId)}</a>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProjectsGrid();
    renderNavAndLabels();
  }

  function openProjectModal(id) {
    const proj = DATA.projects.find(x => x.id === id);
    if (!proj) return;
    const tr = t();
    document.getElementById('modalTag').textContent = `${proj.num} / ${proj.category.toUpperCase()}`;
    document.getElementById('modalTitle').textContent = proj.title;
    const img = document.getElementById('modalImage');
    img.src = proj.image;
    img.alt = proj.title;
    img.hidden = false;
    document.getElementById('modalSummary').textContent = proj.summary[lang];
    document.getElementById('modalGrid').hidden = false;
    document.getElementById('modalProblemLabel').textContent = tr.modalProblem;
    document.getElementById('modalSolutionLabel').textContent = tr.modalSolution;
    document.getElementById('modalProblem').textContent = proj.problem[lang];
    document.getElementById('modalSolution').textContent = proj.solution[lang];
    document.getElementById('modalStack').innerHTML = proj.stack.map(s => `<span class="mono chip">${esc(s)}</span>`).join('');
    document.getElementById('modalLinks').innerHTML = (proj.links || []).map(l => `
      <a href="${esc(l.url)}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn-primary">${esc(l.label[lang])}</a>
    `).join('');

    const m = document.getElementById('detailModal');
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
  }

  function openCertModal(idx) {
    const cert = DATA.certificates[Number(idx)];
    if (!cert) return;
    document.getElementById('modalTag').textContent = 'CERTIFICATE';
    document.getElementById('modalTitle').textContent = cert.title[lang];
    const img = document.getElementById('modalImage');
    img.src = cert.image;
    img.alt = cert.title[lang];
    img.hidden = false;
    document.getElementById('modalSummary').textContent = '';
    document.getElementById('modalGrid').hidden = true;
    document.getElementById('modalStack').innerHTML = '';
    document.getElementById('modalLinks').innerHTML = '';

    const m = document.getElementById('detailModal');
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const m = document.getElementById('detailModal');
    m.hidden = true;
    m.setAttribute('aria-hidden', 'true');
  }

  function openDrawer() {
    document.getElementById('drawerBackdrop').hidden = false;
    document.getElementById('mobileDrawer').classList.add('is-open');
    document.getElementById('mobileDrawer').setAttribute('aria-hidden', 'false');
    document.getElementById('btnMobileMenu').setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    document.getElementById('drawerBackdrop').hidden = true;
    document.getElementById('mobileDrawer').classList.remove('is-open');
    document.getElementById('mobileDrawer').setAttribute('aria-hidden', 'true');
    document.getElementById('btnMobileMenu').setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderMain();

    document.addEventListener('click', (e) => {
      const fBtn = e.target.closest('[data-filter]');
      if (fBtn) {
        filter = fBtn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(el => {
          el.classList.toggle('is-active', el.dataset.filter === filter);
        });
        renderProjectsGrid();
        return;
      }

      if (e.target.closest('#btnToggleProjects')) {
        showAllProjects = !showAllProjects;
        renderProjectsGrid();
        return;
      }

      const projCard = e.target.closest('[data-project-id]');
      if (projCard) {
        openProjectModal(projCard.dataset.projectId);
        return;
      }

      const certCard = e.target.closest('[data-cert-idx]');
      if (certCard) {
        openCertModal(certCard.dataset.certIdx);
        return;
      }

      if (e.target.closest('.drawer-link')) {
        closeDrawer();
      }
    });

    document.getElementById('btnLangToggle').addEventListener('click', () => {
      lang = lang === 'id' ? 'en' : 'id';
      localStorage.setItem('mars_portfolio_lang', lang);
      renderMain();
    });

    document.getElementById('btnMobileMenu').addEventListener('click', openDrawer);
    document.getElementById('btnCloseDrawer').addEventListener('click', closeDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
    document.getElementById('btnCloseModal').addEventListener('click', closeModal);
    document.getElementById('detailModal').addEventListener('click', (e) => {
      if (e.target.id === 'detailModal') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
      }
    });

    let scrollTimer = null;
    window.addEventListener('scroll', () => {
      document.documentElement.classList.add('is-scrolling');
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling');
      }, 900);
    }, { passive: true });
  });
})();
