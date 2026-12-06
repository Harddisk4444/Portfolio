import type { LocalizedText } from './types';

export interface WorkHighlight {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  width: number;
  height: number;
  alt: LocalizedText;
  links: { label: LocalizedText; url: string }[];
}

export const WORK_HIGHLIGHTS: WorkHighlight[] = [
  {
    id: 'work-soulhunt',
    tag: { th: 'Roblox + เว็บหลัก · 2026', en: 'Roblox + Official Web · 2026' },
    title: {
      th: 'Soul Hunt — เกม Action RPG และเว็บ soulhunt.ggsk.dev',
      en: 'Soul Hunt — Roblox Action RPG & Official Site'
    },
    summary: {
      th: 'พัฒนาทั้งตัวเกมใน Roblox (Luau Client/Server, Combat, DataStore, UI มือถือ) และเว็บไซต์หลัก 2 ภาษาสำหรับดูแพตช์กับคู่มือผู้เล่น',
      en: 'Built both the Roblox game (Luau combat, DataStore, mobile UI) and the fast bilingual website at soulhunt.ggsk.dev.'
    },
    image: './assets/images/projects/soulhunt-web.webp',
    width: 800,
    height: 500,
    alt: {
      th: 'สกรีนช็อตเว็บไซต์จริง soulhunt.ggsk.dev',
      en: 'Live screenshot of soulhunt.ggsk.dev'
    },
    links: [
      { label: { th: 'เปิดเว็บเกม', en: 'Open Site' }, url: 'https://soulhunt.ggsk.dev/' },
      { label: { th: 'เล่นบน Roblox', en: 'Play on Roblox' }, url: 'https://www.roblox.com/games/74464811278655' }
    ]
  },
  {
    id: 'work-media',
    tag: { th: 'Video & 3D GFX · ต่อเนื่อง', en: 'Video & 3D GFX · Ongoing' },
    title: {
      th: 'คลิปสั้น Reels/TikTok และภาพโปรโมท Blender 3D (@hddggsk)',
      en: 'Short-Form Video & Blender 3D Artwork (@hddggsk)'
    },
    summary: {
      th: 'ตัดต่อคลิปจังหวะกระชับพร้อมซับไตเติลอ่านง่าย และปั้น/จัดแสงภาพ 3D GFX ใน Blender สำหรับหน้าปกเกมและช่องวิดีโอ',
      en: 'Fast-paced short edits, clear captions, and Blender 3D promo thumbnails published across TikTok and YouTube.'
    },
    image: './assets/images/projects/soul-hunt.webp',
    width: 640,
    height: 360,
    alt: {
      th: 'ภาพคีย์อาร์ต 3D GFX เกม Soul Hunt สำหรับโปรโมท',
      en: 'Soul Hunt 3D GFX promotional thumbnail'
    },
    links: [
      { label: { th: 'TikTok @hddggsk', en: 'TikTok @hddggsk' }, url: 'https://www.tiktok.com/@hddggsk' },
      { label: { th: 'YouTube @hddGGSK', en: 'YouTube @hddGGSK' }, url: 'https://www.youtube.com/@hddGGSK' }
    ]
  },
  {
    id: 'work-psru',
    tag: { th: 'Web Platform & Security · รางวัลรองชนะเลิศ', en: 'Web Platform & Security · 1st Runner-Up' },
    title: {
      th: 'รางวัล PSRU Cyber Hackathon & แพลตฟอร์ม CyberChoice CTF',
      en: 'PSRU Cyber Hackathon Award & CyberChoice CTF Platform'
    },
    summary: {
      th: 'รองชนะเลิศอันดับ 1 ระดับมหาวิทยาลัย (ทีม Cypher) พร้อมพัฒนาต่อยอดระบบแข่งขัน CTFd Projector UI แบบเรียลไทม์บน Docker Compose',
      en: '1st Runner-Up university team finish and real-time CTFd Projector UI + Dockerized 280-challenge competition setup.'
    },
    image: './assets/images/projects/psru-hackathon.webp',
    width: 800,
    height: 566,
    alt: {
      th: 'ใบประกาศนียบัตรรางวัลรองชนะเลิศอันดับ 1 PSRU Cyber Hackathon 2023 ทีม Cypher',
      en: 'Scanned 1st Runner-Up certificate from PSRU Cyber Hackathon 2023'
    },
    links: [
      { label: { th: 'ดู GitHub โปรเจกต์', en: 'GitHub Profile' }, url: 'https://github.com/Harddisk4444' }
    ]
  }
];
