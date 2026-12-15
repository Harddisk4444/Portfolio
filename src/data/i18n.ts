import type { Lang, LocalizedText } from './types';
import type { CertCategory } from './certs';
import type { TrackId } from './tracks';

export const HERO_PHRASES: Record<Lang, string[]> = {
  th: [
    'เว็บไซต์ & Web App โหลดไว',
    'ระบบ AI ลดงานเอกสารซ้ำๆ',
    'คลิปสั้น & 3D GFX ดึงสายตา',
    'ระบบเกม Roblox เล่นลื่นทุกจอ'
  ],
  en: [
    'Fast websites & web apps',
    'AI workflows that save hours',
    'Punchy shorts & 3D visuals',
    'Server-safe Roblox systems'
  ]
};

export const HERO_KEYWORDS = [
  'Web App',
  'AI Automation',
  'TypeScript',
  'Luau Systems',
  'Blender 3D',
  'ISC2 CC',
  'Python Pipelines',
  'LINE API',
  'Short-Form Video',
  'Zero Trackers',
  'Lighthouse 100',
  'Direct Builder'
];

export interface ManifestoToken {
  text: string;
  accent?: boolean;
}

export const MANIFESTO_TOKENS: Record<Lang, ManifestoToken[]> = {
  th: [
    { text: 'สวัสดีครับ' },
    { text: 'ผมฮาร์ดดิสก์ —' },
    { text: 'ทำงานเองทุกขั้นตอน', accent: true },
    { text: 'ไม่มีคนกลาง' },
    { text: 'ยังไม่ต้องมีบรีฟเป๊ะก็ได้' },
    { text: 'แค่เล่าเป้าหมายคร่าวๆ' },
    { text: 'ผมช่วยวางโครงสร้าง' },
    { text: 'ประเมินราคาฟรี', accent: true },
    { text: 'และส่งมอบงานที่ใช้งานได้จริง' },
    { text: 'พร้อมซอร์สโค้ดครบ 100%', accent: true }
  ],
  en: [
    { text: "Hi, I'm Harddisk —" },
    { text: 'every line and frame built directly,', accent: true },
    { text: 'zero middlemen.' },
    { text: 'You do not need a rigid spec.' },
    { text: 'Share your rough goal,' },
    { text: 'get a clear plan and' },
    { text: 'free honest quote,', accent: true },
    { text: 'and receive production work with' },
    { text: '100% source ownership.', accent: true }
  ]
};

export const STUDIO_METRICS: { value: number; suffix: string; label: LocalizedText }[] = [
  { value: 4, suffix: '', label: { th: 'สายงานหลักในสตูดิโอเดียว', en: 'Core build tracks' } },
  { value: 33, suffix: '', label: { th: 'ใบรับรองตรวจสอบได้จริง', en: 'Verified certificates' } },
  { value: 100, suffix: '%', label: { th: 'ซอร์สโค้ดเป็นของลูกค้า', en: 'Source code ownership' } },
  { value: 30, suffix: 'd', label: { th: 'ดูแลแก้บั๊กหลังส่งมอบ', en: 'Post-delivery bug support' } }
];

export const JOURNEY_CARDS: {
  id: TrackId;
  num: string;
  plate: string;
  countBadge: LocalizedText;
  title: LocalizedText;
  pitch: LocalizedText;
  fromPrice: LocalizedText;
}[] = [
  {
    id: 'web',
    num: '01',
    plate: './assets/images/gallery/journey-web.webp',
    countBadge: { th: '5 ภาพจริง', en: '5 real shots' },
    title: { th: 'เว็บไซต์ & Web App', en: 'Web & Web App' },
    pitch: {
      th: 'หน้าเว็บโหลดไว รองรับมือถือ 2 ภาษา และระบบหลังบ้านพร้อม HTTPS',
      en: 'Fast landing pages, bilingual sites, and dashboards shipped with HTTPS.'
    },
    fromPrice: { th: 'เริ่มต้น ฿2,500', en: 'From ฿2,500' }
  },
  {
    id: 'ai',
    num: '02',
    plate: './assets/images/gallery/journey-ai.webp',
    countBadge: { th: '4 ภาพจริง', en: '4 real shots' },
    title: { th: 'ระบบ AI & Automation', en: 'AI & Automation' },
    pitch: {
      th: 'บอทตอบ LINE จากไฟล์ร้าน และ Pipeline สรุปรายงาน Word/PDF อัตโนมัติ',
      en: 'Document-grounded LINE bots and automated DOCX/PDF report pipelines.'
    },
    fromPrice: { th: 'เริ่มต้น ฿1,900', en: 'From ฿1,900' }
  },
  {
    id: 'media',
    num: '03',
    plate: './assets/images/gallery/journey-media.webp',
    countBadge: { th: '5 ภาพจริง', en: '5 real shots' },
    title: { th: 'ตัดต่อคลิป & 3D GFX', en: 'Video & 3D GFX' },
    pitch: {
      th: 'คลิปสั้น Reels/TikTok/Shorts จังหวะคม ซับอ่านง่าย และภาพเรนเดอร์ Blender 3D',
      en: 'Tight short-form cuts, mobile-safe captions, and Blender 3D thumbnails.'
    },
    fromPrice: { th: 'เริ่มต้น ฿450', en: 'From ฿450' }
  },
  {
    id: 'roblox',
    num: '04',
    plate: './assets/images/gallery/journey-roblox.webp',
    countBadge: { th: '5 ภาพจริง', en: '5 real shots' },
    title: { th: 'ระบบเกม Roblox', en: 'Roblox Systems' },
    pitch: {
      th: 'สคริปต์ Luau แยก Server/Client กันโกง DataStore, Combat และ UI มือถือ',
      en: 'Server-authoritative Luau combat, DataStore, shops, and mobile HUDs.'
    },
    fromPrice: { th: 'เริ่มต้น ฿600', en: 'From ฿600' }
  }
];

export const UI = {
  skipLink: { th: 'ข้ามไปยังเนื้อหาหลัก', en: 'Skip to main content' },
  navTracks: { th: 'บริการ & ราคา', en: 'Services' },
  navWork: { th: 'ผลงานจริง', en: 'Work' },
  navCerts: { th: 'ใบรับรอง', en: 'Certificates' },
  navContact: { th: 'คุยงาน', en: 'Contact' },
  navMenu: { th: 'เมนู', en: 'Menu' },
  soundToggleLabel: { th: 'เปิดหรือปิดเสียงคลิก UI', en: 'Toggle subtle UI click sounds' },

  heroStatus: {
    th: 'เปิดรับงาน · คุยตรงกับคนทำ ไม่มีคนกลาง',
    en: 'Available · Talk directly with the builder'
  },
  heroLeadLine: {
    th: 'สร้างงานดิจิทัลให้จบจริง',
    en: 'Digital craft built to ship'
  },
  ctaLine: { th: 'ทัก LINE: hddlegend', en: 'Chat on LINE (hddlegend)' },
  ctaSeeTracks: { th: 'ดูแพ็กเกจและราคา', en: 'Services & Rates' },
  ctaAltLead: { th: 'หรือคุยผ่าน', en: 'Or reach out via' },
  ctaFastwork: { th: 'ดูโปรไฟล์ Fastwork', en: 'Fastwork Profile' },
  ctaMessenger: { th: 'Facebook Messenger', en: 'Messenger' },

  manifestoEyebrow: { th: 'GGSK.DEV · STUDIO MANIFESTO', en: 'GGSK.DEV · STUDIO MANIFESTO' },

  journeyEyebrow: { th: '01 · FOUR CORE TRACKS', en: '01 · FOUR CORE TRACKS' },
  journeyHeading: {
    th: 'คุณมาที่นี่เพราะอยากให้ช่วยเรื่องไหน?',
    en: 'What are you looking to build?'
  },
  journeySub: {
    th: 'เลือกสายงานที่ต้องการด้านล่าง เพื่อกระโดดไปดูแพ็กเกจ ระยะเวลา และหลักฐานงานจริงทันที',
    en: 'Pick a discipline below to jump directly to transparent rates, timelines, and verified proof.'
  },
  journeyExplore: { th: 'ดูราคา & งานจริง →', en: 'Rates & proof →' },

  tracksEyebrow: { th: '02 · TRANSPARENT PACKAGES', en: '02 · TRANSPARENT PACKAGES' },
  tracksHeading: { th: 'แพ็กเกจราคาชัด และหลักฐานจริงในแต่ละสาย', en: 'Clear packages & verified proof' },
  tracksSub: {
    th: 'กดที่แพ็กเกจใดก็ได้เพื่อส่งชื่อแพ็กเกจเข้ากล่องบรีฟด้านล่างอัตโนมัติ ประเมินราคาฟรีตามสโคปครับ',
    en: 'Click any package tier to pre-fill the inquiry builder below. Free scoping quote before any commitment.'
  },
  tracksFreeNote: { th: 'ประเมินราคาฟรีตามสโคป', en: 'Free scope quote' },
  tracksSelectBtn: { th: 'เลือกสายงานนี้เพื่อเล่าไอเดีย', en: 'Use this track for inquiry' },
  tracksPickTier: { th: 'เลือกแพ็กเกจนี้ →', en: 'Pick this tier →' },
  proofBadge: { th: 'VERIFIED PROOF · แกลเลอรีงานจริง', en: 'VERIFIED REAL GALLERY' },
  galPrev: { th: 'ภาพก่อนหน้า', en: 'Previous slide' },
  galNext: { th: 'ภาพถัดไป', en: 'Next slide' },
  galZoom: { th: 'ขยายเต็มจอ', en: 'Zoom full screen' },
  lbClose: { th: 'ปิดภาพขยายเต็มจอ', en: 'Close full-screen preview' },

  workEyebrow: { th: '03 · SHIPPED EVIDENCE', en: '03 · SHIPPED EVIDENCE' },
  workHeading: { th: 'หลักฐานและผลงานที่เปิดเผยได้จริง', en: 'Verified Work & Proof' },
  workSub: {
    th: 'คัดเฉพาะงานและใบรับรองจริงที่เปิดดู เล่น หรือตรวจสอบได้ 100% กดเลื่อนดูหลายภาพหรือคลิกที่ภาพเพื่อขยายเต็มจอ',
    en: 'Real sites, playable games, content pipelines, and 19 Cyber credentials — browse slides or click any frame to zoom.'
  },

  studioBreakSub: {
    th: 'ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์) · คุยตรง ไม่มีคนกลาง · ติดตามและติดต่อได้ทุกช่องทาง',
    en: 'Nattachai Atchariyakul (Harddisk) · Direct builder · Follow or reach out anywhere'
  },

  certsEyebrow: { th: '04 · CREDENTIALS', en: '04 · CREDENTIALS' },
  certsHeading: { th: 'ความรู้ที่ตรวจสอบได้จริง (33 ใบรับรอง)', en: 'Verified Credentials (33 Certificates)' },
  certsSub: {
    th: 'คัด 6 ใบรับรองเด่นมาให้ดูเร็วๆ กดที่ใบเพื่อเปิดภาพจริง หรือกดปุ่มด้านล่างเพื่อดูครบทั้ง 33 ใบ',
    en: 'Six highlights up front. Click any card to view the certificate image, or expand all 33.'
  },
  certsShowAll: { th: 'ดูใบรับรองทั้งหมด 33 ใบ', en: 'Browse all 33 certificates' },
  certsHideAll: { th: 'ย่อรายการใบรับรอง', en: 'Collapse full archive' },
  certsVerifyLink: { th: 'ดูโพสต์ยืนยันบน Facebook', en: 'Verify on Facebook' },
  certsAlbumLink: { th: 'เปิดอัลบั้มรวม 33 ใบ', en: 'Open full album' },

  faqEyebrow: { th: '05 · BEFORE WE START', en: '05 · BEFORE WE START' },
  faqHeading: { th: 'คำถามที่ลูกค้าชอบถามก่อนเริ่มงาน', en: 'Common Questions' },
  faqSub: {
    th: 'สรุปแนวทางการทำงาน การจ่ายเงิน และความปลอดภัยข้อมูลแบบตรงไปตรงมา',
    en: 'Straight answers on workflow, milestone payments, and data confidentiality.'
  },

  contactEyebrow: { th: '06 · START A CONVERSATION', en: '06 · START A CONVERSATION' },
  contactHeading: { th: 'คุยกันตรงๆ ก่อนตัดสินใจจ้างได้เลยครับ', en: "Let's talk through your idea first" },
  contactSub: {
    th: 'เลือกบริการแล้วพิมพ์เล่าสั้นๆ แค่ 1–2 บรรทัด ระบบจะจัดข้อความพร้อมส่งให้ กดปุ่มทัก LINE หรือ Messenger แล้ววางได้เลย (หรือสแกน QR Code ด้านขวา)',
    en: 'Pick a service and write a quick 1–2 line note. Copy and paste straight into LINE or Messenger, or scan the QR code.'
  },
  contactServiceLabel: { th: '1. เรื่องที่อยากปรึกษา / จ้างงาน', en: '1. What do you need?' },
  contactNoteLabel: { th: '2. เล่าไอเดียคร่าวๆ หรืองบที่ตั้งไว้ (ไม่บังคับ)', en: '2. Quick note or target budget (optional)' },
  contactPreviewLabel: { th: 'ข้อความที่จะถูกคัดลอกอัตโนมัติ', en: 'Ready-to-send message preview' },
  contactSelectedPkg: { th: 'แพ็กเกจที่เลือก:', en: 'Selected package:' },
  contactClearPkg: { th: 'ล้างแพ็กเกจที่เลือก', en: 'Clear selected package' },
  contactSendLine: { th: 'คัดลอกข้อความ & เปิด LINE', en: 'Copy note & open LINE' },
  contactSendMessenger: { th: 'คัดลอก & ทัก Messenger', en: 'Copy & open Messenger' },
  contactCopyBtn: { th: 'คัดลอกข้อความ', en: 'Copy note' },
  contactEmailBtn: { th: 'ส่ง Email', en: 'Email' },

  qrTitle: { th: 'สแกนหรือแอด LINE เพื่อคุยตรง', en: 'Scan or add on LINE' },
  qrCopyId: { th: 'คัดลอก LINE ID', en: 'Copy LINE ID' },
  qrSafeNote: {
    th: 'อยากจ้างผ่านระบบตัวกลาง Fastwork? ',
    en: 'Prefer Fastwork escrow checkout? '
  },

  qbLauncher: { th: 'บรีฟด่วน / ขอราคา', en: 'Quick Brief' },
  qbTitle: { th: 'บรีฟงานด่วนกับฮาร์ดดิสก์', en: 'Quick Brief with Harddisk' },
  qbSub: { th: 'เลือกสายงาน + แพ็กเกจคร่าวๆ แล้วกดคัดลอกเปิด LINE ได้เลยครับ', en: 'Pick a track & optional tier, then copy straight into LINE.' },
  qbClose: { th: 'ปิดหน้าต่างบรีฟด่วน', en: 'Close quick brief' },
  qbTierLabel: { th: 'แพ็กเกจที่สนใจ (ไม่บังคับ)', en: 'Interested tier (optional)' },
  qbNoteLabel: { th: 'เล่าไอเดียสั้นๆ', en: 'Quick note' },
  qbGoFull: { th: 'ไปฟอร์มเต็ม + QR Code', en: 'Full form & QR' },

  footerNote: {
    th: 'ggsk.dev · ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์) · เว็บไซต์โหลดไว ปลอด Tracker',
    en: 'ggsk.dev · Nattachai Atchariyakul (Harddisk) · Fast static site, zero trackers'
  }
} as const;

export const CERT_FILTERS: { id: 'all' | CertCategory; label: LocalizedText }[] = [
  { id: 'all', label: { th: 'ทั้งหมด (33)', en: 'All (33)' } },
  { id: 'cyber', label: { th: 'Cybersecurity & DFIR', en: 'Cybersecurity & DFIR' } },
  { id: 'ai', label: { th: 'AI & Automation', en: 'AI & Automation' } },
  { id: 'marketing', label: { th: 'Digital Marketing', en: 'Digital Marketing' } },
  { id: 'events', label: { th: 'การแข่งขันและอบรม', en: 'Competitions & Events' } }
];

export function t(obj: LocalizedText, lang: Lang): string {
  return obj[lang];
}
