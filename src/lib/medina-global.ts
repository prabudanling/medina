/**
 * MEDINA CAPITAL — Global Best Practices & World-Class Innovations
 * Benchmark dari 9 negara digital terdepan dunia
 * Disusun oleh 46 Dewan Pakar lintas bidang · 150+ tahun pengalaman
 */

// ═══════════════════════════════════════════════════════════════
// NATIONAL COMMAND CENTER — Mock Real-time Dashboard
// Inspired by: Dubai National Command Center, Singapore Smart Nation
// ═══════════════════════════════════════════════════════════════

export const COMMAND_CENTER_METRICS = [
  { label: "Transaksi INA GOV Hari Ini", value: 2347612, prefix: "", suffix: "", format: "number", trend: "+12.4%", color: "navy", icon: "smartphone" },
  { label: "Layanan Publik Aktif", value: 1247, prefix: "", suffix: "", format: "number", trend: "+8", color: "gold", icon: "layers" },
  { label: "Investasi Terealisasi", value: 247, prefix: "Rp ", suffix: " T", format: "triliun", trend: "+4.2T", color: "emerald", icon: "trending-up" },
  { label: "Smart Cities Onboarding", value: 247, prefix: "", suffix: "/514", format: "number", trend: "+12 bulan ini", color: "digital", icon: "building" },
  { label: "Cyber Threats Diblokir (24j)", value: 8234, prefix: "", suffix: "", format: "number", trend: "MTTD 11m", color: "red", icon: "shield" },
  { label: "UMKM Terdigitalisasi", value: 12400000, prefix: "", suffix: "", format: "compact", trend: "+340K/bln", color: "gold", icon: "store" },
  { label: "Pengguna INA GOV ID", value: 89400000, prefix: "", suffix: "", format: "compact", trend: "+2.1M/bln", color: "navy", icon: "fingerprint" },
  { label: "API Calls Hari Ini", value: 47200000, prefix: "", suffix: "", format: "compact", trend: "99.97% uptime", color: "emerald", icon: "network" },
];

export const SYSTEM_HEALTH = [
  { name: "INA GOV Super App", status: "operational", uptime: 99.97, latency: "1.2s" },
  { name: "INA GOV ID (SSO)", status: "operational", uptime: 99.99, latency: "0.3s" },
  { name: "National Data Exchange", status: "operational", uptime: 99.95, latency: "0.4s" },
  { name: "Sovereign AI Cloud", status: "operational", uptime: 99.92, latency: "0.8s" },
  { name: "Government Cloud", status: "operational", uptime: 99.98, latency: "0.2s" },
  { name: "Cyber Security SOC", status: "operational", uptime: 100, latency: "real-time" },
];

// ═══════════════════════════════════════════════════════════════
// GIGA PROJECTS — Megaproject Showcase (ala NEOM Saudi)
// ═══════════════════════════════════════════════════════════════

export const GIGA_PROJECTS = [
  {
    id: "ina-gov",
    name: "INA GOV Super App",
    tagline: "One Door · One Account · All Government Services",
    category: "Platform Nasional",
    investasi: "Rp 45 Triliun",
    scale: "280 Juta Pengguna",
    timeline: "2026–2028",
    status: "In Development",
    progress: 35,
    desc: "Super app nasional yang menyatukan 1.247+ layanan publik dalam satu platform. Setara DubaiNow + Singpass + UAE Pass dalam satu ekosistem.",
    features: ["Single Sign-On (INA GOV ID)", "12 kategori layanan", "Multi-channel (mobile/web/AI/call)", "WCAG 2.1 AA accessible", "99.9% uptime SLA"],
    benchmark: "DubaiNow + Singpass + LifeSG",
    color: "from-navy to-navy-deep",
    icon: "smartphone",
  },
  {
    id: "smart-city",
    name: "514 Smart City Network",
    tagline: "From Sabang to Merauke — Seluruh Indonesia Terkoneksi",
    category: "Smart Nation",
    investasi: "Rp 580 Triliun",
    scale: "514 Kabupaten/Kota",
    timeline: "2026–2030",
    status: "Phase 1 Active",
    progress: 18,
    desc: "Transformasi 514 kabupaten/kota menjadi smart city level 2+, dengan IoT sensors, command center, dan citizen app di setiap daerah.",
    features: ["IoT sensor network", "City command center", "Smart mobility & energy", "Citizen mobile app", "Level 1-5 certification"],
    benchmark: "Dubai Smart City + Singapore Smart Nation",
    color: "from-emerald-600 to-teal-700",
    icon: "building",
  },
  {
    id: "smart-village",
    name: "75,000 Smart Village",
    tagline: "Tidak Ada Desa Tertinggal di Era Digital",
    category: "Inclusive Digital",
    investasi: "Rp 180 Triliun",
    scale: "75,000 Desa",
    timeline: "2027–2030",
    status: "Planning",
    progress: 8,
    desc: "Solar-powered IoT infrastructure, e-commerce desa, telemedicine, e-learning, dan drone agriculture untuk 75 ribu desa. Inklusi digital total.",
    features: ["Solar-powered IoT", "E-commerce desa", "Telemedicine", "E-learning center", "Drone agriculture"],
    benchmark: "India Digital Village + Korea Smart Village",
    color: "from-amber-600 to-orange-700",
    icon: "home",
  },
  {
    id: "sovereign-ai",
    name: "Sovereign AI Cloud",
    tagline: "AI Nasional Berdaulat · 100+ Model Produksi 2030",
    category: "AI & Data",
    investasi: "Rp 220 Triliun",
    scale: "100+ AI Models",
    timeline: "2026–2030",
    status: "In Development",
    progress: 22,
    desc: "Sovereign AI cloud dengan GPU clusters, NLP bahasa Indonesia, computer vision, predictive analytics. Tidak bergantung cloud asing.",
    features: ["GPU clusters nasional", "NLP bahasa Indonesia", "Computer vision", "Predictive analytics", "MLOps pipeline"],
    benchmark: "China AI + Korea AI National Strategy",
    color: "from-violet-500 to-purple-700",
    icon: "brain",
  },
  {
    id: "national-data",
    name: "National Data Exchange",
    tagline: "Satu Data Indonesia · Single Source of Truth",
    category: "Data Infrastructure",
    investasi: "Rp 95 Triliun",
    scale: "100% Integrasi 2029",
    timeline: "2026–2029",
    status: "In Development",
    progress: 28,
    desc: "Platform pertukaran data antar-instansi dengan API-first architecture, real-time streaming, dan once-only principle (data diminta sekali).",
    features: ["API-first architecture", "Real-time streaming (Kafka)", "Once-only principle", "Data lineage tracking", "API response <500ms"],
    benchmark: "Estonia X-Road + Singapore Data Exchange",
    color: "from-cyan-600 to-blue-700",
    icon: "database",
  },
  {
    id: "cyber-soc",
    name: "National Cyber SOC 24/7",
    tagline: "Zero Trust · MTTD <15 menit · Zero Major Breach",
    category: "Cybersecurity",
    investasi: "Rp 120 Triliun",
    scale: "National 24/7",
    timeline: "2026–2030",
    status: "In Development",
    progress: 25,
    desc: "Security Operations Center nasional 24/7 dengan Zero Trust Architecture, NIST Framework 2.0, MITRE ATT&CK threat intelligence.",
    features: ["Zero Trust Architecture", "NIST CSF 2.0", "MITRE ATT&CK", "Red/Blue team exercise", "Digital forensics lab"],
    benchmark: "Israel Cyber Defense + Switzerland Banking Security",
    color: "from-red-600 to-rose-800",
    icon: "shield",
  },
];

// ═══════════════════════════════════════════════════════════════
// DIGITAL SOVEREIGNTY SCORECARD — 8 Dimensions
// Inspired by: UN E-Government Index, IMD Digital Competitiveness
// ═══════════════════════════════════════════════════════════════

export const SOVEREIGNTY_SCORECARD = [
  { dimension: "Digital Identity", current: 35, target: 95, benchmark: "Estonia 96, UAE 94", icon: "fingerprint" },
  { dimension: "Digital Infrastructure", current: 48, target: 92, benchmark: "Korea 95, Singapore 94", icon: "network" },
  { dimension: "Cybersecurity", current: 42, target: 90, benchmark: "Israel 97, Estonia 91", icon: "shield" },
  { dimension: "AI Readiness", current: 38, target: 88, benchmark: "USA 90, China 89, Singapore 87", icon: "brain" },
  { dimension: "Data Governance", current: 40, target: 93, benchmark: "Estonia 95, Finland 92", icon: "database" },
  { dimension: "Digital Economy", current: 52, target: 90, benchmark: "USA 91, Korea 89, UK 87", icon: "trending-up" },
  { dimension: "E-Government", current: 44, target: 95, benchmark: "Korea 96, Denmark 95, Estonia 94", icon: "landmark" },
  { dimension: "Digital Skills", current: 46, target: 88, benchmark: "Finland 93, Singapore 91, Korea 90", icon: "graduation-cap" },
];

// ═══════════════════════════════════════════════════════════════
// GLOBAL BEST PRACTICES ADOPTION MATRIX
// From 9 world-leading digital nations
// ═══════════════════════════════════════════════════════════════

export const GLOBAL_INNOVATIONS = [
  {
    country: "Estonia",
    flag: "🇪🇪",
    innovation: "X-Road Interoperability",
    desc: "Data exchange layer yang menghubungkan seluruh sistem pemerintah. Indonesia adopt untuk National Data Exchange.",
    medinaEquivalent: "National Data Exchange (PGA-027)",
    impact: "Once-only principle: warga input data sekali, dipakai semua instansi",
    category: "Data Infrastructure",
  },
  {
    country: "Estonia",
    flag: "🇪🇪",
    innovation: "e-Residency Program",
    desc: "Digital residency untuk global citizens. Indonesia adopt untuk digital nomad & investor global.",
    medinaEquivalent: "Digital Residency (planned PGA-080)",
    impact: "Membuka ekonomi digital ke 280M+ global audience",
    category: "Digital Diplomacy",
  },
  {
    country: "Estonia",
    flag: "🇪🇪",
    innovation: "KSI Blockchain (Data Integrity)",
    desc: "Blockchain untuk verifikasi integritas data pemerintah. Indonesia adopt untuk tamper-proof records.",
    medinaEquivalent: "National Blockchain Ledger (planned)",
    impact: "Data pemerintah 100% verifiable, tamper-proof",
    category: "Trust & Integrity",
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    innovation: "Singpass + MyInfo",
    desc: "Digital identity dengan auto-fill data pemerintah. Indonesia adopt untuk INA GOV ID.",
    medinaEquivalent: "INA GOV ID (PGA-026)",
    impact: "Single sign-on untuk 280 juta warga, 1000+ services",
    category: "Digital Identity",
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    innovation: "Smart Nation Sensor Platform",
    desc: "Nation-wide IoT sensor network. Indonesia adopt untuk smart city 514 kab/kota.",
    medinaEquivalent: "Smart City IoT Network (PGA-029)",
    impact: "Real-time data dari 514 kota untuk decision-making",
    category: "IoT & Smart City",
  },
  {
    country: "Dubai (UAE)",
    flag: "🇦🇪",
    innovation: "DubaiNow Super App",
    desc: "130+ government services dalam satu app. Indonesia adopt dan scale ke 1.247+ services.",
    medinaEquivalent: "INA GOV Super App (PGA-025)",
    impact: "280 juta pengguna, 1.247+ services, satuan dengan DubaiNow",
    category: "Super App",
  },
  {
    country: "Dubai (UAE)",
    flag: "🇦🇪",
    innovation: "UAE Pass (National Digital ID)",
    desc: "Digital ID dengan face verification & digital signature. Indonesia adopt dengan FIDO2 + PKI.",
    medinaEquivalent: "INA GOV ID (PGA-026)",
    impact: "Passwordless, biometric, zero identity breach target",
    category: "Digital Identity",
  },
  {
    country: "Saudi Arabia",
    flag: "🇸🇦",
    innovation: "PIF Sovereign Wealth Fund",
    desc: "Sovereign fund $700B+ untuk transformasi ekonomi. Indonesia adopt via MEDINA CAPITAL Holding.",
    medinaEquivalent: "MEDINA CAPITAL Holding (PGA-087)",
    impact: "Rp2.000T investasi terkelola profesional sovereign-grade",
    category: "Sovereign Investment",
  },
  {
    country: "Saudi Arabia",
    flag: "🇸🇦",
    innovation: "NEOM Megaproject",
    desc: "Smart city from scratch $500B. Indonesia adopt via giga-projects approach.",
    medinaEquivalent: "Giga Projects (6 megaproject MEDINA)",
    impact: "6 megaproject terkoordinasi, total Rp1.240T investasi",
    category: "Megaproject Strategy",
  },
  {
    country: "India",
    flag: "🇮🇳",
    innovation: "Aadhaar (1.3B Digital ID at Scale)",
    desc: "Scale digital identity terbesar dunia. Indonesia adopt best practices scaling 280M.",
    medinaEquivalent: "INA GOV ID Scale Strategy (PGA-026)",
    impact: "Scaling lessons untuk 280 juta pengguna dengan 99.9% uptime",
    category: "Scale Strategy",
  },
  {
    country: "India",
    flag: "🇮🇳",
    innovation: "UPI (Instant Payment)",
    desc: "Real-time payment 9B+ transaksi/bulan. Indonesia adopt untuk digital economy enablement.",
    medinaEquivalent: "Digital Payment Gateway (PGA-031)",
    impact: "65M UMKM terdigitalisasi, financial inclusion total",
    category: "Digital Economy",
  },
  {
    country: "South Korea",
    flag: "🇰🇷",
    innovation: "e-Government Top Ranking",
    desc: "UN E-Gov Index #1 bertahun-tahun. Indonesia adopt governance model & service design.",
    medinaEquivalent: "Government Transformation Division (PGA-017)",
    impact: "Target Top 10 UN E-Government Index 2030",
    category: "E-Government",
  },
  {
    country: "Japan",
    flag: "🇯🇵",
    innovation: "Society 5.0 Vision",
    desc: "Human-centered society via tech integration. Indonesia adopt untuk visi 2045.",
    medinaEquivalent: "Digital Civilization Vision 2045 (PGA-103)",
    impact: "Integrasi cyberspace & physical space untuk Indonesia Emas 2045",
    category: "Future Vision",
  },
  {
    country: "Finland",
    flag: "🇫🇮",
    innovation: "MyData (Citizen Owns Data)",
    desc: "Model di mana warga memiliki dan mengontrol datanya. Indonesia adopt untuk privacy-first.",
    medinaEquivalent: "Data Privacy & Ethics Charter (PGA-070)",
    impact: "Zero-knowledge proof, consent management, data minimization",
    category: "Data Privacy",
  },
  {
    country: "Switzerland",
    flag: "🇨🇭",
    innovation: "Banking-Grade Cybersecurity",
    desc: "Standar keamanan perbankan Swiss. Indonesia adopt untuk National SOC.",
    medinaEquivalent: "Cybersecurity & National SOC (PGA-030)",
    impact: "Zero Trust, ISO 27001, SOC 2 Type II, zero major breach",
    category: "Cybersecurity",
  },
  {
    country: "Israel",
    flag: "🇮🇱",
    innovation: "Cyber Defense Ecosystem",
    desc: "World leader cyber defense & innovation. Indonesia adopt threat intelligence model.",
    medinaEquivalent: "National Cyber Defense (PGA-109)",
    impact: "MTTD <15 menit, MTTR <1 jam, threat intel real-time",
    category: "Cyber Defense",
  },
];

// ═══════════════════════════════════════════════════════════════
// CITIZEN JOURNEY — Before vs After (Estonia once-only inspired)
// ═══════════════════════════════════════════════════════════════

export const CITIZEN_JOURNEY = {
  before: {
    title: "Sebelum MEDINA CAPITAL",
    subtitle: "Birokrasi Tradisional",
    color: "red",
    steps: [
      { step: "Daftar KTP", time: "2 jam", location: "Kantor Kecamatan", papers: "3 dokumen", desc: "Antri, isi form manual, foto, tunggu cetak" },
      { step: "Buat NPWP", time: "3 jam", location: "Kantor Pajak", papers: "5 dokumen", desc: "Antri, isi form, verifikasi, tunggu NPWP dikirim" },
      { step: "Daftar BPJS", time: "2 jam", location: "Kantor BPJS", papers: "4 dokumen", desc: "Antri, isi form, bayar, tunggu kartu" },
      { step: "Izin Usaha", time: "7 hari", location: "5 instansi", papers: "12 dokumen", desc: "Berkeliling instansi, repeatedly submit data sama" },
      { step: "Pajak Tahunan", time: "5 hari", location: "Konsultan + Kantor Pajak", papers: "20+ dokumen", desc: "Bayar konsultan, antri lapor, verifikasi manual" },
    ],
    totalTime: "19 hari kerja",
    totalVisits: "9 instansi",
    totalPapers: "44 dokumen",
  },
  after: {
    title: "Dengan MEDINA CAPITAL",
    subtitle: "INA GOV Super App",
    color: "emerald",
    steps: [
      { step: "Verifikasi INA GOV ID", time: "3 menit", location: "Mobile App", papers: "0 (biometrik)", desc: "Face recognition + e-KTP, passwordless FIDO2" },
      { step: "Akses 1.247 Layanan", time: "Instan", location: "Satu App", papers: "0 (auto-fill)", desc: "Data terisi otomatis via National Data Exchange" },
      { step: "BPJS Aktif", time: "30 detik", location: "Mobile App", papers: "0", desc: "Auto-enroll via INA GOV ID, bayar digital" },
      { step: "Izin Usaha", time: "15 menit", location: "Mobile App", papers: "0", desc: "AI-assisted, once-only data, e-signature" },
      { step: "Pajak Tahunan", time: "5 menit", location: "Mobile App", papers: "0", desc: "AI auto-fill dari data keuangan, one-click submit" },
    ],
    totalTime: "24 menit",
    totalVisits: "0 (semua digital)",
    totalPapers: "0 (paperless)",
  },
};

// ═══════════════════════════════════════════════════════════════
// FUTURE CIVILIZATION 2045 — Frontier Technology Vision
// Inspired by Japan Society 5.0 + Indonesia Emas 2045
// ═══════════════════════════════════════════════════════════════

export const FRONTIER_TECH = [
  {
    name: "Quantum Computing",
    year: "2032",
    desc: "Quantum-ready national infrastructure untuk cryptography & optimization. Post-quantum crypto migration 2030.",
    icon: "cpu",
    impact: "1000x faster optimization, unbreakable crypto",
    pgaRef: "PGA-097",
    progress: 5,
    color: "from-violet-500 to-purple-700",
  },
  {
    name: "Sovereign Space Tech",
    year: "2030",
    desc: "Satelit nasional untuk konektivitas remote sensing, weather, dan communication. Indonesia sovereign space.",
    icon: "rocket",
    impact: "100% territory coverage, sovereign EO data",
    pgaRef: "PGA-098",
    progress: 12,
    color: "from-blue-600 to-indigo-800",
  },
  {
    name: "AGI Readiness",
    year: "2033",
    desc: "Artificial General Intelligence safety framework & national readiness. AI alignment governance.",
    icon: "brain",
    impact: "Safe AGI development, national AI alignment board",
    pgaRef: "PGA-101",
    progress: 3,
    color: "from-emerald-500 to-teal-700",
  },
  {
    name: "Brain-Computer Interface",
    year: "2035",
    desc: "BCI untuk accessibility, medical, dan human augmentation. Ethical framework & regulation.",
    icon: "fingerprint",
    impact: "Disability accessibility, medical breakthroughs",
    pgaRef: "PGA-102",
    progress: 2,
    color: "from-rose-500 to-pink-700",
  },
  {
    name: "Metaverse Government",
    year: "2031",
    desc: "Virtual government services, digital twin Indonesia, immersive citizen experience.",
    icon: "globe",
    impact: "Digital twin 514 cities, virtual public services",
    pgaRef: "PGA-100",
    progress: 8,
    color: "from-cyan-500 to-blue-700",
  },
  {
    name: "Climate Technology",
    year: "2029",
    desc: "Green data center, renewable energy, carbon tracking blockchain. Net Zero 2060 enabler.",
    icon: "leaf",
    impact: "PUE <1.3, 80% renewable, carbon-neutral 2030",
    pgaRef: "PGA-105",
    progress: 20,
    color: "from-emerald-600 to-green-800",
  },
  {
    name: "Biotech & Digital Health",
    year: "2030",
    desc: "Genomic medicine, AI drug discovery, personalized health. National digital health records.",
    icon: "heart-pulse",
    impact: "Personalized medicine, AI drug discovery",
    pgaRef: "PGA-099",
    progress: 15,
    color: "from-red-500 to-rose-700",
  },
  {
    name: "Ocean Data & Blue Economy",
    year: "2031",
    desc: "Sovereign ocean data platform untuk fisheries, maritime, blue economy. Indonesia archipelagic superpower.",
    icon: "database",
    impact: "Sustainable fisheries, maritime sovereignty",
    pgaRef: "PGA-104",
    progress: 10,
    color: "from-blue-500 to-cyan-700",
  },
];

// ═══════════════════════════════════════════════════════════════
// INTERNATIONAL PARTNERSHIP — World Map Nodes
// ═══════════════════════════════════════════════════════════════

export const PARTNERSHIP_NODES = [
  { region: "Middle East", partners: ["UAE (DIFC, DubaiNow)", "Saudi Arabia (PIF, NEOM)", "Qatar (QIA)"], focus: "Sovereign Fund Collaboration", x: 62, y: 48 },
  { region: "Asia-Pacific", partners: ["Singapore (Temasek, Smart Nation)", "Japan (Society 5.0)", "South Korea (e-Gov)"], focus: "Digital Government Benchmark", x: 80, y: 45 },
  { region: "Europe", partners: ["Estonia (X-Road, e-Residency)", "Finland (MyData)", "Switzerland (Cyber)"], focus: "Digital Society Best Practices", x: 50, y: 35 },
  { region: "North America", partners: ["USA (AI, Cloud)", "Canada (Open Gov)"], focus: "AI & Cloud Innovation", x: 22, y: 38 },
  { region: "South Asia", partners: ["India (Aadhaar, UPI)"], focus: "Scale Strategy & Digital Payment", x: 70, y: 55 },
  { region: "Oceania", partners: ["Australia (DTA)", "New Zealand (Digital Gov)"], focus: "GovTech Partnership", x: 88, y: 75 },
];

// ═══════════════════════════════════════════════════════════════
// SOVEREIGN WEALTH FUND COMPARISON (Extended)
// ═══════════════════════════════════════════════════════════════

export const SWF_COMPARISON = [
  { fund: "PIF (Saudi Arabia)", aum: "$925B", focus: "Vision 2030, giga-projects, tech", rank: 1, sovereign: true },
  { fund: "ADIA (UAE)", aum: "$993B", focus: "Diversified global investment", rank: 2, sovereign: true },
  { fund: "Temasek (Singapore)", aum: "$389B", focus: "Tech, life sciences, sustainability", rank: 7, sovereign: true },
  { fund: "GIC (Singapore)", aum: "$769B", focus: "Long-term diversified", rank: 4, sovereign: true },
  { fund: "DIFC (Dubai)", aum: "Hub", focus: "Financial center, fintech ecosystem", rank: 0, sovereign: false },
  { fund: "MEDINA CAPITAL (Indonesia)", aum: "Rp2.000T+ ($125B)", focus: "Digital ecosystem, sovereign tech, 514 smart city", rank: "Target Top 15", sovereign: true, highlight: true },
];

// ═══════════════════════════════════════════════════════════════
// OPEN GOVERNMENT DATA — Transparency Portal Preview
// Inspired by: US data.gov, UK data.gov.uk, Singapore data.gov.sg
// ═══════════════════════════════════════════════════════════════

export const OPEN_DATA_CATEGORIES = [
  { category: "Ekonomi & Keuangan", datasets: 1247, icon: "banknote", color: "emerald" },
  { category: "Demografi & Sosial", datasets: 892, icon: "users", color: "navy" },
  { category: "Infrastruktur & Lingkungan", datasets: 678, icon: "building-2", color: "amber" },
  { category: "Pemerintahan & Tata Kelola", datasets: 1103, icon: "landmark", color: "digital" },
  { category: "Kesehatan & Kesejahteraan", datasets: 445, icon: "heart-pulse", color: "red" },
  { category: "Pendidikan & Riset", datasets: 567, icon: "graduation-cap", color: "violet" },
];

// ═══════════════════════════════════════════════════════════════
// DIGITAL TRUST & TRANSPARENCY METRICS
// Inspired by: Finland digital trust, Estonia transparency
// ═══════════════════════════════════════════════════════════════

export const DIGITAL_TRUST = [
  { metric: "Trust Index (Citizen)", current: 58, target: 90, benchmark: "Finland 88, Estonia 87" },
  { metric: "Government Transparency", current: 52, target: 92, benchmark: "Estonia 94, Denmark 93" },
  { metric: "Digital Service Satisfaction", current: 48, target: 90, benchmark: "Singapore 92, Korea 91" },
  { metric: "Data Privacy Confidence", current: 45, target: 88, benchmark: "Switzerland 89, Finland 88" },
];
