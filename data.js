/* ==========================================================================
   PORTFOLIO & LAUNCHPAD DATA (Bilingual EN / ID)
   Single source of truth for index.html (Web + Print CV) and analytics.html.

   HOW TO EXPAND PAST PROJECTS (e.g., Shopee, eDOT, Blue Bird, TaniHub):
   See docs/EXPAND-PROJECTS-PROMPT.md for a ready-to-paste prompt for Claude.
   Add new objects to PORTFOLIO_DATA.caseStudies (auto-populates company &
   domain filters on web, and includes items with printHighlight: true in PDF).
   ========================================================================== */

window.ANALYTICS_CONFIG = {
  githubUser: 'bagustyo92',
  trackedRepos: [
    {
      repo: 'agent-notch',
      name: 'AgentNotch',
      liveUrl: 'https://github.com/bagustyo92/agent-notch/releases/latest',
      category: { en: 'macOS App', id: 'Aplikasi macOS' }
    },
    {
      repo: 'waink-web',
      name: 'WAiNK Web',
      liveUrl: 'https://waink-web.vercel.app',
      category: { en: 'AR Car Scanner PWA', id: 'PWA Scanner Mobil AR' }
    },
    {
      repo: 'waink-api',
      name: 'WAiNK API',
      liveUrl: 'https://waink-api.vercel.app',
      category: { en: 'Serverless Vision API', id: 'API Vision Serverless' }
    },
    {
      repo: 'kiddoplay',
      name: 'KiddoPlay',
      liveUrl: 'https://bagustyo92.github.io/kiddoplay/',
      category: { en: 'Offline Kids PWA', id: 'PWA Game Anak Offline' }
    },
    {
      repo: 'house-airflow-3d',
      name: 'House Airflow 3D',
      liveUrl: 'https://bagustyo92.github.io/house-airflow-3d/',
      category: { en: '3D Thermal Simulator', id: 'Simulator Termal 3D' }
    },
    {
      repo: 'bagustyo92.github.io',
      name: 'Portfolio & Launchpad',
      liveUrl: 'https://bagustyo92.github.io/',
      category: { en: 'Homepage & CV', id: 'Beranda & CV' }
    }
  ],
  /* Leave empty until a real collector (e.g. Vercel + Upstash Redis or
     Cloudflare Worker) is deployed. When empty, analytics.html displays
     honest "Coming soon" panels instead of placeholder figures. */
  collectorEndpoint: ''
};

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Bagus Prasetyo',
    initials: 'BP',
    email: 'bagustyo92@gmail.com',
    location: 'Jakarta, Indonesia',
    website: 'https://bagustyo92.github.io',
    socials: [
      {
        id: 'email',
        label: { en: 'Email', id: 'Email' },
        handle: 'bagustyo92@gmail.com',
        href: 'mailto:bagustyo92@gmail.com',
        action: { en: 'Send email', id: 'Kirim email' }
      },
      {
        id: 'linkedin',
        label: { en: 'LinkedIn', id: 'LinkedIn' },
        handle: 'linkedin.com/in/bagus-prasetyo',
        href: 'https://www.linkedin.com/in/bagus-prasetyo-697476131/',
        action: { en: 'Open profile', id: 'Buka profil' }
      },
      {
        id: 'github',
        label: { en: 'GitHub', id: 'GitHub' },
        handle: '@bagustyo92',
        href: 'https://github.com/bagustyo92',
        action: { en: 'View repos', id: 'Lihat repo' }
      },
      {
        id: 'instagram',
        label: { en: 'Instagram', id: 'Instagram' },
        handle: '@bagusptyo',
        href: 'https://instagram.com/bagusptyo',
        action: { en: 'Open profile', id: 'Buka profil' }
      }
    ]
  },

  ui: {
    en: {
      pageTitle: 'Bagus Prasetyo | Software Engineer, Systems & AI Builder',
      pageDesc: 'Software engineer with 8+ years in system design and platform reliability, shipping solo products across Swift, WebGL AR, and 3D web with AI-assisted workflows.',
      skipToContent: 'Skip to main content',
      nav: {
        launchpad: 'Launchpad',
        story: 'Experience',
        systems: 'Systems Work',
        capabilities: 'Capabilities',
        contact: 'Contact',
        analytics: 'Analytics',
        menu: 'Menu',
        closeMenu: 'Close',
        pdf: 'CV PDF',
        themeLabel: 'Toggle light and dark theme'
      },
      hero: {
        kicker: 'Jakarta, Indonesia · 8+ years shipping production systems',
        titleBefore: 'Systems craft, ',
        titleAccent: 'multiplied',
        titleAfter: ' by AI.',
        lead: 'The strict line between backend and frontend matters less now than engineering judgment, system design, and knowing how to turn AI into real shipped software. After eight years building embedded kiosks, cross-border logistics, fintech APIs, and Mekari Talenta, I pair production discipline with AI-assisted execution to build complete products solo.',
        deckLabel: 'Start here',
        ctaPdf: 'Export CV (PDF)',
        ctaApps: 'Try 4 live apps',
        ctaAnalytics: 'Live analytics',
        deckNote: 'Export CV prints a focused executive resume in your active language (EN or ID), omitting web-only extras.',
        anchors: [
          {
            value: '2017 - 2026',
            label: 'Embedded hardware, 3PL logistics, fintech payments, and HR platforms at scale.'
          },
          {
            value: '4 Live Products',
            label: 'Native macOS Swift, WebGL AR car scanner, 13-game offline PWA, and 3D simulator.'
          },
          {
            value: 'Systems First',
            label: 'Auth boundaries, caching, constant memory, privacy, and observable production deploys.'
          }
        ]
      },
      launchpad: {
        chapter: '01 / Live Project Launchpad',
        title: 'Built with AI, held to production standards',
        intro: 'AI compresses cross-stack syntax, not architecture. Every project below is live to try and carries real constraints: read-only macOS efficiency, Redis caching and rate limits, zero-photo privacy, or 100% offline play.',
        tablistLabel: 'Select a live personal project to preview',
        craftLabel: 'Engineering bar:',
        primaryRepo: 'GitHub Repo',
        copyBrew: 'Copy command',
        copiedBrew: 'Copied'
      },
      story: {
        chapter: '02 / Career Storyline',
        title: 'Eight years of trade-offs behind the speed',
        intro: 'Using AI well depends on knowing what breaks in production. My career moved from physical hardware to high-volume platforms, and now to AI-multiplied delivery across any stack the problem asks for.',
        currentlyLabel: 'Active focus',
        currently: [
          'Building <strong>Knowledge Base &amp; Encyclopedia</strong> and device-integration migrations on <strong>Mekari Talenta</strong>.',
          'Iterating on <strong>AgentNotch</strong>, <strong>WAiNK</strong>, and personal 3D/PWA tools using agentic engineering workflows.',
          'Documenting past system-design work across Shopee, eDOT, and Blue Bird into this portfolio.'
        ]
      },
      systems: {
        chapter: '03 / Selected Systems Work',
        title: 'Production problems and how I solved them',
        intro: 'Deep dives into architecture, security, memory efficiency, and developer tooling from live production platforms. Filter by company or focus area.',
        filterAll: 'All work',
        problem: 'Problem',
        approach: 'Approach',
        outcome: 'Outcome',
        emptyFilter: 'No case studies match this filter yet.'
      },
      capabilities: {
        chapter: '04 / Capabilities & Problem Solving',
        title: 'How I approach engineering',
        intro: 'Titles and frameworks rotate quickly. These four pillars capture what transfers across every codebase and team I join.',
        eduLabel: 'Education & Certification',
        eduValue: 'B.Eng. Computer Engineering, Universitas Brawijaya (2014 - 2018) · Google Cloud Certified'
      },
      contact: {
        chapter: '05 / Contact',
        lead: 'Let us talk about systems, product engineering, or roles.',
        sub: 'Open to senior, staff, and tech-lead engineering conversations where system design depth and fast AI-assisted delivery both matter.',
        copyEmail: 'Copy email',
        copiedEmail: 'Email copied',
        openAnalytics: 'Inspect live analytics'
      },
      footer: {
        analytics: 'Analytics',
        prevTheme: 'Previous theme',
        legacyTheme: 'Legacy theme'
      },
      cv: {
        role: 'Software Engineer | System Design, Platform Reliability & AI-Assisted Builder',
        summaryTitle: 'Profile Summary',
        summary: 'Software engineer with 8+ years shipping production systems across HR platforms (Mekari Talenta), cross-border logistics (Shopee), fintech payments, and embedded hardware (Bukalapak). Combines backend architecture, security, and observability rigor with AI-assisted workflows to ship full products end to end across Go, TypeScript, Swift, and web platforms.',
        expTitle: 'Work Experience',
        systemsTitle: 'Selected Production Systems',
        projectsTitle: 'Shipped Personal Projects (AI-Assisted)',
        capTitle: 'Core Capabilities & Technical Stack',
        eduTitle: 'Education & Certification'
      }
    },

    id: {
      pageTitle: 'Bagus Prasetyo | Software Engineer, Sistem & Builder Berbasis AI',
      pageDesc: 'Software engineer dengan 8+ tahun pengalaman system design dan reliabilitas platform, membangun produk lintas Swift, WebGL AR, dan web 3D secara solo dengan workflow AI.',
      skipToContent: 'Langsung ke konten utama',
      nav: {
        launchpad: 'Proyek Live',
        story: 'Pengalaman',
        systems: 'Studi Kasus',
        capabilities: 'Kapabilitas',
        contact: 'Kontak',
        analytics: 'Analitik',
        menu: 'Menu',
        closeMenu: 'Tutup',
        pdf: 'CV PDF',
        themeLabel: 'Ganti tema terang dan gelap'
      },
      hero: {
        kicker: 'Jakarta, Indonesia · 8+ tahun membangun sistem produksi',
        titleBefore: 'Jam terbang sistem, ',
        titleAccent: 'dilipatgandakan',
        titleAfter: ' AI.',
        lead: 'Batas kaku antara backend dan frontend kini makin tipis. Yang menentukan adalah jam terbang problem solving, ketajaman system design, dan cara memanfaatkan AI menjadi produk nyata yang siap pakai. Berbekal 8+ tahun membangun kiosk embedded, logistik lintas negara, payment API, hingga Mekari Talenta, saya memadukan standar produksi dengan eksekusi berbantuan AI untuk merilis produk utuh secara mandiri.',
        deckLabel: 'Mulai dari sini',
        ctaPdf: 'Unduh CV (PDF)',
        ctaApps: 'Coba 4 aplikasi live',
        ctaAnalytics: 'Lihat analitik',
        deckNote: 'Unduh CV otomatis mencetak ringkasan poin penting dalam bahasa yang sedang aktif (ID atau EN), tanpa elemen web yang tidak perlu.',
        anchors: [
          {
            value: '2017 - 2026',
            label: 'Perjalanan dari hardware embedded, logistik 3PL, fintech payment, hingga platform HR berskala besar.'
          },
          {
            value: '4 Produk Live',
            label: 'Aplikasi native macOS Swift, scanner mobil AR WebGL, PWA 13 game offline, dan simulator 3D.'
          },
          {
            value: 'Berbasis Sistem',
            label: 'Tetap disiplin di keamanan auth, caching, efisiensi memori, privasi data, dan reliabilitas deploy.'
          }
        ]
      },
      launchpad: {
        chapter: '01 / Launchpad Proyek Live',
        title: 'Dibangun bersama AI, dijaga standar produksi',
        intro: 'AI mempercepat eksekusi lintas stack, bukan menggantikan arsitektur. Keempat proyek di bawah bisa langsung Anda coba, masing-masing dibangun dengan batasan teknis nyata: efisiensi CPU macOS, Redis caching dan rate limit, privasi tanpa simpan foto, hingga mode offline penuh.',
        tablistLabel: 'Pilih proyek personal live untuk pratinjau',
        craftLabel: 'Standar rekayasa:',
        primaryRepo: 'Repo GitHub',
        copyBrew: 'Salin perintah',
        copiedBrew: 'Tersalin'
      },
      story: {
        chapter: '02 / Perjalanan Karier',
        title: 'Delapan tahun jam terbang di balik kecepatan eksekusi',
        intro: 'Memakai AI secara efektif butuh kepekaan soal apa yang rawan gagal di produksi. Perjalanan saya dimulai dari perangkat keras fisik, naik ke sistem berskala besar, hingga sekarang mengeksekusi produk lintas stack dengan bantuan AI.',
        currentlyLabel: 'Fokus saat ini',
        currently: [
          'Mengembangkan <strong>Knowledge Base &amp; Encyclopedia</strong> serta migrasi integrasi perangkat di <strong>Mekari Talenta</strong>.',
          'Mengembangkan <strong>AgentNotch</strong>, <strong>WAiNK</strong>, dan aplikasi 3D/PWA personal dengan workflow agentic engineering.',
          'Menyusun dokumentasi studi kasus sistem dari pengalaman sebelumnya di Shopee, eDOT, dan Blue Bird.'
        ]
      },
      systems: {
        chapter: '03 / Studi Kasus Sistem',
        title: 'Masalah produksi dan cara menyelesaikannya',
        intro: 'Ringkasan kerja nyata pada arsitektur, keamanan, efisiensi memori, dan tooling developer di sistem produksi. Filter berdasarkan perusahaan atau domain masalah.',
        filterAll: 'Semua studi kasus',
        problem: 'Masalah',
        approach: 'Pendekatan',
        outcome: 'Hasil',
        emptyFilter: 'Belum ada studi kasus untuk filter ini.'
      },
      capabilities: {
        chapter: '04 / Kapabilitas & Problem Solving',
        title: 'Cara saya memecahkan masalah rekayasa',
        intro: 'Framework dan label peran cepat berubah. Empat fondasi ini yang terus saya bawa di setiap codebase dan tim.',
        eduLabel: 'Pendidikan & Sertifikasi',
        eduValue: 'S.T. Teknik Komputer, Universitas Brawijaya (2014 - 2018) · Tersertifikasi Google Cloud'
      },
      contact: {
        chapter: '05 / Kontak',
        lead: 'Mari berdiskusi soal sistem, produk, atau peluang peran.',
        sub: 'Terbuka untuk diskusi peran senior, staff, atau tech lead yang membutuhkan kedalaman arsitektur sistem sekaligus kecepatan delivery berbantuan AI.',
        copyEmail: 'Salin email',
        copiedEmail: 'Email tersalin',
        openAnalytics: 'Lihat analitik live'
      },
      footer: {
        analytics: 'Analitik',
        prevTheme: 'Tema sebelumnya',
        legacyTheme: 'Tema lama'
      },
      cv: {
        role: 'Software Engineer | System Design, Reliabilitas Platform & Builder Berbasis AI',
        summaryTitle: 'Ringkasan Profil',
        summary: 'Software engineer dengan 8+ tahun pengalaman membangun sistem produksi di platform HR (Mekari Talenta), logistik lintas negara (Shopee), pembayaran fintech, dan perangkat embedded (Bukalapak). Memadukan ketajaman arsitektur, keamanan, dan observabilitas dengan workflow berbasis AI untuk merilis produk utuh secara mandiri di Go, TypeScript, Swift, dan web.',
        expTitle: 'Pengalaman Kerja',
        systemsTitle: 'Sorotan Sistem Produksi',
        projectsTitle: 'Proyek Personal Live (Berbantuan AI)',
        capTitle: 'Kapabilitas Utama & Stack Teknis',
        eduTitle: 'Pendidikan & Sertifikasi'
      }
    }
  },

  /* ── 4 Shipped Personal Projects (Interactive Launchpad) ── */
  personalProjects: [
    {
      id: 'agent-notch',
      index: '01',
      name: 'AgentNotch',
      kind: { en: 'macOS App', id: 'Aplikasi macOS' },
      badge: 'Swift · macOS 15+ · v0.7.1',
      tagline: {
        en: 'Native Mac notch and menu bar monitor for running Claude Code sessions',
        id: 'Monitor native di notch & menu bar Mac untuk sesi Claude Code aktif'
      },
      summary: {
        en: 'Tracks every active Claude Code session and nested subagent tree right inside the MacBook notch and menu bar. Strictly read-only: installs no hooks, makes zero background network calls, and lets you click any row to jump straight to that session.',
        id: 'Memantau semua sesi Claude Code aktif beserta pohon subagent langsung dari notch dan menu bar MacBook. Sepenuhnya read-only: tanpa pasang hook, tanpa panggilan jaringan latar belakang, dan cukup klik baris untuk langsung lompat ke sesi terkait.'
      },
      craftNote: {
        en: 'Moved animations to Core Animation so idle motion runs near 0% CPU (cut down from 24% in v0.5.0), packaged with a signed DMG release pipeline and custom Homebrew tap.',
        id: 'Animasi dipindah ke Core Animation sehingga berjalan mendekati 0% CPU (turun dari 24% di v0.5.0), didistribusikan lewat rilis DMG otomatis dan Homebrew tap sendiri.'
      },
      printLine: {
        en: 'Native macOS 15+ Swift notch & menu bar monitor for Claude Code sessions and subagents (read-only, Core Animation near 0% CPU, Homebrew Cask).',
        id: 'Monitor native macOS 15+ (Swift) di notch & menu bar untuk sesi dan subagent Claude Code (read-only, Core Animation ~0% CPU, Homebrew Cask).'
      },
      tech: ['Swift', 'AppKit / Core Animation', 'macOS 15+', 'Homebrew Cask'],
      brewCmd: 'brew install --cask bagustyo92/tap/agent-notch',
      primaryAction: {
        label: { en: 'Download Release (v0.7.1)', id: 'Unduh Rilis (v0.7.1)' },
        href: 'https://github.com/bagustyo92/agent-notch/releases/latest'
      },
      links: [
        { label: { en: 'GitHub Repo', id: 'Repo GitHub' }, href: 'https://github.com/bagustyo92/agent-notch' },
        { label: { en: 'Homebrew Tap', id: 'Homebrew Tap' }, href: 'https://github.com/bagustyo92/homebrew-tap' }
      ],
      printUrl: 'github.com/bagustyo92/agent-notch'
    },
    {
      id: 'waink',
      index: '02',
      name: 'WAiNK Car Scanner',
      kind: { en: 'Live AR PWA', id: 'PWA AR Live' },
      badge: 'React · MediaPipe · Hono · Gemini',
      tagline: {
        en: 'GTA 6 WAiNK-inspired live AR car scanner and Indonesian used-price lookup',
        id: 'Scanner mobil AR terinspirasi HUD WAiNK GTA 6 + estimasi harga pasar Indonesia'
      },
      summary: {
        en: 'Mobile-first PWA for spotting cars on Indonesian roads. Detects up to 4 vehicles on-device with MediaPipe WebGL at zero API cost, locks the sharpest frame on a 750ms hold, and queries a 2-step Gemini Vision + Search Grounding backend for Indonesian trim prices and specs.',
        id: 'PWA mobile-first untuk memindai mobil di jalanan Indonesia. Mendeteksi hingga 4 kendaraan secara on-device via MediaPipe WebGL tanpa biaya API, mengunci frame paling tajam lewat hold 750ms, lalu memanggil backend 2-step Gemini Vision + Search Grounding untuk harga bekas dan spesifikasi pasar Indonesia.'
      },
      craftNote: {
        en: 'Production guardrails built in: stateless Google JWT auth, exact-origin CORS, atomic per-user and global daily rate limits in Upstash Redis, 30-day profile cache, EXIF stripping, and zero-photo persistence (UU PDP compliant).',
        id: 'Lengkap dengan guardrail produksi: auth stateless Google JWT, CORS ketat, dual daily rate-limit atomik di Upstash Redis, cache profil mobil 30 hari, hapus EXIF di klien, dan zero-photo persistence sesuai UU PDP.'
      },
      printLine: {
        en: 'Full-stack mobile AR car scanner PWA for Indonesia: on-device MediaPipe WebGL tracking, Hono serverless API, Gemini Vision enrichment, 30-day Redis cache, zero-photo persistence.',
        id: 'PWA scanner mobil AR full-stack untuk Indonesia: deteksi on-device MediaPipe WebGL, API serverless Hono, Gemini Vision, cache Redis 30 hari, dan privasi tanpa simpan foto.'
      },
      tech: ['TypeScript', 'React / Vite', 'MediaPipe WebGL', 'Hono', 'Upstash Redis', 'Gemini Vision'],
      primaryAction: {
        label: { en: 'Open Live App', id: 'Buka Aplikasi Live' },
        href: 'https://waink-web.vercel.app'
      },
      links: [
        { label: { en: 'Frontend Repo', id: 'Repo Frontend' }, href: 'https://github.com/bagustyo92/waink-web' },
        { label: { en: 'API Repo', id: 'Repo API' }, href: 'https://github.com/bagustyo92/waink-api' }
      ],
      printUrl: 'waink-web.vercel.app'
    },
    {
      id: 'kiddoplay',
      index: '03',
      name: 'KiddoPlay',
      kind: { en: 'Offline PWA', id: 'PWA Offline' },
      badge: '13 Mini-Games · Three.js · Web Audio',
      tagline: {
        en: 'Ad-free, paywall-free, 100% offline storybook mini-game hub for kids',
        id: 'Hub 13 mini-game anak bebas iklan, bebas paywall, 100% offline untuk iPad & iPhone'
      },
      summary: {
        en: 'Built for young kids on iPad and iPhone with non-reader visual controls and a math-locked Parent Gate. Includes 13 full games from Snake Journey, Magic Trace (114 sheets), and Logic Land (90 stages) to Tank Royale and a Three.js 3D Discovery World covering human body, solar system, and space.',
        id: 'Dirancang untuk anak usia dini di iPad dan iPhone dengan UI visual ramah non-pembaca serta Parent Gate. Berisi 13 game utuh mulai dari Snake Journey, Magic Trace (114 lembar), Logic Land (90 level), Tank Royale, hingga sandbox 3D Discovery World berbasis Three.js.'
      },
      craftNote: {
        en: 'Zero third-party trackers, zero robotic TTS, and zero network dependency after first load: every instrument and SFX is synthesized procedurally with Web Audio API and cached via Service Worker.',
        id: 'Nol tracker pihak ketiga, nol suara TTS kaku, dan jalan penuh tanpa internet: seluruh instrumen musik dan efek suara disintesis langsung lewat Web Audio API dengan caching Service Worker.'
      },
      printLine: {
        en: '100% offline, ad-free PWA hub of 13 mini-games for kids on iPad/iPhone featuring Three.js 3D science worlds and procedural Web Audio synthesis.',
        id: 'Hub PWA 100% offline bebas iklan berisi 13 mini-game anak untuk iPad/iPhone, dilengkapi dunia sains 3D Three.js dan sintesis audio prosedural Web Audio.'
      },
      tech: ['TypeScript', 'Vite', 'Three.js', 'Web Audio API', 'Service Worker PWA'],
      primaryAction: {
        label: { en: 'Play KiddoPlay', id: 'Mainkan KiddoPlay' },
        href: 'https://bagustyo92.github.io/kiddoplay/'
      },
      links: [
        { label: { en: 'GitHub Repo', id: 'Repo GitHub' }, href: 'https://github.com/bagustyo92/kiddoplay' }
      ],
      printUrl: 'bagustyo92.github.io/kiddoplay'
    },
    {
      id: 'house-airflow-3d',
      index: '04',
      name: 'House Airflow 3D',
      kind: { en: '3D Simulator', id: 'Simulator 3D' },
      badge: 'Three.js · Zero-Build ESM',
      tagline: {
        en: 'Interactive 3D thermal and airflow simulator comparing real home retrofit options',
        id: 'Visualisasi 3D interaktif sirkulasi udara & panas rumah beserta simulasi biaya renovasi'
      },
      summary: {
        en: 'Born from a real household problem: why heat traps inside two-story tropical homes in Jakarta and Bekasi. Models actual floor plans, sun orientation, X-ray cutaway layers, and compares 5 to 6 ventilation and insulation retrofit levels with Jabodetabek material and labor cost estimates.',
        id: 'Lahir dari masalah nyata sehari-hari: menganalisis kenapa udara panas terperangkap di rumah 2 lantai di Klender dan Bekasi. Memetakan denah aktual, arah matahari, potongan X-Ray, serta membandingkan 5 sampai 6 skenario perbaikan ventilasi dan insulasi lengkap dengan estimasi biaya pasar Jabodetabek.'
      },
      craftNote: {
        en: 'Ships as pure zero-build ES Modules with Three.js Import Maps, touch-friendly orbit controls, synced light/dark studio lighting, and keyboard shortcuts.',
        id: 'Berjalan langsung tanpa bundler memakai ES Modules + Import Map Three.js, kontrol sentuh responsif untuk ponsel/tablet, pencahayaan studio 3D sinkron tema terang/gelap, dan pintasan keyboard.'
      },
      printLine: {
        en: 'Interactive Three.js 3D thermal & ventilation simulator modeling two real 2-story houses to compare retrofit options and Jabodetabek renovation budgets.',
        id: 'Simulator 3D Three.js untuk memodelkan aliran panas & ventilasi 2 rumah 2 lantai beserta perbandingan opsi renovasi dan estimasi biaya Jabodetabek.'
      },
      tech: ['JavaScript', 'Three.js 0.170', 'ES Modules', '3D Thermal Modeling'],
      primaryAction: {
        label: { en: 'Launch 3D Simulator', id: 'Buka Simulator 3D' },
        href: 'https://bagustyo92.github.io/house-airflow-3d/'
      },
      links: [
        { label: { en: 'GitHub Repo', id: 'Repo GitHub' }, href: 'https://github.com/bagustyo92/house-airflow-3d' }
      ],
      printUrl: 'bagustyo92.github.io/house-airflow-3d'
    }
  ],

  /* ── 3-Act Career Storyline + Experience Timeline ── */
  acts: [
    {
      id: 'act-3',
      span: '2025 - Present',
      spanId: '2025 - Sekarang',
      title: {
        en: 'Act III: Platform Scale & AI-Native Delivery',
        id: 'Babak III: Skala Platform & Eksekusi Berbasis AI'
      },
      summary: {
        en: 'Hardening enterprise HR infrastructure at Mekari Talenta, leading AI platform engineering at eDOT, and multiplying personal output with agentic engineering workflows.',
        id: 'Memperkuat infrastruktur HR enterprise di Mekari Talenta, memimpin engineering platform AI di eDOT, dan melipatgandakan output produk mandiri lewat workflow AI.'
      },
      jobIds: ['mekari', 'edot']
    },
    {
      id: 'act-2',
      span: '2021 - 2025',
      spanId: '2021 - 2025',
      title: {
        en: 'Act II: Distributed Scale & Squad Leadership',
        id: 'Babak II: Sistem Terdistribusi & Kepemimpinan Tim'
      },
      summary: {
        en: 'Owning cross-border 3PL logistics at Shopee, migrating legacy marketplaces to Go at TaniHub, and leading Blue Bird Group HR engineering from squad planning to SAP integration.',
        id: 'Menangani integrasi logistik lintas negara di Shopee, migrasi sistem legacy ke Go di TaniHub, dan memimpin squad HR di Blue Bird Group hingga integrasi SAP.'
      },
      jobIds: ['shopee', 'tanihub', 'bluebird']
    },
    {
      id: 'act-1',
      span: '2017 - 2020',
      spanId: '2017 - 2020',
      title: {
        en: 'Act I: Hardware, Kiosks & First Production APIs',
        id: 'Babak I: Hardware, Kiosk & API Produksi Pertama'
      },
      summary: {
        en: 'Starting close to the metal with ESP32 retail kiosks at Bukalapak, RFID cashless payment terminals, Android apps, and multi-gateway fintech APIs at Nusatek.',
        id: 'Memulai dekat dengan perangkat keras lewat kiosk ritel ESP32 di Bukalapak, sistem pembayaran RFID cashless, aplikasi Android, hingga payment gateway di Nusatek.'
      },
      jobIds: ['nusatek', 'bukalapak', 'earlier']
    }
  ],

  /* ── Work Experience (Edit or expand roles here) ── */
  jobs: [
    {
      id: 'mekari',
      company: 'Mekari',
      role: { en: 'Backend Engineer, Talenta', id: 'Backend Engineer, Talenta' },
      dates: { en: 'May 2025 - Present', id: 'Mei 2025 - Sekarang' },
      location: 'Jakarta, Indonesia',
      metricsNote: {
        en: 'Verified Mekari git history (Aug 2025 - Aug 2026)',
        id: 'Terverifikasi dari riwayat git Mekari (Agu 2025 - Agu 2026)'
      },
      metrics: [
        { v: '441', l: { en: 'commits merged', id: 'commit ter-merge' } },
        { v: '166', l: { en: 'pull requests', id: 'pull request' } },
        { v: '12', l: { en: 'repositories', id: 'repositori' } },
        { v: '97.1%', l: { en: 'coverage gate', id: 'batas coverage' } }
      ],
      bullets: {
        en: [
          'Ship across <strong>12 repositories</strong> of the Talenta HR platform: Go services (talenta-data-api, form-service, disbursement-service, notification-service, integration-service, talenta-lms-be), PHP/Yii core, Laravel APIs, and Vue front ends.',
          '<strong>Device integrations &amp; security:</strong> authored RFC, POC, and phased rollout for AES-256-CBC credential encryption across Hikvision, ZKTeco, and Fingerspot; built Fingerspot sync/backfill end to end; migrated Hikvision endpoints off PHP core onto Go integration-service.',
          '<strong>Talenta LMS (Gacoan Phase-2):</strong> delivered Knowledge Base / Encyclopedia across Go backend and Vue front end plus learning-path automation, completion guards, and reminder schedules.',
          '<strong>Payroll, forms &amp; reliability:</strong> v3 payroll/overtime/leave APIs with Kong gateway scopes, constant-memory streaming form exports, graceful shutdown across HTTP/cron binaries, OpenTelemetry tracing, Kafka lag root-cause analysis, and raising unit-test coverage gate from 95.8% to 97.1%.',
          '<strong>Internal engineering tooling:</strong> built a 13-auth-strategy mock API server deployed via Helm and internal MCP review/release tooling adopted across editors.'
        ],
        id: [
          'Berkontribusi lintas <strong>12 repositori</strong> platform HR Talenta: layanan Go (talenta-data-api, form-service, disbursement-service, notification-service, integration-service, talenta-lms-be), core PHP/Yii, API Laravel, dan front end Vue.',
          '<strong>Integrasi perangkat &amp; keamanan:</strong> menyusun RFC, POC, dan rollout bertahap enkripsi kredensial AES-256-CBC untuk Hikvision, ZKTeco, dan Fingerspot; membangun integrasi Fingerspot end-to-end; memigrasikan endpoint Hikvision dari core PHP ke integration-service Go.',
          '<strong>Talenta LMS (Gacoan Phase-2):</strong> merilis fitur Knowledge Base / Encyclopedia di backend Go dan front end Vue, ditambah automasi learning-path, notifikasi supervisor, dan cron reminder.',
          '<strong>Payroll, forms &amp; reliabilitas:</strong> API payroll/lembur/cuti v3 dengan scope Kong gateway, streaming export form dengan memori konstan, graceful shutdown untuk HTTP/cron, tracing OpenTelemetry, investigasi lag Kafka, dan menaikkan coverage gate dari 95.8% ke 97.1%.',
          '<strong>Tooling internal:</strong> membangun mock API server dengan 13 strategi autentikasi ter-deploy via Helm serta tooling review/rilis internal berbasis MCP.'
        ]
      },
      printBullets: {
        en: [
          'Shipped 441 commits and 166 merged PRs across 12 repositories (Go, PHP/Yii, Laravel, Vue) covering device integrations, LMS, payroll APIs, and platform reliability.',
          'Led phased AES-256-CBC credential encryption across PHP monolith and Go services, greenfielded hexagonal Go integration-service (sqlc), and re-architected form exports to constant memory.',
          'Implemented graceful shutdown, OpenTelemetry tracing, readiness probes, a 13-strategy Go mock API server, and raised the unit-test coverage gate from 95.8% to 97.1%.'
        ],
        id: [
          'Mengirimkan 441 commit dan 166 PR ter-merge di 12 repositori (Go, PHP/Yii, Laravel, Vue) mencakup integrasi perangkat absensi, LMS, API payroll, dan reliabilitas platform.',
          'Memimpin rollout bertahap enkripsi kredensial AES-256-CBC lintas monolit PHP dan layanan Go, membangun integration-service Go (heksagonal + sqlc) dari nol, serta streaming export bermemori konstan.',
          'Menerapkan graceful shutdown, OpenTelemetry tracing, readiness probe, mock API server 13 strategi auth, dan menaikkan batas coverage unit-test dari 95.8% ke 97.1%.'
        ]
      },
      tech: ['Go', 'PHP (Yii / Laravel)', 'Vue', 'TypeScript', 'MySQL', 'Redis', 'Kafka', 'sqlc', 'Kubernetes', 'Helm', 'OpenTelemetry', 'Grafana']
    },
    {
      id: 'edot',
      company: 'eDOT',
      role: { en: 'Tech Lead, AI Platform (Freelance)', id: 'Tech Lead, AI Platform (Freelance)' },
      dates: { en: 'Aug 2025 - May 2026', id: 'Agu 2025 - Mei 2026' },
      location: 'Jakarta, Indonesia',
      bullets: {
        en: [
          'Led the AI platform engineering team as freelance tech lead, bridging data-company pipelines into in-house AI modules and owning system-design reviews.',
          'Greenfielded fs-automation-service, a hexagonal Go service for financial-statement automation covering project lifecycle, multi-version calculation engines, imports/exports, and e-sign webhook approvals.',
          'Engagement concluded in May 2026 following a company-wide engineering efficiency restructuring.'
        ],
        id: [
          'Memimpin tim engineering AI platform sebagai freelance tech lead, menghubungkan pipeline data perusahaan ke modul AI internal dan memimpin review system design.',
          'Membangun fs-automation-service dari nol dengan Go heksagonal untuk otomasi laporan keuangan: siklus proyek, mesin kalkulasi multi-versi, impor/ekspor, dan alur approval e-sign webhook.',
          'Penugasan berakhir Mei 2026 seiring restrukturisasi efisiensi di divisi Engineering.'
        ]
      },
      printBullets: {
        en: [
          'Led AI platform engineering team and architecture reviews; greenfielded hexagonal Go financial-statement automation service (multi-version calculation engine, imports/exports, e-sign webhooks).'
        ],
        id: [
          'Memimpin tim engineering AI platform dan review arsitektur; membangun layanan Go heksagonal otomasi laporan keuangan (mesin kalkulasi multi-versi, impor/ekspor, webhook e-sign).'
        ]
      },
      tech: ['Go', 'Fiber', 'MongoDB', 'RabbitMQ', 'gRPC', 'AWS S3', 'OpenTelemetry', 'Kubernetes']
    },
    {
      id: 'shopee',
      company: 'Shopee',
      role: { en: 'Backend Engineer', id: 'Backend Engineer' },
      dates: { en: 'Jul 2022 - Apr 2025', id: 'Jul 2022 - Apr 2025' },
      location: 'Jakarta, Indonesia',
      bullets: {
        en: [
          'Led cross-border shipping integrations and ran the operational handover from the Shenzhen supply-chain team to Indonesia, optimizing 3PL logistics services.',
          'Onboarded new logistics partners, improved service scalability, and handled on-duty production debugging with Grafana monitoring.',
          'Mentored new engineers through technical onboarding and system knowledge transfer.'
        ],
        id: [
          'Memimpin integrasi pengiriman lintas negara (cross-border) dan menjalankan serah terima sistem dari tim supply-chain Shenzhen ke Indonesia untuk optimasi layanan logistik 3PL.',
          'Meng-onboard mitra logistik baru, meningkatkan skalabilitas sistem, dan menangani debugging produksi on-duty dengan monitoring Grafana.',
          'Membimbing engineer baru melalui proses onboarding teknis dan transfer pengetahuan sistem.'
        ]
      },
      printBullets: {
        en: [
          'Led cross-border 3PL shipping integrations and Shenzhen-to-Indonesia supply-chain handover; onboarded logistics partners, scaled services, and mentored incoming engineers.'
        ],
        id: [
          'Memimpin integrasi logistik 3PL cross-border dan serah terima tim supply-chain Shenzhen ke Indonesia; onboarding mitra baru, peningkatan skalabilitas, dan mentoring engineer.'
        ]
      },
      tech: ['Go', 'Python', 'Django', 'Celery', 'Kafka', 'gRPC', 'Redis', 'Grafana', 'Docker']
    },
    {
      id: 'tanihub',
      company: 'TaniHub',
      role: { en: 'Backend Engineer', id: 'Backend Engineer' },
      dates: { en: 'Nov 2021 - Jul 2022', id: 'Nov 2021 - Jul 2022' },
      location: 'Jakarta, Indonesia',
      bullets: {
        en: [
          'Built customer-facing and B2B marketplace services and led the migration of legacy workloads to Go for scalability.',
          'Integrated order management with warehouse systems using event-driven RabbitMQ flows, raised unit-test coverage, and built data-sync reconciliation jobs.'
        ],
        id: [
          'Mengembangkan platform marketplace B2C dan B2B serta memimpin migrasi layanan legacy ke Go untuk peningkatan skalabilitas.',
          'Mengintegrasikan order management dengan sistem gudang memakai alur event-driven RabbitMQ, meningkatkan coverage unit-test, dan membangun job sinkronisasi data.'
        ]
      },
      printBullets: {
        en: [
          'Led legacy marketplace service migrations to Go and integrated order-to-warehouse event-driven flows over RabbitMQ with data-sync reconciliation.'
        ],
        id: [
          'Memimpin migrasi layanan marketplace legacy ke Go serta membangun integrasi order-ke-gudang berbasis event RabbitMQ dengan rekonsiliasi data.'
        ]
      },
      tech: ['Go', 'Node.js', 'MySQL', 'Redis', 'RabbitMQ', 'Kubernetes', 'GCP']
    },
    {
      id: 'bluebird',
      company: 'Blue Bird Group',
      role: { en: 'Backend Engineer, Technical Lead (HR Squad)', id: 'Backend Engineer, Technical Lead (HR Squad)' },
      dates: { en: 'Feb 2021 - Nov 2021', id: 'Feb 2021 - Nov 2021' },
      location: 'Jakarta, Indonesia',
      bullets: {
        en: [
          'Led a cross-functional squad building internal HR platforms, reporting directly to the General Manager and Engineering Manager.',
          'Delivered online driver recruitment, assessment, employee management, digital attendance, custom RBAC, and SAP integration while holding 80%+ unit-test coverage.'
        ],
        id: [
          'Memimpin squad lintas fungsi membangun sistem HR internal dengan pelaporan langsung ke General Manager dan Engineering Manager.',
          'Merilis rekrutmen pengemudi online, asesmen, manajemen karyawan, absensi digital, sistem RBAC kustom, dan integrasi SAP dengan standar coverage unit-test 80%+.'
        ]
      },
      printBullets: {
        en: [
          'Led cross-functional HR squad delivering driver recruitment, digital attendance, custom RBAC, and SAP integration with 80%+ unit-test coverage.'
        ],
        id: [
          'Memimpin squad lintas fungsi merilis rekrutmen pengemudi, absensi digital, RBAC kustom, dan integrasi SAP dengan coverage unit-test 80%+.'
        ]
      },
      tech: ['Go', 'PostgreSQL', 'gRPC', 'Redis', 'Google Pub/Sub', 'Kubernetes', 'SAP']
    },
    {
      id: 'nusatek',
      company: 'Nusatek.id',
      role: { en: 'Backend Engineer', id: 'Backend Engineer' },
      dates: { en: 'Jan 2020 - Feb 2021', id: 'Jan 2020 - Feb 2021' },
      location: 'Jakarta, Indonesia',
      bullets: {
        en: [
          'Built a payment service integrating Nicepay, LinkAja, and DANA alongside a PPOB virtual-product service for top-ups and bill payments.',
          'Created a JWT-based RBAC authentication service and a facility reservation platform with booking, payments, and admin dashboards.'
        ],
        id: [
          'Membangun layanan pembayaran terintegrasi Nicepay, LinkAja, dan DANA serta layanan produk virtual PPOB untuk top-up dan tagihan.',
          'Membuat layanan autentikasi RBAC berbasis JWT dan sistem reservasi fasilitas lengkap dengan booking, pembayaran, dan dashboard.'
        ]
      },
      printBullets: {
        en: [
          'Built payment gateway integrations (Nicepay, LinkAja, DANA), PPOB virtual-product service, JWT RBAC auth, and facility booking APIs.'
        ],
        id: [
          'Membangun integrasi payment gateway (Nicepay, LinkAja, DANA), layanan PPOB, autentikasi RBAC JWT, dan sistem booking fasilitas.'
        ]
      },
      tech: ['Go', 'Echo', 'GORM', 'MySQL', 'Firebase']
    },
    {
      id: 'bukalapak',
      company: 'Bukalapak',
      role: { en: 'Embedded Engineer', id: 'Embedded Engineer' },
      dates: { en: 'Jun 2018 - Sep 2019', id: 'Jun 2018 - Sep 2019' },
      location: 'Greater Jakarta, Indonesia',
      bullets: {
        en: [
          'Led O2O hardware innovation for Mitra Bukalapak partners, shipping BukaKiosk, a self-service retail kiosk with QR payment.',
          'Built an interactive smart LED matrix display for real-time kiosk messaging on ESP32 and MQTT.'
        ],
        id: [
          'Memimpin inovasi perangkat O2O untuk Mitra Bukalapak, mengembangkan BukaKiosk (kiosk ritel mandiri dengan pembayaran QR).',
          'Membangun layar LED matriks pintar untuk pesan kiosk real-time berbasis ESP32 dan MQTT.'
        ]
      },
      printBullets: {
        en: [
          'Built BukaKiosk self-service QR-payment retail hardware and real-time ESP32/MQTT smart LED displays for Mitra Bukalapak partners.'
        ],
        id: [
          'Mengembangkan kiosk ritel mandiri BukaKiosk berpembayaran QR serta layar LED pintar berbasis ESP32 dan MQTT untuk Mitra Bukalapak.'
        ]
      },
      tech: ['C', 'ESP32', 'MQTT', 'QR Payment', 'LED Matrix']
    },
    {
      id: 'earlier',
      company: 'Earlier Roles',
      role: {
        en: 'Embedded Systems Engineer & IT Intern (PT Delameta Bilano, PT WIKA Gedung Tbk)',
        id: 'Embedded Systems Engineer & IT Intern (PT Delameta Bilano, PT WIKA Gedung Tbk)'
      },
      dates: { en: '2017 - 2018', id: '2017 - 2018' },
      location: 'Indonesia',
      bullets: {
        en: [
          'Modernized Kain Wangi laundry outlets from cash to RFID/NFC cashless e-money payments with a smart queue system and C++ Qt cashier GUI.',
          'Built the WG Dashboard Android app for PT WIKA Gedung employees with team commenting and Firebase push notifications.'
        ],
        id: [
          'Memodernisasi pembayaran gerai laundry Kain Wangi dari tunai ke cashless RFID/NFC lengkap dengan antrean pintar dan GUI kasir C++ Qt.',
          'Membangun aplikasi Android WG Dashboard untuk karyawan PT WIKA Gedung dengan fitur komentar tim dan notifikasi Firebase.'
        ]
      },
      printBullets: {
        en: [
          'Shipped RFID/NFC cashless C++ Qt cashier GUI for Kain Wangi laundry and the WG Dashboard Android app for PT WIKA Gedung.'
        ],
        id: [
          'Mengirimkan sistem kasir cashless RFID/NFC (C++ Qt) untuk Kain Wangi serta aplikasi Android WG Dashboard untuk PT WIKA Gedung.'
        ]
      },
      tech: ['C++', 'Qt', 'C#', 'Java (Android)', 'MySQL', 'Firebase']
    }
  ],

  /* ── Selected Systems Work (Expandable Slot!) ──
     TO ADD MORE PROJECTS (Shopee, eDOT, Blue Bird, etc.):
     Append objects following this exact shape. New company/domain values
     automatically appear in the filter bar on index.html.
     Set printHighlight: true on at most 4-5 top items for crisp PDF length. */
  caseStudies: [
    {
      id: 'credential-encryption',
      company: 'Mekari',
      domain: 'Security',
      domainLabel: { en: 'Security', id: 'Keamanan' },
      featured: true,
      printHighlight: true,
      kicker: 'Security · TD-8328 to TD-9900',
      title: {
        en: 'Encrypting attendance-device credentials at rest across a PHP monolith and Go services',
        id: 'Enkripsi kredensial perangkat absensi at-rest lintas monolit PHP dan layanan Go'
      },
      problem: {
        en: 'A security audit flagged five database columns storing attendance-device credentials in plaintext (Hikvision, ZKTeco, Fingerspot, and officeless tokens). Both a PHP/Yii monolith and a Go service read them, so neither side could change in isolation.',
        id: 'Audit keamanan menemukan lima kolom database menyimpan kredensial perangkat absensi dalam plaintext (Hikvision, ZKTeco, Fingerspot, dan token officeless). Kolom tersebut dibaca bersamaan oleh monolit PHP/Yii dan layanan Go sehingga tidak bisa diubah sepihak.'
      },
      approach: {
        en: 'Wrote the RFC and a Fingerspot proof of concept establishing AES-256-CBC interoperability between PHP and Go. Shipped a reversible rollout: additive encrypted columns, dual writes, a Go CredentialDecryptor wrapper, per-vendor feature flags, and read guards surviving the plaintext column drop.',
        id: 'Menyusun RFC dan POC Fingerspot untuk membuktikan interoperabilitas AES-256-CBC antara PHP dan Go. Menjalankan rollout reversibel: kolom terenkripsi tambahan, dual-write, wrapper CredentialDecryptor di Go, feature flag per vendor, dan penjaga baca saat kolom plaintext dihapus.'
      },
      outcome: {
        en: 'All three device vendors encrypted across talenta-core, its upstream API, and talenta-data-api. When pre-production plaintext removal surfaced hidden sync cron reads, audited both codebases and landed every fix prior to production drop.',
        id: 'Ketiga vendor perangkat selesai terenkripsi di talenta-core, API upstream, dan talenta-data-api. Saat penghapusan kolom di pre-prod mengungkap cron sinkronisasi lama yang terdampak, seluruh jalur baca diaudit dan diperbaiki sebelum eksekusi produksi.'
      },
      printSummary: {
        en: 'Engineered cross-runtime AES-256-CBC encryption between PHP/Yii and Go with dual-write feature flags and zero-downtime plaintext removal across three device vendors.',
        id: 'Merancang enkripsi AES-256-CBC lintas PHP/Yii dan Go dengan dual-write feature flag serta penghapusan kolom plaintext tanpa downtime di tiga vendor perangkat.'
      },
      tech: ['Go', 'PHP / Yii', 'MySQL', 'AES-256-CBC', 'Feature Flags', 'Helm']
    },
    {
      id: 'lms-knowledge-base',
      company: 'Mekari',
      domain: 'Product Systems',
      domainLabel: { en: 'Product Systems', id: 'Sistem Produk' },
      featured: false,
      printHighlight: true,
      kicker: 'LMS · TD-10125 to TD-10139',
      title: {
        en: 'Knowledge Base mode for Talenta LMS without forking the course model',
        id: 'Mode Knowledge Base di Talenta LMS tanpa menduplikasi model kursus'
      },
      problem: {
        en: 'Product needed courses to behave as Knowledge Base articles (no enrollment, grading, due dates, or certificates) without duplicating the schema or breaking existing training assumptions.',
        id: 'Tim produk membutuhkan kursus yang berfungsi sebagai artikel Knowledge Base (tanpa enrollment, penilaian, tenggat, atau sertifikat) tanpa memecah model data maupun merusak alur training yang ada.'
      },
      approach: {
        en: 'Delivered as a single migration and mode toggle, then traced that toggle across every downstream surface: KB endpoints, list exclusion with redirects, media streaming, async auto-complete guards, admin report metrics, cron overdue suppression, and matching Vue admin UI.',
        id: 'Dikirimkan lewat satu migrasi dan toggle mode, lalu ditelusuri ke seluruh jalur hilir: endpoint KB, eksklusi daftar + redirect, media stream, guard auto-complete/grading, laporan admin, cron overdue, serta antarmuka admin Vue.'
      },
      outcome: {
        en: 'Merged 15 backend and 4 front-end tickets in two weeks. Knowledge Base items stay excluded from learner progress pipelines by construction rather than fragile report patches.',
        id: '15 tiket backend dan 4 tiket front-end ter-merge dalam dua minggu. Artikel Knowledge Base terisolasi dari alur progres belajar sejak level arsitektur, bukan tambalan per laporan.'
      },
      printSummary: {
        en: 'Delivered full-stack LMS Knowledge Base mode (15 backend + 4 Vue tickets in 2 weeks) using a unified course model with downstream cron, grading, and reporting guards.',
        id: 'Merilis mode Knowledge Base LMS full-stack (15 tiket backend + 4 Vue dalam 2 minggu) pada satu model kursus terpadu dengan guard cron, grading, dan laporan.'
      },
      tech: ['Go', 'Vue', 'MySQL', 'Cron Workers', 'Feature Flags']
    },
    {
      id: 'constant-memory-exports',
      company: 'Mekari',
      domain: 'Reliability',
      domainLabel: { en: 'Reliability', id: 'Reliabilitas' },
      featured: false,
      printHighlight: true,
      kicker: 'form-service · TD-9002 / TD-9225',
      title: {
        en: 'Constant-memory submission exports behind a reversible feature flag',
        id: 'Ekspor data form dengan memori konstan di balik feature flag reversibel'
      },
      problem: {
        en: 'Single-form submission exports buffered all rows in RAM before upload, causing large enterprise tenants to OOM-kill the export worker.',
        id: 'Ekspor submisi form menampung seluruh baris di RAM sebelum diunggah, menyebabkan worker ekspor terkena OOM saat dipakai tenant besar.'
      },
      approach: {
        en: 'Built an isolated streaming path behind EXPORT_STREAM_WRITER_ENABLED using io.Pipe upload and page-scoped builders, preceded by a lightweight probe pass to lock dynamic approval-note columns. Left the legacy path intact as an instant fallback.',
        id: 'Membangun jalur streaming terisolasi di balik flag EXPORT_STREAM_WRITER_ENABLED memakai io.Pipe dan builder per halaman, diawali probe pass ringan untuk menetapkan kolom dinamis. Jalur lama dibiarkan utuh sebagai tombol kembali instan.'
      },
      outcome: {
        en: 'Exports now run in constant memory. Validated via pre-production load tests and safely reverted twice during tuning before full enablement, with row-order trade-offs documented upfront.',
        id: 'Ekspor berjalan pada memori konstan. Teruji lewat load test pre-production, aman di-revert dua kali selama penyetelan sebelum rilis penuh, dengan trade-off urutan baris terdokumentasi sejak awal.'
      },
      printSummary: {
        en: 'Eliminated export worker OOM crashes for large tenants via flag-gated io.Pipe streaming and page-scoped report generation in constant memory.',
        id: 'Menghilangkan crash OOM worker ekspor pada tenant besar lewat jalur streaming io.Pipe berbasis feature flag dengan konsumsi memori konstan.'
      },
      tech: ['Go', 'io.Pipe', 'Object Storage', 'Feature Flags', 'Load Testing']
    },
    {
      id: 'fleet-reliability-tracing',
      company: 'Mekari',
      domain: 'Reliability',
      domainLabel: { en: 'Reliability', id: 'Reliabilitas' },
      featured: false,
      printHighlight: true,
      kicker: 'Platform · TD-7386 / TD-6555',
      title: {
        en: 'Making the Go service fleet survivable on deploy and diagnosable under lag',
        id: 'Membuat layanan Go tahan saat deploy dan mudah didiagnosis saat Kafka lag'
      },
      problem: {
        en: 'Deployments terminated in-flight HTTP requests and cron jobs mid-run, while Kafka consumer-lag incidents lacked traces to isolate dropped messages.',
        id: 'Setiap deploy memutus proses HTTP dan cron yang masih berjalan, sementara lonjakan lag Kafka tidak memiliki jejak untuk melacak pesan yang hilang.'
      },
      approach: {
        en: 'Added graceful shutdown and per-command panic recovery across HTTP servers, four cron binaries, and disbursement-service. Instrumented OpenTelemetry HTTP tracing and runtime metrics, split /health into a real readiness probe, and wrote a candid DLQ architectural trade-off study.',
        id: 'Menambahkan graceful shutdown dan panic recovery di server HTTP, empat binary cron, dan disbursement-service. Memasang tracing OpenTelemetry, metrik runtime, readiness probe terpisah, serta menulis kajian arsitektur DLQ secara objektif.'
      },
      outcome: {
        en: 'Stopped truncated cron runs during deploys, turned lag spikes into traceable investigations, and raised the repository unit-test coverage gate from 95.8% to 97.1%.',
        id: 'Cron tidak lagi terputus saat deploy, insiden lag menjadi dapat ditelusuri dengan jelas, dan batas coverage unit-test naik dari 95.8% ke 97.1%.'
      },
      printSummary: {
        en: 'Hardened Go HTTP/cron services with graceful shutdown, OpenTelemetry tracing, readiness probes, Kafka lag RCA, and lifted coverage gate from 95.8% to 97.1%.',
        id: 'Memperkuat layanan HTTP/cron Go dengan graceful shutdown, tracing OpenTelemetry, readiness probe, RCA lag Kafka, serta menaikkan coverage gate ke 97.1%.'
      },
      tech: ['Go', 'OpenTelemetry', 'Kafka', 'Grafana', 'Kubernetes']
    },
    {
      id: 'integration-service-greenfield',
      company: 'Mekari',
      domain: 'Architecture',
      domainLabel: { en: 'Architecture', id: 'Arsitektur' },
      featured: false,
      printHighlight: false,
      kicker: 'Architecture · TD-8968 / TD-8344',
      title: {
        en: 'integration-service: greenfield Go service pulling device endpoints off the monolith',
        id: 'integration-service: layanan Go baru untuk melepas endpoint perangkat dari monolit'
      },
      problem: {
        en: 'Touchless attendance endpoints added steady load to the PHP monolith, and wrapping core over HTTP would merely shift rather than remove load.',
        id: 'Endpoint perangkat absensi terus membebani monolit PHP, sedangkan memanggil core lewat HTTP hanya memindahkan beban tanpa menguranginya.'
      },
      approach: {
        en: 'Bootstrapped integration-service from an empty repo with hexagonal layers, auth middleware, mockery tests, and sqlc reading MySQL directly via an isolated external schema file. Migrated Hikvision device endpoints with response-parity verification.',
        id: 'Membangun integration-service dari repo kosong dengan arsitektur heksagonal, middleware auth, mockery test, dan sqlc membaca MySQL langsung lewat skema eksternal terpisah. Memigrasikan endpoint Hikvision dengan uji paritas respons.'
      },
      outcome: {
        en: 'Established a clean template other engineers now build on, with the first device endpoints serving identical responses without touching PHP core.',
        id: 'Menjadi fondasi standar yang dipakai engineer lain, dengan endpoint perangkat pertama berjalan identik tanpa melewati core PHP.'
      },
      printSummary: {
        en: 'Bootstrapped hexagonal Go integration-service (sqlc, external read-only schema) and migrated initial Hikvision device endpoints off the PHP monolith.',
        id: 'Membangun integration-service Go heksagonal (sqlc, skema eksternal read-only) dan memigrasikan endpoint awal Hikvision dari monolit PHP.'
      },
      tech: ['Go', 'sqlc', 'mockery', 'MySQL', 'Hexagonal Architecture']
    },
    {
      id: 'mock-service-13-auth',
      company: 'Mekari',
      domain: 'Tooling',
      domainLabel: { en: 'Tooling', id: 'Tooling' },
      featured: false,
      printHighlight: false,
      kicker: 'Internal Tooling',
      title: {
        en: 'Mock Service: thirteen inbound auth strategies inside one Go binary',
        id: 'Mock Service: tiga belas strategi autentikasi dalam satu binary Go'
      },
      problem: {
        en: 'Talenta endpoints sit behind thirteen distinct auth patterns. Front-end and integration teams stalled whenever upstream services lagged, and ad-hoc mocks missed auth parity.',
        id: 'Endpoint Talenta menggunakan tiga belas pola autentikasi berbeda. Pekerjaan front-end dan integrasi terhambat saat upstream belum siap, dan mock manual tidak meniru lapisan auth.'
      },
      approach: {
        en: 'Built a Go mock API server with an embedded admin UI supporting all thirteen pluggable auth strategies (JWT, Kong HMAC, SSO headers, backyard/scheduler keys, cookies, API keys), dynamic path templating, cURL import, and JSON-Schema validation.',
        id: 'Membangun mock API server Go dengan admin UI tertanam yang mendukung tiga belas strategi auth (JWT, Kong HMAC, header SSO, key backyard/scheduler, cookie, API key), templating path dinamis, impor cURL, dan validasi JSON-Schema.'
      },
      outcome: {
        en: 'Embedded in talenta-data-api and deployed to pre-production via Helm, unblocking parallel front-end and backend development.',
        id: 'Ditanam di talenta-data-api dan ter-deploy ke pre-production lewat Helm, memungkinkan tim front-end dan backend berjalan paralel.'
      },
      printSummary: {
        en: 'Built an embedded Go mock API server supporting 13 inbound auth strategies, cURL import, and JSON-Schema validation deployed via Helm.',
        id: 'Membangun mock API server Go tertanam dengan 13 strategi autentikasi, impor cURL, dan validasi JSON-Schema ter-deploy via Helm.'
      },
      tech: ['Go', 'Chi', 'GORM', 'SQLite / MySQL', 'Helm']
    }
  ],

  /* ── 4 Problem-Solving Capability Pillars ── */
  capabilities: [
    {
      num: '01',
      title: { en: 'System Design & Architecture', id: 'System Design & Arsitektur' },
      desc: {
        en: 'Decomposing monoliths without breaking live traffic, designing hexagonal services, event-driven flows, and writing clear RFCs that lay out real trade-offs.',
        id: 'Memecah monolit tanpa mengganggu trafik produksi, merancang layanan heksagonal dan alur event-driven, serta menulis RFC yang jujur soal trade-off teknis.'
      },
      items: ['Hexagonal Architecture', 'Monolith Decomposition', 'Event-Driven Systems', 'RFC & ADR Writing', 'API Versioning', 'Multi-Tenant Data Modeling']
    },
    {
      num: '02',
      title: { en: 'Reliability, Security & Observability', id: 'Reliabilitas, Keamanan & Observabilitas' },
      desc: {
        en: 'Designing changes that survive deploys, roll back cleanly behind flags, protect credentials at rest, and stay diagnosable under production load.',
        id: 'Merancang perubahan yang aman saat deploy, mudah di-rollback lewat feature flag, menjaga keamanan kredensial, dan mudah ditelusuri saat beban tinggi.'
      },
      items: ['AES-256-CBC Encryption', 'Feature-Flagged Rollouts', 'Graceful Shutdown', 'OpenTelemetry & Grafana', 'Constant-Memory Streaming', '97%+ Coverage Gates']
    },
    {
      num: '03',
      title: { en: 'AI-Assisted Product Engineering', id: 'Product Engineering Berbantuan AI' },
      desc: {
        en: 'Using AI coding agents as an execution multiplier to ship complete native macOS, mobile AR, and 3D web apps solo while enforcing strict auth, caching, and privacy bars.',
        id: 'Memanfaatkan AI coding agent sebagai pelipatganda eksekusi untuk merilis aplikasi native macOS, AR mobile, dan web 3D secara mandiri dengan standar auth, caching, dan privasi ketat.'
      },
      items: ['Agentic Workflows', 'Prompt & Review Protocols', 'Cross-Stack Solo Shipping', 'Vision & Grounding Pipelines', 'Offline-First PWAs', 'Native macOS Swift']
    },
    {
      num: '04',
      title: { en: 'Core Languages & Infrastructure', id: 'Bahasa Utama & Infrastruktur' },
      desc: {
        en: 'Pragmatic across runtimes: picking the right tool for the problem from Go services and TypeScript web apps to C/ESP32 hardware and Kubernetes deploys.',
        id: 'Pragmatis lintas bahasa dan runtime: memilih alat yang tepat mulai dari layanan Go dan aplikasi TypeScript hingga hardware C/ESP32 dan deploy Kubernetes.'
      },
      items: ['Go', 'TypeScript', 'PHP (Yii / Laravel)', 'Swift', 'Python', 'C / C++', 'MySQL / PostgreSQL', 'Redis / MongoDB', 'Kafka / RabbitMQ', 'Docker / K8s / Helm']
    }
  ]
};
