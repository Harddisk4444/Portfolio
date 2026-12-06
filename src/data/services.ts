import type { LocalizedList, LocalizedText } from './types';

export type ServiceId = 'web' | 'ai' | 'media' | 'roblox';

export interface ServiceItem {
  id: ServiceId;
  badge: string;
  accent: 'sky' | 'purple' | 'amber' | 'emerald';
  title: LocalizedText;
  startingPrice: LocalizedText;
  turnaround: LocalizedText;
  priceNote: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedList;
  idealFor: LocalizedText;
  stack: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web',
    badge: '01 · Web & App',
    accent: 'sky',
    title: {
      th: 'ทำเว็บไซต์, Web App และ Dashboard',
      en: 'Websites, Web Apps & Dashboards'
    },
    startingPrice: {
      th: 'เริ่มต้น ฿3,500',
      en: 'From ฿3,500'
    },
    turnaround: {
      th: '3–14 วันตามสโคป',
      en: '3–14 days by scope'
    },
    priceNote: {
      th: 'ประเมินราคาฟรีตามสโคป',
      en: 'Free scope quote'
    },
    summary: {
      th: 'สร้างเว็บขายของ หน้า Landing Page เว็บองค์กร หรือ Dashboard จัดการข้อมูล โหลดไว รองรับมือถือทุกขนาด ตั้งค่า HTTPS และความปลอดภัยพื้นฐานครบ',
      en: 'Fast, responsive landing pages, company sites, web applications, and internal dashboards built with clean code, SEO metadata, and secure HTTPS defaults.'
    },
    deliverables: {
      th: [
        'รองรับจอมือถือ แท็บเล็ต และเดสก์ท็อปครบทุกหน้า',
        'ตั้งค่า Domain, SSL/HTTPS และเชื่อมต่อปุ่มทักแชท/รับออเดอร์',
        'วางโครงสร้าง SEO พื้นฐาน และลดขนาดไฟล์ให้โหลดเร็ว',
        'ส่งมอบซอร์สโค้ดพร้อมคู่มือดูแลหลังจบงาน'
      ],
      en: [
        'Responsive layouts tuned for mobile, tablet, and desktop',
        'Domain & HTTPS setup plus direct chat/lead conversion buttons',
        'Technical SEO metadata, clean assets, and fast initial load',
        'Full source code handover with clear usage notes'
      ]
    },
    idealFor: {
      th: 'เหมาะกับ: เจ้าของแบรนด์ ธุรกิจ SME คลินิก คอร์สเรียน และโปรเจกต์ที่ต้องการหน้าเว็บน่าเชื่อถือ',
      en: 'Best for: small businesses, product launches, clinics, creators, and teams needing reliable web tools.'
    },
    stack: ['TypeScript', 'React / Vite', 'Node.js / Python', 'Docker', 'Cloudflare / Pages']
  },
  {
    id: 'ai',
    badge: '02 · AI Automation',
    accent: 'purple',
    title: {
      th: 'ระบบ AI Agent, Chatbot และ Automation',
      en: 'AI Agents, Chatbots & Workflow Automation'
    },
    startingPrice: {
      th: 'เริ่มต้น ฿2,500',
      en: 'From ฿2,500'
    },
    turnaround: {
      th: '2–7 วันตามความซับซ้อน',
      en: '2–7 days by complexity'
    },
    priceNote: {
      th: 'ประเมินราคาฟรีตามสโคป',
      en: 'Free scope quote'
    },
    summary: {
      th: 'ช่วยลดงานซ้ำซ้อน เช่น บอทตอบคำถามจากเอกสารของร้าน สคริปต์ดึงข้อมูลและสรุปรายงานอัตโนมัติ หรือเชื่อม LINE / Google Sheets / Webhook เข้าด้วยกัน',
      en: 'Automate repetitive tasks with custom chatbots trained on your documents, scheduled report generators, and API integrations connecting LINE, Sheets, or Discord.'
    },
    deliverables: {
      th: [
        'ออกแบบ Workflow และ Prompt ให้ตรงกับงานจริงของคุณ',
        'เชื่อมต่อ LINE Messaging API, Webhook, Email หรือ Google Sheets',
        'ระบบสร้างไฟล์สรุปรายงาน DOCX / PDF อัตโนมัติ',
        'ทดสอบขอบเขตคำตอบและมีคู่มือปรับข้อความเองได้'
      ],
      en: [
        'Custom prompt architecture tailored to your business rules',
        'Integrations with LINE Messaging API, Webhooks, Email, or Sheets',
        'Automated DOCX / PDF report and summary pipelines',
        'Edge-case testing plus documentation to adjust rules yourself'
      ]
    },
    idealFor: {
      th: 'เหมาะกับ: ร้านค้าออนไลน์ แอดมินเพจ ทีมที่ต้องทำรายงานประจำ หรือคนอยากลดเวลาทำงานเอกสาร',
      en: 'Best for: online shops, customer support teams, analysts, and anyone tired of repetitive manual reporting.'
    },
    stack: ['Python', 'LLM APIs', 'LINE Bot / Webhook', 'DOCX / PDF Gen', 'Automation']
  },
  {
    id: 'media',
    badge: '03 · Video & 3D GFX',
    accent: 'amber',
    title: {
      th: 'ตัดต่อวิดีโอสั้น & ออกแบบกราฟิก / ปกคลิป',
      en: 'Short-Form Video Editing & Graphic / 3D GFX'
    },
    startingPrice: {
      th: 'เริ่มต้น ฿800',
      en: 'From ฿800'
    },
    turnaround: {
      th: '1–3 วันต่อชิ้นงาน',
      en: '1–3 days per deliverable'
    },
    priceNote: {
      th: 'ประเมินราคาฟรีตามสโคป',
      en: 'Free scope quote'
    },
    summary: {
      th: 'ตัดต่อคลิปสั้น Reels, TikTok, YouTube Shorts จังหวะกระชับ ใส่ซับอ่านง่ายและซาวด์ประกอบ พร้อมบริการทำปกคลิป แบนเนอร์ และภาพ 3D GFX ด้วย Blender',
      en: 'Tight pacing edits for Reels, TikTok, and YouTube Shorts with readable captions and sound cues, plus YouTube thumbnails, banners, and Blender 3D GFX visuals.'
    },
    deliverables: {
      th: [
        'คัดจังหวะพูด ตัดช่วงเงียบ และจัดเฟรมแนวตั้ง 9:16 หรือแนวนอน 16:9',
        'ใส่ซับไตเติลสีชัดอ่านง่ายบนจอมือถือ + Sound Effect',
        'ทำภาพปกคลิป แบนเนอร์ หรือภาพโปรโมทเรนเดอร์จาก Blender',
        'ส่งออกไฟล์ความละเอียดสูง พร้อมแก้ตามบรีฟได้ 2 รอบ'
      ],
      en: [
        'Silence removal, hook-first pacing, and 9:16 or 16:9 framing',
        'High-contrast mobile-readable captions and clean audio timing',
        'Thumbnails, promo banners, or custom Blender 3D GFX renders',
        'High-bitrate export ready to upload, with 2 revision rounds'
      ]
    },
    idealFor: {
      th: 'เหมาะกับ: ครีเอเตอร์ ช่อง YouTube/TikTok เพจขายสินค้า และช่องเกมที่ต้องการคลิปลงสม่ำเสมอ',
      en: 'Best for: content creators, TikTok/Reels channels, product promos, and gaming channels.'
    },
    stack: ['Premiere / FFmpeg', 'Short-Form Pacing', 'Captions & SFX', 'Blender 3D GFX']
  },
  {
    id: 'roblox',
    badge: '04 · Roblox Dev',
    accent: 'emerald',
    title: {
      th: 'พัฒนาระบบเกมบน Roblox (Luau / UI / VFX)',
      en: 'Roblox Development (Luau Scripting, UI & VFX)'
    },
    startingPrice: {
      th: 'เริ่มต้น ฿1,500',
      en: 'From ฿1,500'
    },
    turnaround: {
      th: '2–10 วันตามระบบ',
      en: '2–10 days by system'
    },
    priceNote: {
      th: 'ประเมินราคาฟรีตามสโคป',
      en: 'Free scope quote'
    },
    summary: {
      th: 'เขียนระบบเกมเพลย์ใน Roblox Studio ด้วย Luau โครงสร้างแยก Client/Server ชัดเจน ปลอดภัยจากการปั๊มของ พร้อมออกแบบ UI รองรับมือถือ และทำ VFX เอฟเฟกต์สกิล',
      en: 'Clean client-server Luau systems built in Roblox Studio with exploit-resistant validation, responsive mobile/PC UI, and smooth combat VFX.'
    },
    deliverables: {
      th: [
        'ระบบหลัก: Combat, Quest, Shop, DataStore, Gamepass หรือ Lobby',
        'ตรวจสิทธิ์ฝั่ง Server เพื่อกันสคริปต์โกงและบั๊กซ้ำซ้อน',
        'หน้าต่าง UI ปรับขนาดพอดีทั้ง PC และมือถือ',
        'ส่งไฟล์ .rbxl / .rbxm หรือติดตั้งทดสอบเข้าโปรเจกต์ให้พร้อมเล่น'
      ],
      en: [
        'Core systems: Combat, Quests, Shops, DataStore, Gamepasses, Lobbies',
        'Server-authoritative checks to prevent remote exploits',
        'Responsive UI tested on both desktop and mobile viewports',
        'Delivered as clean .rbxl/.rbxm or integrated straight into your place'
      ]
    },
    idealFor: {
      th: 'เหมาะกับ: ทีมสร้างแมพ Roblox เจ้าของโปรเจกต์ที่อยากได้ระบบเสริม หรือแก้บั๊กให้พร้อมเปิดเกม',
      en: 'Best for: Roblox studios and solo creators building new systems or stabilizing a game for launch.'
    },
    stack: ['Roblox Studio', 'Luau', 'Rojo / Lune', 'UI & VFX', 'Blender Models']
  }
];
