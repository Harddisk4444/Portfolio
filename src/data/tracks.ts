import type { LocalizedList, LocalizedText } from './types';

export type TrackId = 'web' | 'ai' | 'media' | 'roblox';

export interface PriceTier {
  name: LocalizedText;
  price: LocalizedText;
  days: LocalizedText;
  detail: LocalizedText;
}

export interface ProofEvidence {
  kind: 'image' | 'before-after';
  caption: LocalizedText;
  image?: string;
  width?: number;
  height?: number;
  alt?: LocalizedText;
  browserTitle?: string;
  beforeLabel?: LocalizedText;
  beforeText?: LocalizedText;
  afterLabel?: LocalizedText;
  afterText?: LocalizedText;
  footnote?: LocalizedText;
  links: { label: LocalizedText; url: string }[];
}

export interface BuyerTrack {
  id: TrackId;
  tabLabel: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  tiers: PriceTier[];
  includedNote: LocalizedText;
  samplePrompts: LocalizedList;
  placeholder: LocalizedText;
  proof: ProofEvidence;
}

export const TRACKS: BuyerTrack[] = [
  {
    id: 'web',
    tabLabel: { th: 'เว็บไซต์ & Web App', en: 'Web & Web App' },
    headline: {
      th: 'หน้าเว็บโหลดไว รองรับมือถือ และตั้งค่าความปลอดภัยให้พร้อมตั้งแต่แรก',
      en: 'Fast, mobile-friendly sites and web apps with HTTPS and clean security defaults.'
    },
    summary: {
      th: 'เหมาะกับหน้า Landing Page ขายสินค้า เว็บแนะนำธุรกิจ พอร์ตโฟลิโอ หรือหน้า Dashboard ใช้งานภายใน จัดส่งพร้อม Domain และ SSL ให้เปิดใช้งานได้จริง',
      en: 'Landing pages, business sites, portfolios, or internal dashboards — delivered cleanly with domain, HTTPS, and clear handover notes.'
    },
    tiers: [
      {
        name: { th: 'Landing Page 1 หน้าจบ', en: 'Single-Page Landing' },
        price: { th: 'เริ่มต้น ฿3,500', en: 'From ฿3,500' },
        days: { th: '3–5 วัน', en: '3–5 days' },
        detail: { th: 'หน้าเดียวครบทุกส่วน + ปุ่มทัก LINE / Messenger / Fastwork + รองรับมือถือ', en: 'One focused page + mobile layout + direct LINE/FB/Fastwork chat buttons' }
      },
      {
        name: { th: 'เว็บธุรกิจ / พอร์ต 2 ภาษา', en: 'Bilingual Business / Portfolio' },
        price: { th: 'เริ่มต้น ฿7,900', en: 'From ฿7,900' },
        days: { th: '5–10 วัน', en: '5–10 days' },
        detail: { th: 'หลายหน้าหรือหลายหมวด + ปุ่มสลับ TH/EN + ตั้งค่า SEO และ Domain/HTTPS', en: 'Multi-section layout + TH/EN switch + SEO metadata and domain/HTTPS setup' }
      },
      {
        name: { th: 'Web App / Dashboard', en: 'Web App / Dashboard' },
        price: { th: 'เริ่มต้น ฿15,000+', en: 'From ฿15,000+' },
        days: { th: '10–14 วัน', en: '10–14 days' },
        detail: { th: 'ระบบหลังบ้าน ฟอร์มจัดการข้อมูล เชื่อมฐานข้อมูลหรือ Login ตามสโคป', en: 'Admin flows, database integration, role checks, scoped to your needs' }
      }
    ],
    includedNote: {
      th: 'ทุกแพ็กเกจได้ซอร์สโค้ดครบ 100% แก้ไขได้ 2–3 รอบตามสโคป และดูแลแก้บั๊กโค้ดเดิมให้ 30 วัน',
      en: 'Includes full source code ownership, 2–3 revision rounds within scope, and 30 days of bug-fix support.'
    },
    samplePrompts: {
      th: ['อยากได้เว็บ 1 หน้าสำหรับขายบริการ พร้อมปุ่มทัก LINE', 'อยากปรับเว็บเก่าให้โหลดเร็วขึ้นและเปิดบนมือถือสวย'],
      en: ['Need a 1-page service site with LINE contact', 'Redesign my current site for speed and mobile']
    },
    placeholder: {
      th: 'เช่น อยากทำหน้าเว็บแนะนำบริการ 1 หน้า มีฟอร์มติดต่อ งบประมาณ 4,000 บาท...',
      en: 'Example: Looking for a clean 1-page site with a LINE quote button around ฿4,000...'
    },
    proof: {
      kind: 'image',
      image: './assets/images/projects/soulhunt-web.webp',
      width: 800,
      height: 500,
      browserTitle: 'soulhunt.ggsk.dev',
      alt: {
        th: 'ภาพหน้าจอจริงของเว็บไซต์ soulhunt.ggsk.dev ที่ออกแบบและเปิดใช้งานจริง',
        en: 'Live screenshot of soulhunt.ggsk.dev website'
      },
      caption: {
        th: 'ตัวอย่างงานจริง: เว็บหลักเกม Soul Hunt (soulhunt.ggsk.dev) ทำเองทั้งโค้ด หน้าคู่มือ 2 ภาษา และวางระบบ CDN/SSL รวมถึงโปรเจกต์แข่งขัน CyberChoice CTF บน GitHub',
        en: 'Real shipped work: official bilingual site soulhunt.ggsk.dev plus the open-source CyberChoice CTF platform.'
      },
      links: [
        { label: { th: 'เปิดดูเว็บ soulhunt.ggsk.dev', en: 'Visit soulhunt.ggsk.dev' }, url: 'https://soulhunt.ggsk.dev/' },
        { label: { th: 'ดู GitHub', en: 'GitHub' }, url: 'https://github.com/Harddisk4444' }
      ]
    }
  },
  {
    id: 'ai',
    tabLabel: { th: 'ระบบ AI & Automation', en: 'AI & Automation' },
    headline: {
      th: 'ลดงานเอกสารและงานซ้ำๆ รายวัน ให้บอทและสคริปต์ช่วยจัดการแทน',
      en: 'Automate repetitive daily reporting, chat answers, and file handoffs.'
    },
    summary: {
      th: 'วางระบบ Prompt, Chatbot ตอบคำถามจากไฟล์สินค้า/คู่มือ หรือสคริปต์ดึงข้อมูลมาสรุปเป็นไฟล์ Word/PDF อัตโนมัติ เชื่อมกับ LINE, Sheet หรือ Webhook ได้',
      en: 'Custom Q&A bots grounded in your documents or Python scripts that gather inputs and output formatted DOCX/PDF reports automatically.'
    },
    tiers: [
      {
        name: { th: 'Prompt & สคริปต์ลดงาน 1 ขั้นตอน', en: 'Single-Task Script / Prompt' },
        price: { th: 'เริ่มต้น ฿2,500', en: 'From ฿2,500' },
        days: { th: '2–3 วัน', en: '2–3 days' },
        detail: { th: 'สคริปต์หรือ Prompt เฉพาะงาน เช่น สรุปข้อความ คัดกรองไฟล์ หรือจัดตาราง', en: 'Focused script or prompt flow to clean, summarize, or transform files' }
      },
      {
        name: { th: 'Chatbot / เชื่อม LINE & Sheets', en: 'Chatbot / LINE & Sheets' },
        price: { th: 'เริ่มต้น ฿5,500', en: 'From ฿5,500' },
        days: { th: '4–6 วัน', en: '4–6 days' },
        detail: { th: 'บอทตอบคำถามจากฐานข้อมูลร้าน + เชื่อม LINE / Webhook / Google Sheets', en: 'Document-backed Q&A bot wired to LINE Messaging API, Webhooks, or Sheets' }
      },
      {
        name: { th: 'Pipeline ออกรายงานอัตโนมัติ', en: 'Auto-Reporting Pipeline' },
        price: { th: 'เริ่มต้น ฿12,000+', en: 'From ฿12,000+' },
        days: { th: '7 วันขึ้นไป', en: '7+ days' },
        detail: { th: 'ดึงข้อมูลจากหลายแหล่ง ตรวจสอบความถูกต้อง แล้วจัดหน้าเป็น DOCX / PDF ส่งอัตโนมัติ', en: 'Multi-source ingestion, link/data verification, and automated DOCX/PDF output' }
      }
    ],
    includedNote: {
      th: 'ลูกค้าใช้ API Key ในบัญชีของตัวเองโดยตรง เพื่อคุมค่าใช้จ่ายและเก็บข้อมูลเป็นความลับ 100%',
      en: 'Uses your own API account keys so your data stays private and billing stays under your control.'
    },
    samplePrompts: {
      th: ['อยากทำบอทตอบคำถามลูกค้าใน LINE จากไฟล์ PDF สินค้า', 'อยากลดเวลาทำรายงานสรุปข่าว/เอกสารประจำวัน'],
      en: ['Need a LINE bot trained on our FAQ PDF', 'Automate our daily summary and DOCX export']
    },
    placeholder: {
      th: 'เช่น ทุกวันต้องรวบรวมข้อมูลจาก 5 เว็บมาทำสรุปใน Word อยากให้ทำอัตโนมัติ...',
      en: 'Example: We collect updates from 5 sources daily into a Word report and want it automated...'
    },
    proof: {
      kind: 'before-after',
      beforeLabel: { th: 'ก่อนใช้ระบบ (ทำมือ)', en: 'Before (Manual)' },
      beforeText: {
        th: 'เปิดเช็กหลายแหล่งทีละเว็บ ก๊อปข้อความ คอยเช็กว่าลิงก์ยังไม่เสีย และจัดหน้าไฟล์ Word/PDF เองทุกวัน ใช้เวลา ~1.5–2 ชม./รอบ',
        en: 'Manually checking multiple feeds, verifying source links, and formatting DOCX/PDF layouts took ~1.5–2 hours per cycle.'
      },
      afterLabel: { th: 'หลังวาง Pipeline', en: 'After (Automated)' },
      afterText: {
        th: 'รันสคริปต์เดียว: ดึงและกรองข่าวซ้ำ เช็ก HTTP 200 ทุกลิงก์อัตโนมัติ สรุปภาษาไทยที่อ่านเป็นธรรมชาติ และส่งออก DOCX/PDF พร้อมตรวจทานในไม่กี่นาที',
        en: 'Single workflow fetches feeds, deduplicates items, checks HTTP 200 status on references, drafts readable summaries, and exports formatted DOCX/PDF.'
      },
      footnote: {
        th: 'หมายเหตุ: ระบบงานจริงใช้สำหรับงานประจำและงานสายข้อมูล จึงไม่เปิดเผยภาพหน้าจอข้อมูลภายในองค์กรครับ',
        en: 'Internal screenshots are omitted to protect operational confidentiality.'
      },
      caption: {
        th: 'ตัวอย่างแนวทางลดงานเอกสารซ้ำซ้อนที่ทำใช้งานจริง (ปรับให้เข้ากับไฟล์และ LINE ของลูกค้าได้)',
        en: 'Real document-automation pattern adaptable to your files, Sheets, and LINE.'
      },
      links: [
        { label: { th: 'ทักเล่าหน้างานที่อยากลดเวลา', en: 'Tell me your workflow' }, url: '#contact' }
      ]
    }
  },
  {
    id: 'media',
    tabLabel: { th: 'ตัดต่อคลิป & กราฟิก', en: 'Video & 3D GFX' },
    headline: {
      th: 'ตัดคลิปสั้นเดินเรื่องกระชับ ใส่ซับอ่านง่ายบนมือถือ พร้อมภาพปกคมๆ',
      en: 'Tight short-form edits, mobile-readable subtitles, and Blender 3D thumbnails.'
    },
    summary: {
      th: 'รับตัดต่อคลิปแนวตั้ง Reels, TikTok, Shorts และคลิปรีวิว รวมถึงออกแบบหน้าปก YouTube แบนเนอร์ และเรนเดอร์ภาพ 3D GFX จาก Blender',
      en: 'Vertical cuts for Reels, TikTok, and Shorts with pacing, captions, and audio balance — plus YouTube thumbnails and Blender 3D renders.'
    },
    tiers: [
      {
        name: { th: 'ปกคลิป YouTube / แบนเนอร์ / 3D GFX', en: 'Thumbnail / Banner / 3D GFX' },
        price: { th: 'เริ่มต้น ฿800', en: 'From ฿800' },
        days: { th: '1–2 วัน', en: '1–2 days' },
        detail: { th: 'ภาพโปรโมท 1 ชิ้น จัดวางตัวหนังสืออ่านง่ายบนมือถือ + ไฟล์ต้นฉบับ', en: 'One high-contrast thumbnail, banner, or Blender render tuned for mobile feeds' }
      },
      {
        name: { th: 'ตัดต่อคลิปสั้น Reels / TikTok / Shorts', en: 'Short-Form Edit (≤ 60s)' },
        price: { th: 'เริ่มต้น ฿1,200', en: 'From ฿1,200' },
        days: { th: '2 วัน', en: '2 days' },
        detail: { th: 'ตัดช่วงเงียบ เร่งจังหวะเปิด 3 วิแรก ใส่ซับไทย/อังกฤษ + SFX พอดีหู', en: 'Silence removal, strong 3-second hook, clean subtitles, and balanced SFX' }
      },
      {
        name: { th: 'แพ็ก 5 คลิปสั้น + ปก (หรือคลิปยาว 3–8 นาที)', en: '5 Shorts Pack or 3–8m Long Video' },
        price: { th: 'เริ่มต้น ฿4,900', en: 'From ฿4,900' },
        days: { th: '3–5 วัน', en: '3–5 days' },
        detail: { th: 'เหมาะกับช่องที่ลงสม่ำเสมอ คุมโทนเดียวกันทั้งชุด แก้ได้ 3 รอบ', en: 'Consistent visual tone across a weekly batch or longer YouTube episode' }
      }
    ],
    includedNote: {
      th: 'ส่งออก MP4 1080p พร้อมอัปลง TikTok / Reels / YouTube ทันที และไม่วางซับทับโซนเมนูแอป',
      en: 'Delivered in 1080p MP4 with caption placement kept clear of TikTok/Reels UI overlays.'
    },
    samplePrompts: {
      th: ['มีคลิปดิบ 5 นาที อยากตัดเป็น Reels สั้น 45 วินาทีพร้อมซับ', 'อยากได้ปกคลิป YouTube + ปกเกม Roblox'],
      en: ['Cut a 5-min raw clip into a 45s subtitled TikTok', 'Need a Blender 3D thumbnail for YouTube/Roblox']
    },
    placeholder: {
      th: 'เช่น อยากตัดคลิป TikTok ความยาวประมาณ 45 วิ ใส่ซับอ่านง่าย ส่งงานวันศุกร์...',
      en: 'Example: Need 3 short Reels (~45s each) with bold captions delivered by Friday...'
    },
    proof: {
      kind: 'image',
      image: './assets/images/projects/soul-hunt.webp',
      width: 640,
      height: 360,
      alt: {
        th: 'ภาพคีย์อาร์ต 3D GFX เกม Soul Hunt สำหรับปกเกมและโปรโมท',
        en: 'Soul Hunt 3D GFX promo key art'
      },
      caption: {
        th: 'ภาพโปรโมท/คีย์อาร์ต 3D GFX และตัวอย่างคลิปตัดต่อจริงที่เผยแพร่บนช่อง TikTok @hddggsk และ YouTube @hddGGSK',
        en: 'Published 3D promo key art and live short-form video work on TikTok @hddggsk and YouTube @hddGGSK.'
      },
      links: [
        { label: { th: 'ดูคลิปจริง TikTok @hddggsk', en: 'TikTok @hddggsk' }, url: 'https://www.tiktok.com/@hddggsk' },
        { label: { th: 'ดูช่อง YouTube', en: 'YouTube @hddGGSK' }, url: 'https://www.youtube.com/@hddGGSK' }
      ]
    }
  },
  {
    id: 'roblox',
    tabLabel: { th: 'ระบบเกม Roblox', en: 'Roblox Dev' },
    headline: {
      th: 'ระบบเกม Luau แยก Server/Client ชัดเจน กันโกงพื้นฐาน พร้อม UI รองรับมือถือ',
      en: 'Server-authoritative Luau systems and mobile-ready UI tested in real play.'
    },
    summary: {
      th: 'รับเขียนระบบเกมเพลย์ใน Roblox Studio ตั้งแต่แก้บั๊กเฉพาะจุด สร้างระบบร้านค้า DataStore ระบบต่อสู้ จนถึงออกแบบ UI และเอฟเฟกต์ VFX',
      en: 'Roblox Studio gameplay engineering: bug fixes, DataStore, shops, combat kits, responsive PC/mobile UI, and smooth combat VFX.'
    },
    tiers: [
      {
        name: { th: 'แก้บั๊ก / ระบบย่อย 1 จุด', en: 'Bug Fix or 1 Small System' },
        price: { th: 'เริ่มต้น ฿1,500', en: 'From ฿1,500' },
        days: { th: '2–3 วัน', en: '2–3 days' },
        detail: { th: 'เช่น ประตูวาร์ป Gamepass ปุ่มเมนู UI 1 หน้า หรือไล่แก้บั๊กสคริปต์เดิม', en: 'Single UI screen, Gamepass hook, teleporter, or debugging an existing script' }
      },
      {
        name: { th: 'ระบบหลัก 1 ชุด', en: 'Core Gameplay System' },
        price: { th: 'เริ่มต้น ฿4,500', en: 'From ฿4,500' },
        days: { th: '4–7 วัน', en: '4–7 days' },
        detail: { th: 'เช่น ระบบ Combat, Quest, Shop + DataStore พร้อมเช็กสิทธิ์ฝั่ง Server', en: 'Complete Combat, Quest, or Shop + DataStore with server-side validation' }
      },
      {
        name: { th: 'ชุดระบบเกมครบ Loop + UI/VFX', en: 'Full Core Loop + UI & VFX' },
        price: { th: 'เริ่มต้น ฿12,000+', en: 'From ฿12,000+' },
        days: { th: '7–14 วัน', en: '7–14 days' },
        detail: { th: 'วางสถาปัตยกรรมทั้งระบบ แบ่งส่งทีละโมดูลให้ลองเล่นจริงระหว่างทำ', en: 'Modular Rojo/Studio architecture delivered in testable playable milestones' }
      }
    ],
    includedNote: {
      th: 'เทสต์ให้ทั้งมุมมองจอมือถือและพีซีก่อนส่ง ส่งเป็น .rbxl / .rbxm หรือประกอบเข้าแมพให้',
      en: 'Tested across mobile and desktop screen sizes, delivered as .rbxl/.rbxm or integrated directly.'
    },
    samplePrompts: {
      th: ['อยากให้ช่วยทำระบบร้านค้า + DataStore เก็บของไม่หาย', 'มีระบบสกิลเดิมบั๊กบนมือถือ อยากให้แก้และปรับ UI'],
      en: ['Need a Shop + safe DataStore system', 'Fix mobile UI scaling and combat remote bugs']
    },
    placeholder: {
      th: 'เช่น อยากได้ระบบ Quest + Shop ในแมพ Roblox ขอแบบเซฟ DataStore และกดบนมือถือได้...',
      en: 'Example: Need a Quest + Shop system with reliable DataStore and mobile UI...'
    },
    proof: {
      kind: 'image',
      image: './assets/images/projects/soulhunt-gameplay.webp',
      width: 800,
      height: 450,
      alt: {
        th: 'ภาพหน้าจอในเกม Soul Hunt จริงบน Roblox แสดง UI แผนที่ และแถบพลัง',
        en: 'Real in-game screenshot of Soul Hunt on Roblox showing UI, HUD, and world scene'
      },
      caption: {
        th: 'ภาพจริงจากเกม Soul Hunt ที่พัฒนาเองทั้งหมด (ระบบต่อสู้ วงแหวน บอส UI รองรับมือถือ และเว็บหลัก)',
        en: 'Live gameplay from Soul Hunt on Roblox — combat, bosses, DataStore, and mobile-ready HUD built end-to-end.'
      },
      links: [
        { label: { th: 'เข้าเล่น Soul Hunt บน Roblox', en: 'Play Soul Hunt on Roblox' }, url: 'https://www.roblox.com/games/74464811278655' },
        { label: { th: 'ดูหน้าคู่มือเว็บเกม', en: 'Game Site' }, url: 'https://soulhunt.ggsk.dev/' }
      ]
    }
  }
];
