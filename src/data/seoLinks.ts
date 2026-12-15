import type { TrackId } from './tracks';

export const SERVICE_LINKS: { trackId: TrackId; path: string }[] = [
  { trackId: 'web', path: '/services/web/' },
  { trackId: 'ai', path: '/services/ai/' },
  { trackId: 'media', path: '/services/video/' },
  { trackId: 'roblox', path: '/services/roblox/' }
];

export const GUIDE_LINKS: { path: string; titleTh: string; titleEn: string }[] = [
  {
    path: '/guides/website-pricing-guide/',
    titleTh: 'จ้างทำเว็บไซต์ราคาเท่าไหร่? เช็กลิสต์เตรียมข้อมูลก่อนจ้าง',
    titleEn: 'Website Pricing & Hiring Checklist (2026)'
  },
  {
    path: '/guides/line-ai-chatbot-guide/',
    titleTh: 'ทำ LINE Chatbot AI จาก PDF & ระบบออกรายงานอัตโนมัติ',
    titleEn: 'LINE AI Chatbot & Auto-Reporting Guide'
  },
  {
    path: '/guides/short-video-editing-guide/',
    titleTh: 'เตรียมไฟล์ตัดต่อ Reels / TikTok / Shorts ไม่ให้คนปัดหนีใน 3 วิ',
    titleEn: 'Short-Form Video Prep Guide (3-Second Hook)'
  },
  {
    path: '/guides/roblox-scripting-hiring-guide/',
    titleTh: 'จ้างเขียนสคริปต์ Roblox (Luau) คิดราคายังไง + วิธีเช็กงานกันโกง',
    titleEn: 'Roblox Luau Scripting Pricing & Anti-Exploit Checklist'
  }
];
