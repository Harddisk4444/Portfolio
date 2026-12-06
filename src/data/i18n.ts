import type { Lang, LocalizedText } from './types';
import type { CertCategory } from './certs';

export const UI = {
  skipLink: { th: 'ข้ามไปยังเนื้อหาหลัก', en: 'Skip to main content' },
  navTracks: { th: 'บริการ & ราคา', en: 'Services' },
  navWork: { th: 'ผลงานจริง', en: 'Work' },
  navCerts: { th: 'ใบรับรอง', en: 'Certificates' },
  navContact: { th: 'คุยงาน', en: 'Contact' },

  ctaLine: { th: 'ทัก LINE: hddlegend', en: 'Chat on LINE (hddlegend)' },
  ctaSeeTracks: { th: 'ดูแพ็กเกจและราคา', en: 'View Services & Rates' },
  ctaAltLead: { th: 'หรือคุยผ่าน', en: 'Or reach out via' },
  ctaFastwork: { th: 'ดูโปรไฟล์ Fastwork', en: 'Fastwork Profile' },
  ctaMessenger: { th: 'Facebook Messenger', en: 'Messenger' },

  tracksHeading: { th: 'วันนี้คุณอยากให้ช่วยเรื่องไหน?', en: 'What can I help you build today?' },
  tracksSub: {
    th: 'กดเลือกสายงานด้านล่าง เพื่อดูราคา ระยะเวลา และตัวอย่างงานจริงของสายนั้นครับ',
    en: 'Pick a track below to see transparent starting rates, timelines, and real proof.'
  },
  tracksFreeNote: { th: 'ประเมินราคาฟรีตามสโคป', en: 'Free scope quote' },
  tracksSelectBtn: { th: 'เลือกสายงานนี้เพื่อเล่าไอเดีย', en: 'Use this track for inquiry' },

  workHeading: { th: 'หลักฐานและผลงานที่เปิดเผยได้จริง', en: 'Verified Work & Proof' },
  workSub: {
    th: 'คัดเฉพาะงานที่มีลิงก์เปิดดู เล่น หรือตรวจสอบได้จริง ไม่ใช้ภาพจำลอง',
    en: 'Real sites, playable games, channels, and awards — no synthetic mockups.'
  },

  certsHeading: { th: 'ความรู้ที่ตรวจสอบได้จริง (33 ใบรับรอง)', en: 'Verified Credentials (33 Certificates)' },
  certsSub: {
    th: 'คัด 6 ใบรับรองเด่นมาให้ดูเร็วๆ กดที่ใบเพื่อเปิดภาพจริง หรือกดปุ่มด้านล่างเพื่อดูครบทั้ง 33 ใบ',
    en: 'Six highlights up front. Click any card to view the certificate image, or expand all 33.'
  },
  certsShowAll: { th: 'ดูใบรับรองทั้งหมด 33 ใบ', en: 'Browse all 33 certificates' },
  certsHideAll: { th: 'ย่อรายการใบรับรอง', en: 'Collapse full archive' },
  certsVerifyLink: { th: 'ดูโพสต์ยืนยันบน Facebook', en: 'Verify on Facebook' },
  certsAlbumLink: { th: 'เปิดอัลบั้มรวม 33 ใบ', en: 'Open full album' },

  faqHeading: { th: 'คำถามที่ลูกค้าชอบถามก่อนเริ่มงาน', en: 'Common Questions' },

  contactHeading: { th: 'คุยกันตรงๆ ก่อนตัดสินใจจ้างได้เลยครับ', en: 'Let’s talk through your idea first' },
  contactSub: {
    th: 'เลือกบริการแล้วพิมพ์เล่าสั้นๆ แค่ 1–2 บรรทัด ระบบจะจัดข้อความพร้อมส่งให้ กดปุ่มทัก LINE หรือ Messenger แล้ววางได้เลย (หรือสแกน QR Code ด้านขวา)',
    en: 'Pick a service and write a quick 1–2 line note. Copy and paste straight into LINE or Messenger, or scan the QR code.'
  },
  contactServiceLabel: { th: '1. เรื่องที่อยากปรึกษา / จ้างงาน', en: '1. What do you need?' },
  contactNoteLabel: { th: '2. เล่าไอเดียคร่าวๆ หรืองบที่ตั้งไว้ (ไม่บังคับ)', en: '2. Quick note or target budget (optional)' },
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
