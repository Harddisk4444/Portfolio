import type { LocalizedText } from './types';

export const PROFILE = {
  brandName: 'GGSK Studio',
  domain: 'ggsk.dev',
  name: {
    th: 'ณัฏฐชัย อัจฉริยากุล (ดิส)',
    en: 'Nattachai Atchariyakul (Disk)'
  } satisfies LocalizedText,
  roleHeadline: {
    th: 'รับทำเว็บไซต์, ระบบ AI, ตัดต่อวิดีโอ และพัฒนา Roblox',
    en: 'Web Apps, AI Automation, Short-Form Video & Roblox Development'
  } satisfies LocalizedText,
  heroTitle: {
    th: 'เปลี่ยนไอเดียให้เป็นงานจริง โหลดไว ปลอดภัย และพร้อมใช้',
    en: 'Turning ideas into fast, secure, production-ready work.'
  } satisfies LocalizedText,
  heroSub: {
    th: 'จบวิศวกรรมคอมพิวเตอร์ (เกรด 3.31) และมีพื้นฐานด้าน Cyber Security (ISC2 CC) รับงานอิสระแบบคุยตรง เข้าใจง่าย ส่งงานเป็นขั้นตอน ทักประเมินราคาฟรีได้ทั้ง LINE, Facebook และ Fastwork',
    en: 'B.Eng. Computer Engineering (GPA 3.31) with an ISC2 CC cybersecurity background. Clear communication, milestone updates, and free scope estimates via LINE, Facebook, and Fastwork.'
  } satisfies LocalizedText,
  availability: {
    th: 'พร้อมรับงานเสริม · ตอบแชทไว',
    en: 'Available for Freelance · Fast Reply'
  } satisfies LocalizedText,
  location: {
    th: 'พิษณุโลก · รับงานออนไลน์ทั่วไทยและต่างประเทศ',
    en: 'Thailand · Remote Worldwide'
  } satisfies LocalizedText,
  education: {
    th: 'วศ.บ. วิศวกรรมคอมพิวเตอร์ (GPA 3.31)',
    en: 'B.Eng. Computer Engineering (GPA 3.31)'
  } satisfies LocalizedText,
  links: {
    lineId: 'hddlegend',
    lineUrl: 'https://line.me/ti/p/~hddlegend',
    facebookUrl: 'https://www.facebook.com/hddGGSK',
    messengerUrl: 'https://m.me/hddGGSK',
    fastworkUrl: 'https://fastwork.com/user/ng7dih',
    fastworkHandle: '@ng7dih',
    email: 'nattachaiatc@gmail.com',
    githubUrl: 'https://github.com/Harddisk4444',
    tiktokUrl: 'https://www.tiktok.com/@hddggsk',
    youtubeUrl: 'https://www.youtube.com/@hddGGSK',
    certAlbumUrl: 'https://www.facebook.com/media/set/?set=a.1240868353303788&type=3'
  }
} as const;
