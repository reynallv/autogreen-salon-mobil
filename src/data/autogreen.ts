export type DetailingModeId = "ceramic" | "polish" | "interior" | "wash";

export interface DetailingHotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  x: number;
  y: number;
}

export interface DetailingMode {
  id: DetailingModeId;
  shortLabel: string;
  name: string;
  code: string;
  accent: string;
  accentSoft: string;
  badge: string;
  image: string;
  imageAlt: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroLead: string;
  chapter2Title: string;
  specsLeft: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  specsRight: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  chapter3Eyebrow: string;
  chapter3Headline: string;
  chapter3Body: string;
  chapter3Pills: string[];
  chapter4Eyebrow: string;
  chapter4Headline: string;
  chapter4Sub: string;
  hotspots: DetailingHotspot[];
  bookingTitle: string;
  bookingNote: string;
  variants: { label: string; duration: string }[];
}

export const AUTOGREEN_BUSINESS = {
  name: "Auto Green Salon Mobil",
  shortName: "auto green.",
  tagline: "Automotive Detailing & Nano Ceramic Coating · Cikarang",
  locationShort: "Jl. Raya Cikarang – Cibarusah, Sukaresmi",
  address:
    "Jl. Raya Cikarang – Cibarusah, Sukaresmi (dekat perbatasan Lippo Cikarang), Kec. Cikarang Selatan, Kab. Bekasi, Jawa Barat",
  hours: "Setiap hari · Konfirmasi jadwal bay & slot pengerjaan via DM / WhatsApp",
  instagramHandle: "@autogreensm01",
  instagramHref: "https://www.instagram.com/autogreensm01/",
  mapsQuery: "Auto Green Salon Mobil Jl Raya Cikarang Cibarusah Sukaresmi Bekasi",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Auto+Green+Salon+Mobil+Cikarang+Cibarusah+Sukaresmi+Bekasi",
};

export const VEHICLE_SIZES = [
  { id: "small", label: "City Car / Hatchback", example: "Brio, Jazz, Yaris, Agya" },
  { id: "medium", label: "SUV / MPV", example: "HR-V, Innova, Xpander, CR-V" },
  { id: "large", label: "Luxury / Large SUV", example: "Fortuner, Pajero, Alphard, Sedan Eropa" },
];

export const DETAILING_MODES: DetailingMode[] = [
  {
    id: "ceramic",
    shortLabel: "Ceramic",
    name: "Nano Ceramic Coating",
    code: "01",
    accent: "#0E7C5B",
    accentSoft: "rgba(14, 124, 91, 0.16)",
    badge: "9H Protection",
    image: "/images/auto-ceramic.jpg",
    imageAlt: "Kilau bodi mobil hitam setelah aplikasi Nano Ceramic Coating",
    heroEyebrow: "01 — PROTEKSI CAT & KILAU KACA",
    heroHeadline: "Kilau cermin. Proteksi jangka panjang.",
    heroLead:
      "Lapisan Nano Ceramic Coating untuk menjaga cat mobil tetap deep wet-look, hidrofobik terhadap air hujan, dan terlindung dari oksidasi serta jamur bodi di jalanan Cikarang.",
    chapter2Title: "SPESIFIKASI COATING",
    specsLeft: [
      { label: "PROTEKSI", value: "NANO 9H", sub: "Lapisan hidrofobik & anti-UV" },
      { label: "PREP STAGE", value: "MULTI-STEP", sub: "Dekontaminasi + paint correction" },
    ],
    specsRight: [
      { label: "DURASI BAY", value: "1–2 HARI", sub: "Termasuk inspeksi & curing awal" },
      { label: "GARANSI", value: "MAINTENANCE", sub: "Cek berkala & top-up coating" },
    ],
    chapter3Eyebrow: "03 — HYDROPHOBIC & GLOSS DEPTH",
    chapter3Headline: "Air meluncur bebas. Kotoran sulit menempel.",
    chapter3Body:
      "Sebelum cairan ceramic diaplikasikan, panel cat dibersihkan dari aspal, debu besi, dan swirl mark agar ikatan coating sempurna dan refleksi cat terlihat tajam seperti kaca.",
    chapter3Pills: ["Efek Daun Talas", "Anti Sinar UV", "Deep Wet-Look", "Inspeksi LED"],
    chapter4Eyebrow: "04 — AREA PROTEKSI COATING",
    chapter4Headline: "Perlindungan menyeluruh di setiap panel eksterior.",
    chapter4Sub: "Sentuh titik inspeksi untuk melihat area yang ditangani pada paket coating.",
    hotspots: [
      {
        id: "hood",
        label: "Kap & Atap",
        title: "Panel Horizontal Anti-UV",
        detail: "Area paling rentan paparan matahari & air hujan dilapisi merata untuk mencegah kusam dan water spot.",
        x: 34,
        y: 36,
      },
      {
        id: "glass",
        label: "Kaca & Lampu",
        title: "Glass Water Repellent",
        detail: "Pembersihan jamur kaca diikuti lapisan penolak air agar visibilitas tetap jernih saat hujan deras.",
        x: 62,
        y: 32,
      },
      {
        id: "fender",
        label: "Bodi & Trim",
        title: "Panel Samping & Trim Hitam",
        detail: "Menjaga kedalaman warna cat pintu serta mengembalikan warna hitam pekat pada trim plastik eksterior.",
        x: 52,
        y: 66,
      },
    ],
    bookingTitle: "Reservasi Nano Ceramic Coating.",
    bookingNote:
      "Pilih ukuran kendaraan dan paket coating, lalu konfirmasi slot bay pengerjaan langsung ke admin Auto Green Salon Mobil.",
    variants: [
      { label: "Nano Ceramic 1–2 Layer", duration: "1 hari" },
      { label: "Full Package Coating + Kaca", duration: "1–2 hari" },
      { label: "Coating Maintenance / Top-Up", duration: "3–4 jam" },
    ],
  },
  {
    id: "polish",
    shortLabel: "Polish",
    name: "Paint Correction & Poles",
    code: "02",
    accent: "#D9381E",
    accentSoft: "rgba(217, 56, 30, 0.16)",
    badge: "Swirl Removal",
    image: "/images/auto-polish.jpg",
    imageAlt: "Proses poles bodi dan paint correction untuk menghilangkan swirl mark",
    heroEyebrow: "02 — KOREKSI CAT EKSTERIOR",
    heroHeadline: "Hapus baret halus. Kembalikan warna asli.",
    heroLead:
      "Poles bodi bertahap menggunakan mesin dual-action & compound terukur untuk mengurangi swirl mark, hologram bekas cuci, oksidasi, dan noda jamur membandel.",
    chapter2Title: "SPESIFIKASI POLES",
    specsLeft: [
      { label: "TARGET", value: "SWIRL FREE", sub: "Baret halus & hologram memudar" },
      { label: "METODE", value: "2–3 STEP", sub: "Compounding, polishing, finishing" },
    ],
    specsRight: [
      { label: "DURASI BAY", value: "4–7 JAM", sub: "Tergantung kondisi & ukuran mobil" },
      { label: "KEAMANAN", value: "CLEAR COAT", sub: "Aman tanpa mengikis berlebihan" },
    ],
    chapter3Eyebrow: "03 — CLARITY RESTORATION",
    chapter3Headline: "Refleksi tajam tanpa efek kabut.",
    chapter3Body:
      "Setiap panel diperiksa di bawah lampu inspeksi khusus untuk memetakan tingkat baret sebelum memilih kombinasi pad dan compound yang paling aman bagi ketebalan clear coat mobil Anda.",
    chapter3Pills: ["Dual-Action Machine", "Tar & Iron Removal", "Jamur Bodi", "Sealant Wax"],
    chapter4Eyebrow: "04 — DETAIL KOREKSI PANEL",
    chapter4Headline: "Presisi hingga celah emblem dan lekuk bodi.",
    chapter4Sub: "Klik titik detail untuk melihat fokus pengerjaan Paint Correction.",
    hotspots: [
      {
        id: "swirl",
        label: "Swirl Mark",
        title: "Eliminasi Jaring Laba-Laba",
        detail: "Menyamarkan guratan melingkar yang muncul akibat teknik cuci kurang tepat atau lap kasar.",
        x: 38,
        y: 44,
      },
      {
        id: "headlamp",
        label: "Headlamp",
        title: "Poles Mika Lampu",
        detail: "Mengurangi kekuningan dan kusam pada mika lampu depan agar sorot lampu kembali optimal.",
        x: 68,
        y: 54,
      },
      {
        id: "emblem",
        label: "Celah & Trim",
        title: "Detailing Celah Emblem",
        detail: "Kerak kotoran di sekitar emblem, handle pintu, dan list kaca dibersihkan sebelum finishing sealant.",
        x: 48,
        y: 72,
      },
    ],
    bookingTitle: "Jadwalkan Paint Correction.",
    bookingNote:
      "Sangat ideal untuk mobil harian yang mulai kusam, persiapan sebelum dijual, atau sebelum aplikasi Nano Ceramic Coating.",
    variants: [
      { label: "1-Step Gloss Enhancement", duration: "3–4 jam" },
      { label: "Multi-Step Paint Correction", duration: "5–7 jam" },
      { label: "Full Poles Bodi + Jamur Kaca", duration: "5–6 jam" },
    ],
  },
  {
    id: "interior",
    shortLabel: "Interior",
    name: "Interior Detailing",
    code: "03",
    accent: "#1E4BE6",
    accentSoft: "rgba(30, 75, 230, 0.16)",
    badge: "Deep Cabin",
    image: "/images/auto-interior.jpg",
    imageAlt: "Kabin interior mobil bersih dan terawat setelah deep interior detailing",
    heroEyebrow: "03 — DEEP CABIN SANITIZATION",
    heroHeadline: "Kabin higienis. Nyaman untuk keluarga.",
    heroLead:
      "Pembersihan mendalam untuk jok kulit atau fabric, plafon, karpet dasar, dashboard, door trim, dan kisi AC agar kabin bebas debu, noda tumpahan, dan bau apek.",
    chapter2Title: "SPESIFIKASI INTERIOR",
    specsLeft: [
      { label: "CAKUPAN", value: "FULL CABIN", sub: "Jok, plafon, karpet, panel pintu" },
      { label: "PERAWATAN", value: "LEATHER CARE", sub: "Conditioner khusus jok kulit" },
    ],
    specsRight: [
      { label: "DURASI BAY", value: "3–5 JAM", sub: "Termasuk pengeringan kabin" },
      { label: "FINISHING", value: "MATTE OEM", sub: "Tidak berminyak & tidak lengket" },
    ],
    chapter3Eyebrow: "03 — FACTORY FRESH FEEL",
    chapter3Headline: "Bersih sampai sela yang jarang tersentuh.",
    chapter3Body:
      "Menggunakan sikat detailing lembut, vacuum ekstraktor, dan cairan pembersih pH seimbang yang aman untuk material kulit, suede, plastik soft-touch, maupun panel piano black.",
    chapter3Pills: ["Vacuum Ekstraktor", "Plafon & Karpet", "Kondisioner Kulit", "Non-Greasy Dressing"],
    chapter4Eyebrow: "04 — ZONA KABIN DETAILING",
    chapter4Headline: "Setiap permukaan kabin kembali segar seperti baru.",
    chapter4Sub: "Pilih titik zona kabin untuk melihat proses perawatannya.",
    hotspots: [
      {
        id: "dash",
        label: "Dashboard & AC",
        title: "Panel Instrumen & Kisi AC",
        detail: "Debu di celah tombol, setir, dan kisi AC dibersihkan detail lalu dilapisi proteksi UV matte.",
        x: 42,
        y: 38,
      },
      {
        id: "seat",
        label: "Jok & Jahitan",
        title: "Deep Clean Jok Kulit / Fabric",
        detail: "Noda keringat, kopi, atau debu di lipatan jok diangkat lalu diberi kondisioner agar tidak retak.",
        x: 64,
        y: 58,
      },
      {
        id: "carpet",
        label: "Karpet & Door Trim",
        title: "Karpet Dasar & Bagasi",
        detail: "Penyedotan debu mendalam dan pembersihan noda alas kaki agar udara kabin tetap segar.",
        x: 34,
        y: 70,
      },
    ],
    bookingTitle: "Booking Interior Detailing.",
    bookingNote:
      "Cocok untuk mobil keluarga, mobil setelah perjalanan jauh, atau mobil bekas yang ingin terasa segar kembali.",
    variants: [
      { label: "Interior Detailing Standard", duration: "3–4 jam" },
      { label: "Deep Interior + Bongkar Jok", duration: "5–6 jam" },
      { label: "Interior + Fogging / Odor Care", duration: "4 jam" },
    ],
  },
  {
    id: "wash",
    shortLabel: "Wash & Engine",
    name: "Premium Wash & Engine",
    code: "04",
    accent: "#2F3B42",
    accentSoft: "rgba(47, 59, 66, 0.16)",
    badge: "Daily Care",
    image: "/images/auto-wash.jpg",
    imageAlt: "Cuci mobil premium snow foam dan detailing ruang mesin",
    heroEyebrow: "04 — CUCI PREMIUM & RUANG MESIN",
    heroHeadline: "Cuci aman anti-baret. Mesin rapi bersih.",
    heroLead:
      "Perawatan rutin dengan snow foam pH-neutral, teknik dua ember, pengeringan microfiber bersih, hingga pembersihan ruang mesin dari kerak oli dan debu jalanan.",
    chapter2Title: "SPESIFIKASI WASH",
    specsLeft: [
      { label: "SHAMPOO", value: "PH NEUTRAL", sub: "Aman untuk mobil sudah coating" },
      { label: "ENGINE BAY", value: "DEGREASE", sub: "Aman bagi soket & kelistrikan" },
    ],
    specsRight: [
      { label: "DURASI BAY", value: "1–2 JAM", sub: "Bisa ditunggu di ruang tunggu" },
      { label: "VELG & BAN", value: "WHEEL CARE", sub: "Pembersihan debu rem & semir" },
    ],
    chapter3Eyebrow: "03 — SAFE MAINTENANCE ROUTINE",
    chapter3Headline: "Kebiasaan cuci yang tepat menjaga kilau bertahun-tahun.",
    chapter3Body:
      "Berbeda dari cuci cepat biasa, setiap tahap pre-wash mengangkat pasir terlebih dahulu sebelum kontak spons agar risiko swirl mark pada cat mobil ditekan seminimal mungkin.",
    chapter3Pills: ["Snow Foam Pre-Wash", "Aman untuk Coating", "Velg & Kolong", "Engine Dressing"],
    chapter4Eyebrow: "04 — DETAIL CUCI & MESIN",
    chapter4Headline: "Rapi dari velg bawah hingga ruang kap mesin.",
    chapter4Sub: "Klik titik detail untuk melihat standar perawatan rutin Auto Green.",
    hotspots: [
      {
        id: "foam",
        label: "Snow Foam",
        title: "Pre-Wash pH Neutral",
        detail: "Busa tebal melunakkan lumpur dan debu industri Cikarang sebelum pembilasan tekanan terukur.",
        x: 36,
        y: 38,
      },
      {
        id: "engine",
        label: "Engine Bay",
        title: "Pembersihan Ruang Mesin",
        detail: "Kerak oli dan debu di cover mesin dibersihkan hati-hati lalu diberi dressing matte tahan panas.",
        x: 64,
        y: 44,
      },
      {
        id: "wheel",
        label: "Velg & Ban",
        title: "Wheel Barrel & Tire Dressing",
        detail: "Sikat khusus velg membersihkan debu kampas rem tanpa menggores permukaan alloy.",
        x: 48,
        y: 70,
      },
    ],
    bookingTitle: "Jadwalkan Premium Wash / Engine.",
    bookingNote:
      "Tersedia untuk perawatan mingguan, cuci perawatan pasca-coating, maupun paket lengkap bersama engine detailing.",
    variants: [
      { label: "Premium Detailing Wash", duration: "60–90 mnt" },
      { label: "Engine Bay Detailing", duration: "90 mnt" },
      { label: "Combo Premium Wash + Engine + Jamur Kaca", duration: "2–3 jam" },
    ],
  },
];

export const AUTOGREEN_MENU = [
  {
    category: "Coating",
    name: "Nano Ceramic Coating (1–2 Layer)",
    duration: "1 hari",
    tag: "Best Seller",
    desc: "Proteksi cat hidrofobik 9H termasuk cuci dekontaminasi, poles koreksi cat, dan aplikasi coating.",
  },
  {
    category: "Coating",
    name: "Full Package Coating + Glass Coating",
    duration: "1–2 hari",
    tag: "Complete",
    desc: "Perlindungan menyeluruh bodi, kaca, trim plastik eksterior, dan velg untuk efek kilau maksimal.",
  },
  {
    category: "Poles",
    name: "Multi-Step Paint Correction",
    duration: "5–7 jam",
    desc: "Koreksi baret halus, swirl mark, oksidasi, dan noda jamur bodi menggunakan mesin dual-action.",
  },
  {
    category: "Poles",
    name: "Poles Jamur Kaca & Headlamp",
    duration: "2 jam",
    desc: "Menghilangkan kerak air pada seluruh kaca dan mengembalikan kejernihan mika lampu depan.",
  },
  {
    category: "Interior",
    name: "Deep Interior Detailing",
    duration: "3–5 jam",
    tag: "Family Pick",
    desc: "Pembersihan detail jok kulit/fabric, plafon, dashboard, door trim, dan karpet dasar.",
  },
  {
    category: "Interior",
    name: "Interior + Sanitasi Kabin",
    duration: "4–5 jam",
    desc: "Perawatan kabin menyeluruh ditambah penyegaran udara AC untuk menghilangkan bau apek.",
  },
  {
    category: "Wash & Engine",
    name: "Premium Snow Foam Wash",
    duration: "60–90 mnt",
    desc: "Cuci mobil aman pH-neutral yang ramah untuk mobil sudah ceramic coating, lengkap dengan vacuum kabin.",
  },
  {
    category: "Wash & Engine",
    name: "Engine Bay Detailing",
    duration: "90 mnt",
    desc: "Pembersihan ruang mesin dari debu & sisa oli dengan proteksi komponen kelistrikan dan finishing matte.",
  },
];

export const AUTOGREEN_STEPS = [
  {
    num: "01",
    title: "Inspeksi Cat & Kondisi Mobil",
    desc: "Tim memeriksa kondisi cat di bawah lampu inspeksi, mengecek jamur kaca, dan merekomendasikan paket sesuai kebutuhan mobil Anda.",
  },
  {
    num: "02",
    title: "Dekontaminasi & Pengerjaan Bay",
    desc: "Setiap tahapan — mulai dari cuci snow foam, poles, interior, hingga aplikasi coating — dikerjakan terukur di area workshop terlindung.",
  },
  {
    num: "03",
    title: "Final QC & Panduan Perawatan",
    desc: "Pengecekan ulang seluruh panel sebelum serah terima, lengkap dengan panduan perawatan cuci agar kilau tahan lama.",
  },
];

export const AUTOGREEN_FAQS = [
  {
    q: "Di mana lokasi Auto Green Salon Mobil?",
    a: "Berlokasi di Jl. Raya Cikarang – Cibarusah, Sukaresmi (dekat perbatasan Lippo Cikarang), Bekasi. Mudah diakses dari area Lippo Cikarang, EJIP, dan Deltamas.",
  },
  {
    q: "Berapa lama pengerjaan Nano Ceramic Coating?",
    a: "Umumnya membutuhkan waktu 1 hingga 2 hari tergantung ukuran kendaraan (City Car, SUV/MPV, atau Large SUV) serta kondisi awal cat sebelum dipoles.",
  },
  {
    q: "Apakah mobil yang sudah coating boleh dicuci di sini?",
    a: "Sangat disarankan. Kami menggunakan shampoo pH-neutral dan lap microfiber khusus agar lapisan hidrofobik coating tetap awet dan minim baret halus.",
  },
  {
    q: "Bagaimana cara cek estimasi harga sesuai tipe mobil?",
    a: "Harga menyesuaikan ukuran kendaraan dan paket yang dipilih. Anda bisa pilih tipe mobil di form reservasi di halaman ini atau kirim pesan langsung ke Instagram @autogreensm01.",
  },
];
