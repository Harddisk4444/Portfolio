import type { GallerySlide } from './gallery';
import type { LocalizedText } from './types';

export interface WorkHighlight {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  thumbMode: 'thumbs' | 'pills';
  slides: GallerySlide[];
  links: { label: LocalizedText; url: string }[];
}

const fbPhoto = (fbid: string) => `https://www.facebook.com/photo/?fbid=${fbid}&set=a.1240868353303788`;
const ALBUM_URL = 'https://www.facebook.com/media/set/?set=a.1240868353303788&type=3';

const CYBER_GALLERY_SLIDES: GallerySlide[] = [
  {
    src: './assets/images/gallery/cyber-isc2-preview.webp',
    fullSrc: './assets/images/certificates/Certified in Cybersecurity (CC)- 2024.jpg',
    width: 800,
    height: 500,
    fit: 'contain',
    badge: 'ISC2 · Global Cert',
    shortLabel: { th: '01 · ISC2 CC', en: '01 · ISC2 CC' },
    verifyUrl: fbPhoto('1585293075527979'),
    alt: { th: 'วุฒิบัตรสากล ISC2 Certified in Cybersecurity (CC)', en: 'ISC2 Certified in Cybersecurity (CC) certificate' },
    caption: { th: 'ISC2 Certified in Cybersecurity (CC) — วุฒิบัตรสากลด้านความมั่นคงปลอดภัยไซเบอร์ (Active ถึง พ.ย. 2027)', en: 'ISC2 Certified in Cybersecurity (CC) — global security certification active through Nov 2027.' }
  },
  {
    src: './assets/images/certificates/PSRU CYBER HACKATHON 2023 - 02.jpg',
    width: 2048,
    height: 1449,
    fit: 'contain',
    badge: '1st Runner-Up · NCSA/PSRU',
    shortLabel: { th: '02 · PSRU Award', en: '02 · PSRU Award' },
    verifyUrl: fbPhoto('1330780830979206'),
    alt: { th: 'รางวัลรองชนะเลิศอันดับ 1 PSRU Cyber Hackathon 2023 ทีม Cypher', en: '1st Runner-Up award at PSRU Cyber Hackathon 2023' },
    caption: { th: 'รางวัลรองชนะเลิศอันดับ 1 ระดับมหาวิทยาลัย — PSRU Cyber Hackathon 2023 (ทีม Cypher)', en: '1st Runner-Up University Level — PSRU Cyber Hackathon 2023 (Team Cypher).' }
  },
  {
    src: './assets/images/certificates/AttackIQ Foundations of Cyber Threat Intelligence - 2026.jpg',
    width: 1400,
    height: 991,
    fit: 'contain',
    badge: 'AttackIQ · Oct 2026',
    shortLabel: { th: '03 · AttackIQ CTI', en: '03 · AttackIQ CTI' },
    verifyUrl: fbPhoto('2107369453320336'),
    alt: { th: 'Foundations of Cyber Threat Intelligence (0.75 CPE) — AttackIQ Academy', en: 'AttackIQ Academy Cyber Threat Intelligence certificate' },
    caption: { th: 'Foundations of Cyber Threat Intelligence (0.75 CPE) — AttackIQ Academy (Oct 2026)', en: 'Foundations of Cyber Threat Intelligence (0.75 CPE) — AttackIQ Academy (Oct 2026).' }
  },
  {
    src: './assets/images/certificates/Certified Cybersecurity Educator Professional (CCEP) - 2025.jpg',
    width: 2048,
    height: 1583,
    fit: 'contain',
    badge: 'Red Team Leaders · Dec 2025',
    shortLabel: { th: '04 · CCEP', en: '04 · CCEP' },
    verifyUrl: fbPhoto('1882309245826359'),
    alt: { th: 'Certified Cybersecurity Educator Professional (CCEP)', en: 'Certified Cybersecurity Educator Professional (CCEP) certificate' },
    caption: { th: 'Certified Cybersecurity Educator Professional (CCEP) — Red Team Leaders / NCSA (Dec 2025)', en: 'Certified Cybersecurity Educator Professional (CCEP) — Red Team Leaders / NCSA (Dec 2025).' }
  },
  {
    src: './assets/images/certificates/Threat Hunting Endgame Workshop 2025.jpg',
    width: 2048,
    height: 1444,
    fit: 'contain',
    badge: 'UK Gov / BAE · Nov 2025',
    shortLabel: { th: '05 · Threat Hunting', en: '05 · Threat Hunting' },
    verifyUrl: fbPhoto('1860383841352233'),
    alt: { th: 'Threat Hunting Endgame Workshop — UK Gov / NCSA / BSSN / BAE Systems', en: 'Threat Hunting Endgame Workshop certificate' },
    caption: { th: 'Threat Hunting Endgame Workshop — อบรมนานาชาติโดย UK Gov / NCSA / BSSN / BAE Systems (Nov 2025)', en: 'International Threat Hunting Endgame Workshop by UK Gov / NCSA / BSSN / BAE Systems (Nov 2025).' }
  },
  {
    src: './assets/images/certificates/NCSA Quantum-Era Information Systems Readiness - 2026.jpg',
    width: 1400,
    height: 1050,
    fit: 'contain',
    badge: 'NCSA · May 2026',
    shortLabel: { th: '06 · NCSA Quantum', en: '06 · NCSA Quantum' },
    verifyUrl: fbPhoto('2021072455283370'),
    alt: { th: 'การเตรียมความพร้อมระบบสารสนเทศเพื่อเข้าสู่ยุคควอนตัม — NCSA Thailand', en: 'NCSA Post-Quantum Readiness certificate' },
    caption: { th: 'การเตรียมความพร้อมระบบสารสนเทศเพื่อเข้าสู่ยุคควอนตัม — สกมช. / NCSA Thailand (May 2026)', en: 'Post-Quantum Information Systems Readiness Workshop — NCSA Thailand (May 2026).' }
  },
  {
    src: './assets/images/certificates/dfir - 2024_02.jpg',
    width: 2048,
    height: 1447,
    fit: 'contain',
    badge: 'Group-IB · 2024',
    shortLabel: { th: '07 · Group-IB MXDR', en: '07 · Group-IB MXDR' },
    verifyUrl: fbPhoto('1430153367708618'),
    alt: { th: 'TI & MXDR / DFIR / Threat Hunting Practical Training — Group-IB', en: 'Group-IB TI, MXDR, DFIR & Threat Hunting certificate' },
    caption: { th: 'TI & MXDR / DFIR / Threat Hunting Practical Training — Group-IB (2024)', en: 'TI & MXDR / DFIR / Threat Hunting Practical Training — Group-IB (2024).' }
  },
  {
    src: './assets/images/certificates/dfir - 2024.jpg',
    width: 2000,
    height: 1414,
    fit: 'contain',
    badge: 'ThaiCERT / Group-IB',
    shortLabel: { th: '08 · ThaiCERT DFIR', en: '08 · ThaiCERT DFIR' },
    verifyUrl: fbPhoto('1404795026911119'),
    alt: { th: 'หลักสูตรการตอบสนองและรับมือภัยคุกคามทางไซเบอร์ภาคปฏิบัติ (DFIR)', en: 'NCSA / ThaiCERT / Group-IB Hands-on DFIR certificate' },
    caption: { th: 'หลักสูตรการตอบสนองและรับมือภัยคุกคามภาคปฏิบัติ (DFIR) — NCSA / ThaiCERT / Group-IB (2024)', en: 'Hands-On Incident Response & DFIR Training — NCSA / ThaiCERT / Group-IB (2024).' }
  },
  {
    src: './assets/images/certificates/Network Defense Essentials - 2023.jpg',
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'EC-Council · Nov 2023',
    shortLabel: { th: '09 · EC-Council NDE', en: '09 · EC-Council NDE' },
    verifyUrl: fbPhoto('1366693534054602'),
    alt: { th: 'Network Defense Essentials (NDE) — EC-Council', en: 'EC-Council Network Defense Essentials certificate' },
    caption: { th: 'Network Defense Essentials (NDE) — EC-Council (Firewall, IDS/IPS & Secure Network)', en: 'Network Defense Essentials (NDE) — EC-Council (Nov 2023).' }
  },
  {
    src: './assets/images/certificates/Ethical Hacking Essentials - 2023.jpg',
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'EC-Council · Nov 2023',
    shortLabel: { th: '10 · EC-Council EHE', en: '10 · EC-Council EHE' },
    verifyUrl: fbPhoto('1366693550721267'),
    alt: { th: 'Ethical Hacking Essentials (EHE) — EC-Council', en: 'EC-Council Ethical Hacking Essentials certificate' },
    caption: { th: 'Ethical Hacking Essentials (EHE) — EC-Council (ตรวจช่องโหว่เว็บและทดสอบเจาะระบบ)', en: 'Ethical Hacking Essentials (EHE) — EC-Council (Nov 2023).' }
  },
  {
    src: './assets/images/certificates/Digital Forensics Essentials - 2023.jpg',
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'EC-Council · Nov 2023',
    shortLabel: { th: '11 · EC-Council DFE', en: '11 · EC-Council DFE' },
    verifyUrl: fbPhoto('1366693537387935'),
    alt: { th: 'Digital Forensics Essentials (DFE) — EC-Council', en: 'EC-Council Digital Forensics Essentials certificate' },
    caption: { th: 'Digital Forensics Essentials (DFE) — EC-Council (พิสูจน์หลักฐานดิจิทัลและการสืบสวนเหตุ)', en: 'Digital Forensics Essentials (DFE) — EC-Council (Nov 2023).' }
  },
  {
    src: './assets/images/certificates/Cybersecurity Foundation Course - 2024.jpg',
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'NCSA · 21 hrs',
    shortLabel: { th: '12 · NCSA 21h', en: '12 · NCSA 21h' },
    verifyUrl: fbPhoto('1570172617040025'),
    alt: { th: 'Cybersecurity Foundation Course (21 hrs) — NCSA', en: 'NCSA Cybersecurity Foundation 21-hour certificate' },
    caption: { th: 'Cybersecurity Foundation Course (21 ชั่วโมง) — NCSA e-Learning (Aug 2024)', en: 'Cybersecurity Foundation Course (21 hrs) — NCSA e-Learning (Aug 2024).' }
  },
  {
    src: './assets/images/certificates/Basic Cybersecurity - 2023.jpg',
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'NCSA THNCA',
    shortLabel: { th: '13 · Basic Cyber', en: '13 · Basic Cyber' },
    verifyUrl: fbPhoto('1336439560413333'),
    alt: { th: 'Basic Cybersecurity — NCSA THNCA MOOC', en: 'NCSA THNCA MOOC Basic Cybersecurity certificate' },
    caption: { th: 'Basic Cybersecurity — NCSA THNCA MOOC (Sep 2023)', en: 'Basic Cybersecurity — NCSA THNCA MOOC (Sep 2023).' }
  },
  {
    src: './assets/images/certificates/NCSA AI CTF 2026.jpg',
    width: 1400,
    height: 990,
    fit: 'contain',
    badge: 'NCSA · Mar 2026',
    shortLabel: { th: '14 · AI CTF 2026', en: '14 · AI CTF 2026' },
    verifyUrl: ALBUM_URL,
    alt: { th: 'NCSA AI CTF 2026 Thailand Tournament', en: 'NCSA AI CTF 2026 Thailand Tournament certificate' },
    caption: { th: 'NCSA AI CTF 2026 Thailand Tournament — แข่งขันแก้โจทย์ความปลอดภัยระบบ AI (Mar 2026)', en: 'NCSA AI CTF 2026 Thailand Tournament — AI security & defensive CTF (Mar 2026).' }
  },
  {
    src: "./assets/images/certificates/Thailand's National Cyber Exercise 2025 (NCX 2025).jpg",
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'NCSA · NCX 2025',
    shortLabel: { th: '15 · NCX 2025', en: '15 · NCX 2025' },
    verifyUrl: fbPhoto('1933322450725038'),
    alt: { th: "Thailand's National Cyber Exercise 2025 (NCX 2025)", en: 'National Cyber Exercise 2025 (NCX 2025) certificate' },
    caption: { th: "Thailand's National Cyber Exercise 2025 (NCX 2025) — ฝึกซ้อมรับมือภัยไซเบอร์ระดับชาติ", en: "Thailand's National Cyber Exercise 2025 (NCX 2025) — national CII defense exercise." }
  },
  {
    src: "./assets/images/certificates/Thailand's National Cyber Exercise 2024.jpg",
    width: 2048,
    height: 1448,
    fit: 'contain',
    badge: 'NCSA · NCX 2024',
    shortLabel: { th: '16 · NCX 2024', en: '16 · NCX 2024' },
    verifyUrl: fbPhoto('1663229381067681'),
    alt: { th: "Thailand's National Cyber Exercise 2024 (NCX 2024)", en: 'National Cyber Exercise 2024 (NCX 2024) certificate' },
    caption: { th: "Thailand's National Cyber Exercise 2024 (NCX 2024) — ฝึกซ้อมรับมือภัยไซเบอร์ระดับชาติ", en: "Thailand's National Cyber Exercise 2024 (NCX 2024) — national cyber exercise." }
  },
  {
    src: './assets/images/certificates/Thailand Cyber Top Talent 2024.jpg',
    width: 2048,
    height: 1449,
    fit: 'contain',
    badge: 'NCSA / Huawei · 2024',
    shortLabel: { th: '17 · Top Talent 24', en: '17 · Top Talent 24' },
    verifyUrl: fbPhoto('1573339500056670'),
    alt: { th: 'Thailand Cyber Top Talent 2024', en: 'Thailand Cyber Top Talent 2024 certificate' },
    caption: { th: 'Thailand Cyber Top Talent 2024 — แข่งขัน CTF ระดับประเทศ (NCSA / THNCA / Huawei)', en: 'Thailand Cyber Top Talent 2024 — national CTF championship (Team 9tun).' }
  },
  {
    src: './assets/images/certificates/PSRU CYBER HACKATHON 2023.jpg',
    width: 2048,
    height: 1449,
    fit: 'contain',
    badge: 'NCSA / PSRU · 21 hrs',
    shortLabel: { th: '18 · PSRU 21h', en: '18 · PSRU 21h' },
    verifyUrl: fbPhoto('1329827757741180'),
    alt: { th: 'PSRU Cyber Hackathon 2023 (21 hrs)', en: 'PSRU Cyber Hackathon 2023 21-hour certificate' },
    caption: { th: 'PSRU Cyber Hackathon 2023 (21 ชั่วโมงเต็ม) — แข่งขันโจทย์โจมตีและป้องกันระบบจริง', en: 'PSRU Cyber Hackathon 2023 — 21-hour hands-on attack/defense competition.' }
  },
  {
    src: './assets/images/certificates/DownUnderCTF - 2023.jpg',
    width: 1755,
    height: 1241,
    fit: 'contain',
    badge: 'International CTF',
    shortLabel: { th: '19 · DownUnderCTF', en: '19 · DownUnderCTF' },
    verifyUrl: fbPhoto('1329827694407853'),
    alt: { th: 'DownUnderCTF 2023 (อันดับ 684 จาก 2,076 ทีม)', en: 'DownUnderCTF 2023 certificate (684 / 2,076 Teams)' },
    caption: { th: 'DownUnderCTF 2023 (อันดับ 684 / 2,076 ทีมทั่วโลก) — โจทย์ Web, Crypto & Reverse Engineering', en: 'DownUnderCTF 2023 (Rank 684 / 2,076 global teams) — Web, Crypto & Reverse.' }
  }
];

export const WORK_HIGHLIGHTS: WorkHighlight[] = [
  {
    id: 'work-soulhunt',
    tag: { th: 'Roblox + เว็บหลัก · 5 ภาพจริง', en: 'Roblox + Official Web · 5 Real Frames' },
    title: {
      th: 'Soul Hunt — เกม Action RPG และเว็บ soulhunt.ggsk.dev',
      en: 'Soul Hunt — Roblox Action RPG & Official Site'
    },
    summary: {
      th: 'พัฒนาครบวงจรทั้งตัวเกมใน Roblox (Luau Client/Server, Combat AI, Spirit Rings, DataStore, UI มือถือ) และเว็บไซต์หลัก 2 ภาษา soulhunt.ggsk.dev ที่โหลดไวและรองรับทุกหน้าจอ',
      en: 'Built end-to-end: the Roblox Action RPG (Luau combat, Spirit Rings, DataStore, mobile UI) plus its fast bilingual website at soulhunt.ggsk.dev.'
    },
    thumbMode: 'thumbs',
    slides: [
      {
        src: './assets/images/projects/soulhunt-web.webp',
        width: 800,
        height: 500,
        badge: 'Official Website',
        alt: { th: 'หน้าแรกจริงของเว็บไซต์ soulhunt.ggsk.dev', en: 'Live screenshot of soulhunt.ggsk.dev' },
        caption: { th: 'หน้าแรกเว็บ soulhunt.ggsk.dev — ออกแบบและเขียนโค้ดเองทั้งระบบ 2 ภาษา', en: 'Official bilingual website soulhunt.ggsk.dev built from scratch.' }
      },
      {
        src: './assets/images/projects/soulhunt-gameplay.webp',
        width: 800,
        height: 450,
        badge: 'In-Game HUD',
        alt: { th: 'ภาพเกมเพลย์จริงในเกม Soul Hunt บน Roblox', en: 'Real in-game screenshot of Soul Hunt on Roblox' },
        caption: { th: 'หน้าจอเล่นจริงใน Roblox — แถบสกิล มินิแมพ และวงแหวนพลังรองรับมือถือ', en: 'Live Roblox gameplay screen with custom combat HUD and mobile controls.' }
      },
      {
        src: './assets/images/gallery/web-soulhunt-guide.webp',
        width: 800,
        height: 500,
        badge: 'Web Guide UI',
        alt: { th: 'หน้าคู่มือเกมเพลย์บนเว็บ soulhunt.ggsk.dev', en: 'Guide section on soulhunt.ggsk.dev' },
        caption: { th: 'หน้าคู่มือระบบการเล่นบน soulhunt.ggsk.dev', en: 'Interactive gameplay overview section on soulhunt.ggsk.dev.' }
      },
      {
        src: './assets/images/gallery/roblox-rings.webp',
        width: 800,
        height: 500,
        badge: 'Spirit Rings VFX',
        alt: { th: 'ระบบวงแหวนวิญญาณและ VFX ในเกม Soul Hunt', en: 'Spirit Rings system and VFX in Soul Hunt' },
        caption: { th: 'ระบบ Spirit Rings 4 ระดับ พร้อมเอฟเฟกต์ VFX และเช็กสิทธิ์ฝั่ง Server', en: 'Multi-grade Spirit Ring VFX & server-authoritative progression.' }
      },
      {
        src: './assets/images/gallery/web-soulhunt-responsive.webp',
        width: 800,
        height: 500,
        badge: 'Desktop + Mobile',
        alt: { th: 'มุมมอง Responsive ทั้งเดสก์ท็อปและมือถือของ soulhunt.ggsk.dev', en: 'Desktop and mobile responsive layouts of soulhunt.ggsk.dev' },
        caption: { th: 'รองรับทั้ง Desktop และ Mobile (390px) สลับภาษา TH/EN ได้ทันที', en: 'Responsive desktop + mobile layout with instant TH/EN switching.' }
      }
    ],
    links: [
      { label: { th: 'เปิดเว็บเกม', en: 'Open Site' }, url: 'https://soulhunt.ggsk.dev/' },
      { label: { th: 'เล่นบน Roblox', en: 'Play on Roblox' }, url: 'https://www.roblox.com/games/74464811278655' }
    ]
  },
  {
    id: 'work-media',
    tag: { th: 'Video, 3D GFX & AI Pipeline · 5 ภาพจริง', en: 'Video, 3D GFX & AI Pipeline · 5 Real Frames' },
    title: {
      th: 'คลิปสั้น Reels/TikTok, ปก 3D GFX และระบบ GGSK Autopilot',
      en: 'Short-Form Video, Blender 3D Artwork & GGSK Autopilot'
    },
    summary: {
      th: 'งานตัดต่อคลิปแนวตั้งจังหวะกระชับพร้อม Motion Card อ่านง่ายบนมือถือ, ภาพคีย์อาร์ต/ปกเกม 3D และระบบ AI Autopilot ที่ช่วยสร้างการ์ดข่าวและสไลด์คอนเทนต์อัตโนมัติ',
      en: 'Vertical short-form edits with crisp motion cards, 3D game thumbnails, plus GGSK Autopilot for automated content cards and storyboards.'
    },
    thumbMode: 'thumbs',
    slides: [
      {
        src: './assets/images/projects/soul-hunt.webp',
        width: 640,
        height: 360,
        badge: 'Blender 3D GFX',
        alt: { th: 'ภาพคีย์อาร์ต 3D GFX เกม Soul Hunt', en: 'Soul Hunt 3D GFX promotional key art' },
        caption: { th: 'คีย์อาร์ต 3D GFX เกม Soul Hunt สำหรับปกเกมและโปรโมทช่อง', en: 'Soul Hunt 3D GFX key art crafted for game store & video covers.' }
      },
      {
        src: './assets/images/gallery/media-techcast-shorts.webp',
        width: 800,
        height: 500,
        badge: 'GGSK Techcast 9:16',
        alt: { th: 'เฟรมจริงจากคลิปสั้นแนวตั้ง GGSK Techcast', en: 'Real vertical short frames from GGSK Techcast' },
        caption: { th: 'เฟรมจริงจากคลิปสั้น GGSK Techcast — วาง Hook, โค้ด และสรุปข้อดี-ข้อเสียชัดเจน', en: 'Real GGSK Techcast vertical frames with clear hook, code breakdown, and pros/cons.' }
      },
      {
        src: './assets/images/gallery/media-yogreek-thumb.webp',
        width: 800,
        height: 500,
        badge: 'Game Cover Art',
        alt: { th: 'ภาพปกเกม Fruity Yogreek Tycoon', en: 'Fruity Yogreek Tycoon promotional thumbnail' },
        caption: { th: 'ภาพหน้าปกเกม Fruity Yogreek Tycoon — โทนสว่างคมชัดดึงคลิก', en: 'Fruity Yogreek Tycoon promotional cover art.' }
      },
      {
        src: './assets/images/gallery/ai-autopilot-cards.webp',
        width: 800,
        height: 500,
        badge: 'AI Content Pipeline',
        alt: { th: 'การ์ดโซเชียลที่ระบบ GGSK Autopilot สร้างอัตโนมัติ', en: 'Social cards auto-rendered by GGSK Autopilot' },
        caption: { th: 'การ์ดโซเชียลที่สร้างจากระบบ GGSK Autopilot อัตโนมัติ (Fact Check & Daily Deals)', en: 'Automated social cards generated by GGSK Autopilot (Fact Check & Daily Deals).' }
      },
      {
        src: './assets/images/gallery/media-soul-steal.webp',
        width: 800,
        height: 500,
        badge: 'Update Banner',
        alt: { th: 'ภาพโปรโมทอัปเดต Steal Rings ของเกม Soul Hunt', en: 'Soul Hunt Steal Rings update banner' },
        caption: { th: 'ภาพแบนเนอร์โปรโมทอัปเดตเกม Steal Rings', en: 'Soul Hunt Steal Rings promotional update artwork.' }
      }
    ],
    links: [
      { label: { th: 'TikTok @hddggsk', en: 'TikTok @hddggsk' }, url: 'https://www.tiktok.com/@hddggsk' },
      { label: { th: 'YouTube @hddGGSK', en: 'YouTube @hddGGSK' }, url: 'https://www.youtube.com/@hddGGSK' }
    ]
  },
  {
    id: 'work-cyber',
    tag: { th: 'Cybersecurity Specialist · 19 ใบรับรอง & รางวัล', en: 'Cybersecurity Specialist · 19 Certs & Awards' },
    title: {
      th: 'ความเชี่ยวชาญด้าน Cybersecurity (19 ใบรับรอง & รางวัล PSRU / CTF)',
      en: 'Cybersecurity Expertise (19 Verified Credentials, PSRU Award & CTF)'
    },
    summary: {
      th: 'พื้นฐานความมั่นคงปลอดภัยระดับปฏิบัติการที่ตรวจสอบได้จริง ครบทั้งวุฒิบัตรสากล ISC2 CC, AttackIQ CTI, CCEP, อบรม Threat Hunting (UK Gov/BAE Systems), Group-IB DFIR, EC-Council (NDE/EHE/DFE), ฝึกซ้อมระดับชาติ NCX 2024–2025, รางวัลรองชนะเลิศอันดับ 1 PSRU Cyber Hackathon 2023 และต่อยอดระบบ CyberChoice CTF บน Docker Compose',
      en: 'Operational security foundation backed by 19 verified credentials: ISC2 CC, AttackIQ CTI, CCEP, UK Gov/BAE Threat Hunting, Group-IB DFIR, EC-Council (NDE/EHE/DFE), NCX 2024–2025 national exercises, PSRU Cyber Hackathon 1st Runner-Up, and the Dockerized CyberChoice CTF platform.'
    },
    thumbMode: 'pills',
    slides: CYBER_GALLERY_SLIDES,
    links: [
      { label: { th: 'ดู GitHub โปรเจกต์ CTF', en: 'CTF Projects on GitHub' }, url: 'https://github.com/Harddisk4444' },
      { label: { th: 'อัลบั้มยืนยันครบทุกใบ', en: 'Full Verification Album' }, url: ALBUM_URL }
    ]
  }
];
