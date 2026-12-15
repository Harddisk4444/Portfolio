import type { GallerySlide } from './gallery';
import type { LocalizedList, LocalizedText } from './types';

export type TrackId = 'web' | 'ai' | 'media' | 'roblox';

export interface PriceTier {
  name: LocalizedText;
  price: LocalizedText;
  days: LocalizedText;
  detail: LocalizedText;
}

export interface ProofEvidence {
  kind: 'gallery' | 'gallery-with-ba';
  caption: LocalizedText;
  browserTitle?: string;
  slides: GallerySlide[];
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
        price: { th: 'เริ่มต้น ฿2,500', en: 'From ฿2,500' },
        days: { th: '3–5 วัน', en: '3–5 days' },
        detail: { th: 'หน้าเดียวครบทุกส่วน + ปุ่มทัก LINE / Messenger / Fastwork + รองรับมือถือ', en: 'One focused page + mobile layout + direct LINE/FB/Fastwork chat buttons' }
      },
      {
        name: { th: 'เว็บธุรกิจ / พอร์ต 2 ภาษา', en: 'Bilingual Business / Portfolio' },
        price: { th: 'เริ่มต้น ฿6,900', en: 'From ฿6,900' },
        days: { th: '5–10 วัน', en: '5–10 days' },
        detail: { th: 'หลายหน้าหรือหลายหมวด + ปุ่มสลับ TH/EN + ตั้งค่า SEO และ Domain/HTTPS', en: 'Multi-section layout + TH/EN switch + SEO metadata and domain/HTTPS setup' }
      },
      {
        name: { th: 'Web App / Dashboard', en: 'Web App / Dashboard' },
        price: { th: 'เริ่มต้น ฿14,900+', en: 'From ฿14,900+' },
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
      th: 'เช่น อยากทำหน้าเว็บแนะนำบริการ 1 หน้า มีฟอร์มติดต่อ งบประมาณ 3,000 บาท...',
      en: 'Example: Looking for a clean 1-page site with a LINE quote button around ฿4,000...'
    },
    proof: {
      kind: 'gallery',
      browserTitle: 'soulhunt.ggsk.dev · live production',
      slides: [
        {
          src: './assets/images/projects/soulhunt-web.webp',
          width: 800,
          height: 500,
          badge: 'soulhunt.ggsk.dev',
          alt: { th: 'หน้าแรกจริงของเว็บไซต์ soulhunt.ggsk.dev', en: 'Live hero page of soulhunt.ggsk.dev' },
          caption: { th: 'หน้าแรกจริง soulhunt.ggsk.dev — โหลดไว 2 ภาษา พร้อม CDN & SSL', en: 'Live hero at soulhunt.ggsk.dev — fast bilingual landing with CDN & SSL.' }
        },
        {
          src: './assets/images/gallery/web-soulhunt-guide.webp',
          width: 800,
          height: 500,
          badge: 'Interactive Guide',
          alt: { th: 'หน้าคู่มือระบบการเล่นบนเว็บ soulhunt.ggsk.dev', en: 'Gameplay guide section on soulhunt.ggsk.dev' },
          caption: { th: 'หน้าคู่มือระบบในเว็บ soulhunt.ggsk.dev — จัดวางแบบ Editorial อ่านง่ายทั้งเดสก์ท็อปและมือถือ', en: 'Editorial gameplay breakdown section designed for instant scannability.' }
        },
        {
          src: './assets/images/gallery/web-soulhunt-steal.webp',
          width: 800,
          height: 500,
          badge: 'Story Section',
          alt: { th: 'ส่วนเล่าฟีเจอร์ Steal Rings บน soulhunt.ggsk.dev', en: 'Steal Rings showcase section on soulhunt.ggsk.dev' },
          caption: { th: 'หน้าเล่าฟีเจอร์หลักพร้อมภาพจริง — สลับภาษา TH/EN ได้ทันทีไม่รีโหลดหน้า', en: 'Feature showcase block with instant client-side TH/EN language toggle.' }
        },
        {
          src: './assets/images/gallery/web-soulhunt-responsive.webp',
          width: 800,
          height: 500,
          badge: 'Desktop + Mobile',
          alt: { th: 'การแสดงผลจริงทั้งเดสก์ท็อปและจอมือถือของ soulhunt.ggsk.dev', en: 'Real desktop and mobile responsive views of soulhunt.ggsk.dev' },
          caption: { th: 'เทสต์จริงทั้งจอ Desktop และ Mobile (390px) ปุ่มกดถนัดมือ ไม่มีล้นจอ', en: 'Tested across desktop and 390px mobile viewports with zero horizontal overflow.' }
        },
        {
          src: './assets/images/gallery/web-ggsk-studio.webp',
          width: 800,
          height: 500,
          badge: 'ggsk.dev · LH 100×5',
          alt: { th: 'หน้าเว็บ ggsk.dev โฉมใหม่ที่ทำคะแนน Lighthouse 100 ครบ 5 หมวด', en: 'Renovated ggsk.dev studio site scoring Lighthouse 100 across all 5 categories' },
          caption: { th: 'เว็บ ggsk.dev นี้เอง — ทำคะแนน Lighthouse 100 ครบทุกหมวดทั้ง Mobile & Desktop', en: 'This very site (ggsk.dev) — built with strict CSP and Lighthouse 100 on mobile & desktop.' }
        }
      ],
      caption: {
        th: 'ตัวอย่างงานเว็บจริงที่เปิดใช้งานอยู่ (กดเลื่อนดูหลายมุม หรือคลิกที่ภาพเพื่อขยายเต็มจอ)',
        en: 'Real shipped websites in production — swipe slides or click any frame to zoom.'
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
        price: { th: 'เริ่มต้น ฿1,900', en: 'From ฿1,900' },
        days: { th: '2–3 วัน', en: '2–3 days' },
        detail: { th: 'สคริปต์หรือ Prompt เฉพาะงาน เช่น สรุปข้อความ คัดกรองไฟล์ หรือจัดตาราง', en: 'Focused script or prompt flow to clean, summarize, or transform files' }
      },
      {
        name: { th: 'Chatbot / เชื่อม LINE & Sheets', en: 'Chatbot / LINE & Sheets' },
        price: { th: 'เริ่มต้น ฿4,900', en: 'From ฿4,900' },
        days: { th: '4–6 วัน', en: '4–6 days' },
        detail: { th: 'บอทตอบคำถามจากฐานข้อมูลร้าน + เชื่อม LINE / Webhook / Google Sheets', en: 'Document-backed Q&A bot wired to LINE Messaging API, Webhooks, or Sheets' }
      },
      {
        name: { th: 'Pipeline ออกรายงานอัตโนมัติ', en: 'Auto-Reporting Pipeline' },
        price: { th: 'เริ่มต้น ฿11,900+', en: 'From ฿11,900+' },
        days: { th: '7–10 วัน', en: '7–10 days' },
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
      kind: 'gallery-with-ba',
      slides: [
        {
          src: './assets/images/gallery/ai-autopilot-cards.webp',
          width: 800,
          height: 500,
          badge: 'GGSK Autopilot',
          alt: { th: 'ภาพการ์ดสรุปข่าวและ Fact Check ที่ระบบ AI Autopilot สร้างอัตโนมัติ', en: 'Auto-generated Fact Check & Daily Deals social cards from GGSK Autopilot' },
          caption: { th: 'ผลลัพธ์จริงจาก GGSK Autopilot — ดึงข้อมูล ตรวจสอบแหล่งอ้างอิง และเรนเดอร์การ์ดโพสต์อัตโนมัติ', en: 'Real output from GGSK Autopilot: fetches sources, checks facts, and renders ready-to-post cards.' }
        },
        {
          src: './assets/images/gallery/media-techcast-shorts.webp',
          width: 800,
          height: 500,
          badge: 'Auto Storyboard',
          alt: { th: 'เฟรมวิดีโอสั้นที่สร้างจากสคริปต์และ Remotion Pipeline อัตโนมัติ', en: 'Short-form video frames generated via automated Remotion pipeline' },
          caption: { th: 'Automated Video Pipeline — แปลงบทสรุปเป็นสไลด์ซับไทยและเฟรมคลิปสั้นพร้อมส่งตัดต่อทันที', en: 'Automated Remotion storyboard pipeline converting structured summaries into vertical video frames.' }
        },
        {
          src: './assets/images/certificates/BDE Google AI Companion Toolkit - 2026.jpg',
          width: 1400,
          height: 1050,
          fit: 'contain',
          badge: 'BDE × Google · 2026',
          verifyUrl: 'https://www.facebook.com/photo/?fbid=2079554339435181&set=a.1240868353303788',
          alt: { th: 'ใบรับรอง AI Toolkit จาก BDE × TH AiPASS × Google for Education', en: 'BDE × TH AiPASS × Google for Education AI Toolkit certificate' },
          caption: { th: 'ใบรับรอง BDE × TH AiPASS × Google for Education — การประยุกต์ใช้ AI Tool Kit ในงานจริง (Aug 2026)', en: 'Verified BDE × TH AiPASS × Google for Education AI Toolkit credential (Aug 2026).' }
        },
        {
          src: './assets/images/certificates/Microsoft 365 Copilot - 2024.jpg',
          width: 2048,
          height: 1448,
          fit: 'contain',
          badge: 'NCSA × Microsoft',
          verifyUrl: 'https://www.facebook.com/photo/?fbid=1609409406449679&set=a.1240868353303788',
          alt: { th: 'ใบรับรอง Microsoft 365 Copilot Practitioner', en: 'Microsoft 365 Copilot Practitioner certificate' },
          caption: { th: 'ใบรับรอง Microsoft 365 Copilot Practitioner (NCSA × Microsoft) — ออกแบบ Prompt และลดงานเอกสาร', en: 'Verified NCSA × Microsoft 365 Copilot Practitioner certification.' }
        }
      ],
      beforeLabel: { th: 'ก่อนใช้ระบบ (ทำมือ)', en: 'Before (Manual)' },
      beforeText: {
        th: 'เปิดเช็กหลายแหล่งทีละเว็บ ก๊อปข้อความ เช็กลิงก์เสีย และจัดหน้า Word/PDF เองทุกวัน ~1.5–2 ชม./รอบ',
        en: 'Manually checking feeds, verifying links, and formatting DOCX/PDF layouts took ~1.5–2 hours per cycle.'
      },
      afterLabel: { th: 'หลังวาง Pipeline', en: 'After (Automated)' },
      afterText: {
        th: 'รันสคริปต์เดียว: ดึง-กรองข้อมูลซ้ำ เช็ก HTTP 200 อัตโนมัติ สรุปภาษาไทย และส่งออก DOCX/PDF พร้อมตรวจในไม่กี่นาที',
        en: 'Single workflow deduplicates sources, checks HTTP 200 links, drafts summaries, and exports formatted DOCX/PDF in minutes.'
      },
      footnote: {
        th: 'หมายเหตุ: ระบบงานประจำขององค์กรไม่เปิดเผยภาพข้อมูลภายใน แต่โชว์ผลลัพธ์จาก GGSK Autopilot ที่พัฒนาใช้งานเองแทนครับ',
        en: 'Internal organizational screens stay confidential; real outputs shown are from my own GGSK Autopilot pipeline.'
      },
      caption: {
        th: 'ผลลัพธ์จริงจากระบบสร้างคอนเทนต์และรายงานอัตโนมัติ พร้อมใบรับรองสาย AI',
        en: 'Real automation outputs & AI credentials adaptable to your files, Sheets, and LINE.'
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
        price: { th: 'เริ่มต้น ฿450', en: 'From ฿450' },
        days: { th: '1–2 วัน', en: '1–2 days' },
        detail: { th: 'ภาพโปรโมท 1 ชิ้น จัดวางตัวหนังสืออ่านง่ายบนมือถือ + ไฟล์ต้นฉบับ', en: 'One high-contrast thumbnail, banner, or Blender render tuned for mobile feeds' }
      },
      {
        name: { th: 'ตัดต่อคลิปสั้น Reels / TikTok / Shorts', en: 'Short-Form Edit (≤ 60s)' },
        price: { th: 'เริ่มต้น ฿750', en: 'From ฿750' },
        days: { th: '2 วัน', en: '2 days' },
        detail: { th: 'ตัดช่วงเงียบ เร่งจังหวะเปิด 3 วิแรก ใส่ซับไทย/อังกฤษ + SFX พอดีหู', en: 'Silence removal, strong 3-second hook, clean subtitles, and balanced SFX' }
      },
      {
        name: { th: 'แพ็ก 5 คลิปสั้น + ปก (หรือคลิปยาว 3–8 นาที)', en: '5 Shorts Pack or 3–8m Long Video' },
        price: { th: 'เริ่มต้น ฿3,400', en: 'From ฿3,400' },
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
      kind: 'gallery',
      slides: [
        {
          src: './assets/images/projects/soul-hunt.webp',
          width: 640,
          height: 360,
          badge: '3D Key Art',
          alt: { th: 'ภาพคีย์อาร์ต 3D GFX เกม Soul Hunt สำหรับปกเกมและโปรโมท', en: 'Soul Hunt 3D GFX promo key art' },
          caption: { th: 'คีย์อาร์ต 3D GFX เกม Soul Hunt — จัดแสง คอมโพส และไทโปกราฟีคมชัดบนจอมือถือ', en: 'Soul Hunt 3D promo key art composed for high-contrast mobile feeds.' }
        },
        {
          src: './assets/images/gallery/media-techcast-shorts.webp',
          width: 800,
          height: 500,
          badge: 'Shorts / Reels 9:16',
          alt: { th: 'ตัวอย่างเฟรมจริงจากคลิปสั้น GGSK Techcast 3 ช่วง (Hook / วิเคราะห์โค้ด / ข้อดี-ข้อจำกัด)', en: 'Three real vertical frames from GGSK Techcast short video' },
          caption: { th: 'เฟรมจริงจากคลิปสั้น GGSK Techcast — วางจังหวะ Hook, Motion Card และซับไทยไม่ทับโซนเมนูแอป', en: 'Real GGSK Techcast vertical frames: strong 3s hook, motion code cards, and UI-safe captions.' }
        },
        {
          src: './assets/images/gallery/media-yogreek-thumb.webp',
          width: 800,
          height: 500,
          badge: 'Game Thumbnail',
          alt: { th: 'ภาพหน้าปกเกม Fruity Yogreek Tycoon โทนสดใสสไตล์ซานโตรินี', en: 'Fruity Yogreek Tycoon bright promotional game thumbnail' },
          caption: { th: 'ภาพหน้าปกเกม Fruity Yogreek Tycoon — โทนสีสดใส ดึงสายตาและสื่อสารแนวเกมชัดเจนใน 1 วินาที', en: 'Fruity Yogreek Tycoon promo thumbnail communicating theme and gameplay loop at a glance.' }
        },
        {
          src: './assets/images/gallery/media-soul-steal.webp',
          width: 800,
          height: 500,
          badge: 'Promo Visual',
          alt: { th: 'ภาพโปรโมทฟีเจอร์ Steal Rings ของเกม Soul Hunt', en: 'Soul Hunt Steal Rings promotional visual' },
          caption: { th: 'ภาพโปรโมทอัปเดต Steal Rings — เล่าเรื่องในภาพเดียวด้วยคอนทราสต์แสงและเอฟเฟกต์พลัง', en: 'Update promo artwork telling the PvP ring-steal story in a single frame.' }
        },
        {
          src: './assets/images/gallery/media-soul-boss.webp',
          width: 800,
          height: 500,
          badge: '3D Character Render',
          alt: { th: 'ภาพเรนเดอร์ 3D บอส Gale Peacock จากเกม Soul Hunt', en: 'Gale Peacock 3D boss render from Soul Hunt' },
          caption: { th: 'ภาพเรนเดอร์ตัวละคร/บอส 3D (Gale Peacock) สำหรับการ์ดโปรโมทและสื่อโซเชียล', en: '3D boss showcase render (Gale Peacock) produced for web cards and social posts.' }
        }
      ],
      caption: {
        th: 'รวมงานปกเกม 3D GFX และเฟรมคลิปสั้นจริงที่ผลิตใช้งาน (กดดูได้ครบ 5 ภาพและขยายเต็มจอได้)',
        en: 'Published 3D promo visuals, thumbnails, and short-form video frames across TikTok & YouTube.'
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
        price: { th: 'เริ่มต้น ฿600', en: 'From ฿600' },
        days: { th: '2–3 วัน', en: '2–3 days' },
        detail: { th: 'เช่น ประตูวาร์ป Gamepass ปุ่มเมนู UI 1 หน้า หรือไล่แก้บั๊กสคริปต์เดิม', en: 'Single UI screen, Gamepass hook, teleporter, or debugging an existing script' }
      },
      {
        name: { th: 'ระบบหลัก 1 ชุด', en: 'Core Gameplay System' },
        price: { th: 'เริ่มต้น ฿2,900', en: 'From ฿2,900' },
        days: { th: '4–7 วัน', en: '4–7 days' },
        detail: { th: 'เช่น ระบบ Combat, Quest, Shop + DataStore พร้อมเช็กสิทธิ์ฝั่ง Server', en: 'Complete Combat, Quest, or Shop + DataStore with server-side validation' }
      },
      {
        name: { th: 'ชุดระบบเกมครบ Loop + UI/VFX', en: 'Full Core Loop + UI & VFX' },
        price: { th: 'เริ่มต้น ฿9,900+', en: 'From ฿9,900+' },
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
      kind: 'gallery',
      slides: [
        {
          src: './assets/images/projects/soulhunt-gameplay.webp',
          width: 800,
          height: 450,
          badge: 'Live In-Game HUD',
          alt: { th: 'ภาพหน้าจอในเกม Soul Hunt จริงบน Roblox แสดง UI แผนที่ และแถบพลัง', en: 'Real in-game screenshot of Soul Hunt on Roblox showing UI, HUD, and world scene' },
          caption: { th: 'ภาพจริงในเกม Soul Hunt — ระบบ HUD สกิล, วงแหวนพลัง, มินิแมพ และปุ่มควบคุมรองรับมือถือ', en: 'Live Soul Hunt gameplay HUD: skill bar, Spirit Rings, minimap, and mobile controls.' }
        },
        {
          src: './assets/images/gallery/roblox-rings.webp',
          width: 800,
          height: 500,
          badge: 'Ring VFX & DataStore',
          alt: { th: 'ระบบวงแหวนวิญญาณและการแสดงผล VFX ในเกม Soul Hunt', en: 'Spirit Ring progression and VFX display in Soul Hunt' },
          caption: { th: 'ระบบ Spirit Ring & Progression — คำนวณสถานะฝั่ง Server พร้อม VFX วงแหวนหลายระดับ', en: 'Server-validated Spirit Ring progression with multi-grade animated ring VFX.' }
        },
        {
          src: './assets/images/gallery/roblox-cavern.webp',
          width: 800,
          height: 500,
          badge: 'World & Boss Zone',
          alt: { th: 'ฉากโซน Heart Cavern ที่ออกแบบและจัดแสงใน Roblox Studio', en: 'Heart Cavern game zone built and lit in Roblox Studio' },
          caption: { th: 'โซน Heart Cavern — ออกแบบฉาก ระบบสปอว์นบอส และปรับแต่งแสงให้เฟรมเรตลื่นบนมือถือ', en: 'Heart Cavern boss arena engineered with mobile-friendly lighting and spawn loops.' }
        },
        {
          src: './assets/images/gallery/roblox-panther.webp',
          width: 800,
          height: 500,
          badge: 'Boss Combat AI',
          alt: { th: 'ระบบบอส Panther Queen และ Combat AI ในเกม Soul Hunt', en: 'Panther Queen boss encounter and combat AI in Soul Hunt' },
          caption: { th: 'ระบบบอส Panther Queen — AI โจมตีเป็นแพตเทิร์น แชร์ดรอปรางวัล และกันการยิง Remote ปลอม', en: 'Boss combat AI with patterned attacks, fair drop distribution, and server anti-exploit checks.' }
        },
        {
          src: './assets/images/gallery/media-yogreek-thumb.webp',
          width: 800,
          height: 500,
          badge: 'Tycoon System',
          alt: { th: 'โปรเจกต์เกมแนว Tycoon — Fruity Yogreek Tycoon ใน Roblox', en: 'Fruity Yogreek Tycoon Roblox project' },
          caption: { th: 'โปรเจกต์ Fruity Yogreek Tycoon — ระบบสายพานผลิต, อัปเกรดร้าน, Gamepass และ DataStore', en: 'Fruity Yogreek Tycoon — conveyor production loop, shop upgrades, Gamepasses, and DataStore.' }
        }
      ],
      caption: {
        th: 'ภาพจริงจากระบบเกม Roblox ที่พัฒนาเอง (กดเลื่อนดูครบ 5 ระบบ หรือกดเข้าเล่นจริงบน Roblox ได้เลย)',
        en: 'Live systems from Soul Hunt & Fruity Yogreek Tycoon — play live on Roblox or zoom any slide.'
      },
      links: [
        { label: { th: 'เข้าเล่น Soul Hunt บน Roblox', en: 'Play Soul Hunt on Roblox' }, url: 'https://www.roblox.com/games/74464811278655' },
        { label: { th: 'ดูหน้าคู่มือเว็บเกม', en: 'Game Site' }, url: 'https://soulhunt.ggsk.dev/' }
      ]
    }
  }
];
