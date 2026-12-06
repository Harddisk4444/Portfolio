import type { LocalizedText } from './types';

export type ProjectCategory = 'web' | 'ai' | 'media' | 'roblox';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
}

export interface ProjectItem {
  id: string;
  categories: ProjectCategory[];
  image: string;
  width: number;
  height: number;
  alt: LocalizedText;
  year: string;
  badge: LocalizedText;
  title: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  outcome: LocalizedText;
  stack: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-soulhunt',
    categories: ['roblox', 'web'],
    image: './assets/images/projects/soul-hunt.webp',
    width: 640,
    height: 360,
    alt: {
      th: 'ภาพโปรโมทเกม Soul Hunt บน Roblox ที่พัฒนาทั้งระบบเกมและเว็บไซต์หลัก',
      en: 'Promo artwork for Soul Hunt on Roblox alongside its official web landing page'
    },
    year: '2026',
    badge: {
      th: 'Roblox Game + Official Web',
      en: 'Roblox Game + Official Web'
    },
    title: {
      th: 'Soul Hunt — เกม Roblox Action RPG และเว็บไซต์หลัก (soulhunt.ggsk.dev)',
      en: 'Soul Hunt — Roblox Action RPG & Official Website (soulhunt.ggsk.dev)'
    },
    problem: {
      th: 'ต้องการสร้างเกม Action RPG บน Roblox ที่ระบบต่อสู้ลื่น รองรับผู้เล่นมือถือ และมีหน้าเว็บหลักใช้อัปเดตแพตช์กับแนะนำระบบเกมแบบโหลดไว',
      en: 'Needed a smooth mobile-ready Action RPG built cleanly in Luau alongside a fast bilingual site for patch notes and guides.'
    },
    solution: {
      th: 'วางสถาปัตยกรรม Client/Server ด้วย Luau + Rojo, สร้าง DataStore/Shop/Boss AI/UI และพัฒนาเว็บ soulhunt.ggsk.dev แบบ 2 ภาษาที่เชื่อม Discord และ Roblox ตรง',
      en: 'Engineered modular Luau client-server systems via Rojo and built the bilingual soulhunt.ggsk.dev landing, guide, and update pages.'
    },
    outcome: {
      th: 'เปิดให้บริการจริงบน Roblox พร้อมเว็บหลักที่โหลดทันทีทั้งมือถือและเดสก์ท็อป',
      en: 'Live on Roblox with instant-loading guide and patch-notes pages.'
    },
    stack: ['Roblox Luau', 'Rojo', 'HTML/CSS/JS', '3D Blender', 'VFX & UI'],
    links: [
      {
        label: { th: 'เข้าชมเว็บไซต์เกม', en: 'Visit Game Site' },
        url: 'https://soulhunt.ggsk.dev/'
      },
      {
        label: { th: 'เปิดหน้าเกมบน Roblox', en: 'View on Roblox' },
        url: 'https://www.roblox.com/games/74464811278655'
      }
    ]
  },
  {
    id: 'proj-cyberchoice',
    categories: ['web'],
    image: './assets/images/projects/cyberchoice-ctf.webp',
    width: 640,
    height: 360,
    alt: {
      th: 'หน้าจอแสดงผลคะแนนการแข่งขัน CyberChoice CTFd Projector UI',
      en: 'CyberChoice CTFd live scoreboard and Projector UI preview'
    },
    year: '2024–2026',
    badge: {
      th: 'Web Platform · PSRU 1st Runner-Up',
      en: 'Web Platform · PSRU 1st Runner-Up'
    },
    title: {
      th: 'CyberChoice & PSRU CTF Platform — แพลตฟอร์มแข่งขันและ Projector UI แบบเรียลไทม์',
      en: 'CyberChoice & PSRU CTF Platform — Custom Real-Time Projector & Quiz Engine'
    },
    problem: {
      th: 'หน้าจอ CTFd มาตรฐานยังขาดมุมมองถ่ายทอดสดบนจอโปรเจกเตอร์สำหรับงานแข่งและกิจกรรมถามตอบแบบเรียลไทม์เหมือน Kahoot',
      en: 'Standard CTFd lacked a live auditorium projector display and fast quiz-style pacing for university and workshop events.'
    },
    solution: {
      th: 'พัฒนาปลั๊กอินเสริม CTFd พร้อม Projector UI แสดงผลสด รันเป็น Docker Compose (App + MariaDB + Redis) รองรับชุดโจทย์กว่า 280 ข้อ และออกแบบโจทย์แข่งขัน PSRU CTF',
      en: 'Built custom CTFd plugins and a live Projector UI packaged via Docker Compose (MariaDB + Redis), supporting 280+ challenges and event themes.'
    },
    outcome: {
      th: 'รองรับการจัดแข่งและอบรมจริง พร้อมผลงานคว้ารางวัลรองชนะเลิศระดับมหาวิทยาลัย (PSRU Cyber Hackathon)',
      en: 'Used across real competitions and backed by a 1st Runner-Up university finish at PSRU Cyber Hackathon.'
    },
    stack: ['Python / Flask', 'JavaScript', 'Docker Compose', 'MariaDB', 'Redis'],
    links: [
      {
        label: { th: 'ดู GitHub โปรไฟล์', en: 'GitHub Profile' },
        url: 'https://github.com/Harddisk4444'
      }
    ]
  },
  {
    id: 'proj-ai-pipeline',
    categories: ['ai', 'web'],
    image: './assets/images/projects/ai-automation.webp',
    width: 640,
    height: 360,
    alt: {
      th: 'ผังการทำงานระบบ AI Automation สรุปข้อมูลและสร้างเอกสารอัตโนมัติ',
      en: 'Workflow diagram of an automated AI ingestion and DOCX/PDF reporting pipeline'
    },
    year: '2026',
    badge: {
      th: 'AI Workflow · Document Automation',
      en: 'AI Workflow · Document Automation'
    },
    title: {
      th: 'AI Automation & Auto-Report Pipeline — ระบบดึงข้อมูล สรุปผล และจัดทำเอกสารอัตโนมัติ',
      en: 'AI Automation & Report Pipeline — Multi-Source Ingestion to DOCX/PDF'
    },
    problem: {
      th: 'งานรวบรวมข่าวสาร ตรวจสอบลิงก์ และจัดหน้าเอกสารรายงานประจำวันด้วยมือใช้เวลานาน และมักเกิดความผิดพลาดจากการคัดลอกวางซ้ำ',
      en: 'Manually collecting updates, checking source links, and formatting daily Word/PDF reports consumed hours of repetitive work.'
    },
    solution: {
      th: 'ออกแบบสคริปต์ Python + AI Prompt ที่มีกฎตรวจซ้ำ ตรวจสถานะลิงก์ต้นทาง HTTP 200 และเรนเดอร์ไฟล์ DOCX / PDF / Infographic พร้อมส่งสรุปอัตโนมัติ',
      en: 'Built an automated Python + LLM pipeline with deduplication, HTTP 200 link verification, and automated DOCX/PDF/infographic rendering.'
    },
    outcome: {
      th: 'ลดขั้นตอนการจัดทำและตรวจสอบเอกสารประจำวันลงอย่างมาก พร้อมปรับใช้กับสายงานลูกค้าได้ทันที (ไม่เปิดเผยข้อมูลภายในองค์กร)',
      en: 'Cut daily formatting and verification overhead substantially; adaptable to client workflows with full data confidentiality.'
    },
    stack: ['Python', 'LLM Workflow', 'python-docx', 'PyMuPDF', 'Webhook / API'],
    links: [
      {
        label: { th: 'ขอตัวอย่าง Workflow คล้ายกัน', en: 'Request Similar Workflow' },
        url: '#contact'
      }
    ]
  },
  {
    id: 'proj-media',
    categories: ['media'],
    image: './assets/images/projects/video-graphic.webp',
    width: 640,
    height: 360,
    alt: {
      th: 'ตัวอย่างงานตัดต่อคลิปสั้นและภาพ 3D GFX จาก Blender',
      en: 'Sample short-form video timeline and Blender 3D GFX thumbnail'
    },
    year: '2024–2026',
    badge: {
      th: 'Short-Form Video & 3D GFX',
      en: 'Short-Form Video & 3D GFX'
    },
    title: {
      th: 'คอนเทนต์คลิปสั้น TikTok / YouTube & งานภาพ Blender 3D GFX (@hddggsk)',
      en: 'Short-Form Video Production & Blender 3D GFX (@hddggsk)'
    },
    problem: {
      th: 'คลิปวิดีโอทั่วไปมักหลุดความสนใจใน 3 วินาทีแรก และหน้าปกไม่ดึงดูดให้คนกดคลิกในหน้าฟีดมือถือ',
      en: 'Raw footage often loses viewers in the first 3 seconds, and cluttered thumbnails fail to stand out on mobile feeds.'
    },
    solution: {
      th: 'จัดจังหวะเปิดคลิปให้เข้าประเด็นทันที ตัดช่วงเงียบ ใส่ซับไตเติลคอนทราสต์สูง และเรนเดอร์ภาพ 3D GFX / Key Art เฉพาะตัวใน Blender',
      en: 'Structured hook-first cuts, silence trimming, high-contrast captions, and custom Blender 3D renders for standout key art.'
    },
    outcome: {
      th: 'เผยแพร่จริงผ่านช่อง @hddggsk และเปิดรับงานตัดต่อแบบมีระบบคุ้มครองผู้ว่าจ้างบน Fastwork',
      en: 'Published across @hddggsk channels and ready for quick-turnaround freelance orders.'
    },
    stack: ['Short Video Editing', 'Subtitles & SFX', 'Blender 3D', 'Thumbnails'],
    links: [
      {
        label: { th: 'ดูช่อง TikTok @hddggsk', en: 'Watch on TikTok' },
        url: 'https://www.tiktok.com/@hddggsk'
      },
      {
        label: { th: 'ดูช่อง YouTube', en: 'YouTube Channel' },
        url: 'https://www.youtube.com/@hddGGSK'
      }
    ]
  },
  {
    id: 'proj-ggsk',
    categories: ['web'],
    image: './assets/images/projects/ggsk-studio.webp',
    width: 640,
    height: 360,
    alt: {
      th: 'ผลคะแนน Lighthouse 100 ทั้ง 4 หมวดของเว็บไซต์ ggsk.dev',
      en: 'Lighthouse 100 across all 4 categories on ggsk.dev'
    },
    year: '2026',
    badge: {
      th: 'Web Performance · Lighthouse 100×4',
      en: 'Web Performance · Lighthouse 100×4'
    },
    title: {
      th: 'GGSK.dev — เว็บไซต์พอร์ตโฟลิโอสถาปัตยกรรม Static Pre-Render (Lighthouse 100×4)',
      en: 'GGSK.dev — Static Pre-Rendered Studio Portfolio (Lighthouse 100×4)'
    },
    problem: {
      th: 'เว็บพอร์ตส่วนใหญ่ใช้ไลบรารีขนาดใหญ่จนโหลดช้าบนมือถือ ไม่มีระบบช่วยลูกค้าสรุปบรีฟ และไม่ผ่านเกณฑ์ความปลอดภัย CSP',
      en: 'Bloated portfolios load slowly on mobile, miss strict security headers, and make it hard for clients to start a project inquiry.'
    },
    solution: {
      th: 'พัฒนาด้วย TypeScript + Vite Custom Pre-render Plugin ไม่มี Framework หนัก ใส่ Content-Security-Policy เข้มงวด สลับ 2 ภาษา TH/EN และตัวช่วยคัดลอกบรีฟส่งแชท',
      en: 'Built with zero-framework TypeScript and build-time static pre-rendering, strict CSP, instant TH/EN toggle, and direct brief-to-chat tools.'
    },
    outcome: {
      th: 'ผ่านการทดสอบอัตโนมัติ Lighthouse 100 คะแนนเต็มทั้ง Performance, Accessibility, Best Practices และ SEO ทั้ง Mobile และ Desktop',
      en: 'Passes automated Lighthouse checks at 100/100/100/100 on both mobile and desktop.'
    },
    stack: ['TypeScript', 'Vite', 'Strict CSP', 'WCAG AA', 'Lighthouse 100'],
    links: [
      {
        label: { th: 'ดูหน้าจ้างงาน Fastwork', en: 'Fastwork Profile' },
        url: 'https://fastwork.com/user/ng7dih'
      }
    ]
  }
];
