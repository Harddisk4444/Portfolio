import type { LocalizedText } from './types';

export const PROFILE = {
  brandName: 'ggsk.dev',
  name: {
    th: 'ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์)',
    en: 'Nattachai Atchariyakul (Harddisk)'
  } satisfies LocalizedText,
  heroKicker: {
    th: 'สวัสดีครับ ชื่อ ฮาร์ดดิสก์',
    en: "Hi, I'm Harddisk"
  } satisfies LocalizedText,
  heroTitle: {
    th: 'รับทำเว็บ ระบบ AI ตัดต่อคลิป และเกม Roblox แบบคุยกันตรงๆ',
    en: 'Websites, AI workflows, short videos, and Roblox systems — built directly with you.'
  } satisfies LocalizedText,
  heroSub: {
    th: 'ทำงานเองทุกขั้นตอน ไม่มีคนกลาง ยังไม่ต้องมีบรีฟเป๊ะก็ได้ครับ แค่เล่าคร่าวๆ ว่าอยากได้อะไร เดี๋ยวช่วยวางแผนและตีราคาให้ฟรีก่อนเริ่ม',
    en: 'I handle every step directly with zero middlemen. You do not need a polished spec yet — tell me roughly what you need and I will scope and quote it for free.'
  } satisfies LocalizedText,
  photoCaption: {
    th: 'ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์) · พิษณุโลก',
    en: 'Nattachai Atchariyakul (Harddisk) · Thailand'
  } satisfies LocalizedText,
  photoSub: {
    th: 'จบ วศ.บ. วิศวกรรมคอมพิวเตอร์ · ISC2 CC · 33 ใบรับรอง',
    en: 'B.Eng. Computer Engineering · ISC2 CC · 33 Certificates'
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
