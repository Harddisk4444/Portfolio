import type { Lang, LocalizedText } from './types';
import type { ProjectCategory } from './projects';
import type { CertCategory } from './certs';

export const UI = {
  skipLink: { th: 'ข้ามไปยังเนื้อหาหลัก', en: 'Skip to main content' },
  navServices: { th: 'บริการ', en: 'Services' },
  navProjects: { th: 'ผลงาน', en: 'Work' },
  navCerts: { th: 'ใบรับรอง', en: 'Certificates' },
  navContact: { th: 'ติดต่อ', en: 'Contact' },
  navCta: { th: 'คุยงานเลย', en: 'Start a Project' },

  ctaLine: { th: 'ทัก LINE: hddlegend', en: 'LINE: hddlegend' },
  ctaMessenger: { th: 'ทัก Facebook Messenger', en: 'Facebook Messenger' },
  ctaFastwork: { th: 'จ้างผ่าน Fastwork', en: 'Hire on Fastwork' },
  ctaSeeServices: { th: 'ดูบริการและราคา', en: 'View Services & Rates' },

  trustCertsValue: { th: '33 ใบรับรอง', en: '33 Certificates' },
  trustCertsLabel: {
    th: 'ISC2 CC, NCSA, Google, AttackIQ, EC-Council',
    en: 'ISC2 CC, NCSA, Google, AttackIQ, EC-Council'
  },
  trustSecurityValue: { th: 'พื้นฐาน Cyber Security', en: 'Security-First Build' },
  trustSecurityLabel: {
    th: 'เว็บโหลดไว คะแนนเต็ม Lighthouse และใส่ใจความปลอดภัย',
    en: 'Fast Lighthouse-100 architecture with secure defaults'
  },
  trustDegreeValue: { th: 'วศ.บ. วิศวกรรมคอมพิวเตอร์', en: 'B.Eng. Computer Engineering' },
  trustDegreeLabel: {
    th: 'เกรดเฉลี่ย 3.31 · ทำงานเป็นระบบ ตรงเวลา',
    en: 'GPA 3.31 · Structured workflow & clear handover'
  },
  trustProtectValue: { th: 'รับงานตรงหรือผ่าน Fastwork', en: 'Direct Chat or Fastwork Escrow' },
  trustProtectLabel: {
    th: 'เลือกทักตรง LINE/FB หรือสั่งซื้อผ่านแพลตฟอร์ม Fastwork ได้ทันที',
    en: 'Message directly on LINE/FB or order safely via Fastwork'
  },

  servicesKicker: { th: 'บริการที่เปิดรับ', en: 'Services' },
  servicesTitle: { th: 'เลือกงานที่อยากให้ช่วยดูแล', en: 'How I Can Help Your Project' },
  servicesLede: {
    th: 'ทุกบริการประเมินราคาจริงตามขอบเขตงานให้ฟรีก่อนเริ่มทำ กดเลือกบริการเพื่อส่งบรีฟได้ทันที',
    en: 'Every project starts with a free, clear scope estimate. Pick a track below to pre-fill your brief.'
  },
  servicesScopeBtn: { th: 'ขอประเมินราคาบริการนี้', en: 'Quote This Service' },
  servicesDirectBtn: { th: 'ทัก LINE สอบถาม', en: 'Ask on LINE' },

  projectsKicker: { th: 'ผลงานจริง', en: 'Case Studies' },
  projectsTitle: { th: 'ตัวอย่างผลงานใน 4 สายงานหลัก', en: 'Selected Real-World Work' },
  projectsLede: {
    th: 'ผลงานที่พัฒนาและเผยแพร่จริง ตั้งแต่งานระบบ Roblox เว็บแพลตฟอร์ม AI Workflow จนถึงงานสื่อ 3D และคลิปสั้น',
    en: 'Shipped games, full-stack competition platforms, AI reporting pipelines, and short-form visual content.'
  },
  labelProblem: { th: 'โจทย์:', en: 'Challenge:' },
  labelSolution: { th: 'สิ่งที่ทำ:', en: 'Built:' },
  labelOutcome: { th: 'ผลลัพธ์:', en: 'Result:' },

  processKicker: { th: 'ขั้นตอนทำงาน & FAQ', en: 'Process & FAQ' },
  processTitle: { th: 'ทำงานเป็นขั้นตอน สื่อสารตรงไปตรงมา', en: 'Clear Process from Brief to Delivery' },

  certsKicker: { th: 'หลักฐานความเชี่ยวชาญ', en: 'Verified Credentials' },
  certsTitle: { th: 'ใบรับรองและเกียรติบัตร (33 รายการ)', en: 'Certificates & Achievements (33)' },
  certsLede: {
    th: 'กดที่รายการเพื่อเปิดดูภาพใบรับรองฉบับจริงและลิงก์ตรวจสอบในอัลบั้มสาธารณะ',
    en: 'Select any credential below to inspect the actual certificate image and verification link.'
  },
  certsVerifyBtn: { th: 'ดูโพสต์ต้นฉบับบน Facebook', en: 'Verify on Facebook Album' },
  certsAlbumBtn: { th: 'เปิดอัลบั้ม 33 ใบทั้งหมด', en: 'Open Full Album' },

  contactKicker: { th: 'เริ่มต้นคุยงาน', en: 'Start a Conversation' },
  contactTitle: { th: 'ส่งบรีฟด่วนหรือทักแชทได้เลย', en: 'Send a Quick Brief or Message Directly' },
  contactLede: {
    th: 'เลือกบริการและงบประมาณคร่าวๆ ระบบจะจัดข้อความบรีฟให้อัตโนมัติ กดคัดลอกแล้ววางส่งในแชท LINE หรือ Messenger ได้ทันที',
    en: 'Pick your service track and rough budget to generate a clean summary ready to paste into LINE, Messenger, or Email.'
  },

  briefServiceLabel: { th: 'ต้องการให้ช่วยงานด้านไหน', en: 'Service Needed' },
  briefBudgetLabel: { th: 'งบประมาณโดยประมาณ', en: 'Estimated Budget' },
  briefTimelineLabel: { th: 'ระยะเวลาที่อยากได้งาน', en: 'Target Timeline' },
  briefDetailLabel: { th: 'รายละเอียดสั้นๆ หรือลิงก์ตัวอย่าง', en: 'Brief Details or Reference Links' },
  briefDetailPlaceholder: {
    th: 'เช่น อยากได้หน้า Landing Page ขายคอร์สออนไลน์ มีปุ่มทัก LINE ประมาณ 1 หน้า...',
    en: 'Example: Need a fast Thai/EN landing page with LINE lead capture...'
  },
  briefPreviewLabel: { th: 'ข้อความบรีฟที่จะคัดลอกไปส่งแชท', en: 'Ready-to-Send Summary Preview' },
  briefCopyBtn: { th: 'คัดลอกข้อความบรีฟ', en: 'Copy Brief' },
  briefLineBtn: { th: 'คัดลอก & ทัก LINE', en: 'Copy & Open LINE' },
  briefMessengerBtn: { th: 'คัดลอก & ทัก Messenger', en: 'Copy & Open Messenger' },
  briefEmailBtn: { th: 'ส่งทาง Email', en: 'Send via Email' },

  channelTitle: { th: 'ช่องทางติดต่อหลัก', en: 'Direct Channels' },
  channelSub: {
    th: 'ตอบไว ช่วงกลางวันทักทิ้งไว้ได้ตลอด ช่วงเย็นและวันหยุดตอบต่อเนื่องครับ',
    en: 'Leave a message anytime for fast scoping and clear turnaround quotes.'
  },
  stickyLabel: { th: 'ทักคุยงาน:', en: 'Contact:' },

  footerNote: {
    th: 'พัฒนาแบบ Static Pre-Render ปลอด Tracker ไม่เก็บข้อมูลส่วนตัว · LINE: hddlegend · Email: nattachaiatc@gmail.com',
    en: 'Built as static HTML with zero trackers · LINE: hddlegend · Email: nattachaiatc@gmail.com'
  }
} as const;

export const PROJECT_FILTERS: { id: 'all' | ProjectCategory; label: LocalizedText }[] = [
  { id: 'all', label: { th: 'ทั้งหมด', en: 'All' } },
  { id: 'web', label: { th: 'Web & Platform', en: 'Web & Platform' } },
  { id: 'ai', label: { th: 'AI Automation', en: 'AI Automation' } },
  { id: 'media', label: { th: 'Video & 3D GFX', en: 'Video & 3D GFX' } },
  { id: 'roblox', label: { th: 'Roblox Dev', en: 'Roblox Dev' } }
];

export const CERT_FILTERS: { id: 'all' | CertCategory; label: LocalizedText }[] = [
  { id: 'all', label: { th: 'ทั้งหมด (33)', en: 'All (33)' } },
  { id: 'cyber', label: { th: 'Cybersecurity & DFIR', en: 'Cybersecurity & DFIR' } },
  { id: 'ai', label: { th: 'AI & Automation', en: 'AI & Automation' } },
  { id: 'marketing', label: { th: 'Digital Marketing', en: 'Digital Marketing' } },
  { id: 'events', label: { th: 'การแข่งขันและอบรม', en: 'Competitions & Events' } }
];

export const BUDGET_OPTIONS: { value: string; label: LocalizedText }[] = [
  { value: 'unsure', label: { th: 'ยังไม่แน่ใจ (ขอประเมินฟรีตามสโคป)', en: 'Not sure yet (Free quote)' } },
  { value: 'under-3k', label: { th: 'ต่ำกว่า ฿3,000', en: 'Under ฿3,000' } },
  { value: '3k-10k', label: { th: '฿3,000 – ฿10,000', en: '฿3,000 – ฿10,000' } },
  { value: '10k-30k', label: { th: '฿10,000 – ฿30,000', en: '฿10,000 – ฿30,000' } },
  { value: '30k-plus', label: { th: 'มากกว่า ฿30,000', en: '฿30,000+' } }
];

export const TIMELINE_OPTIONS: { value: string; label: LocalizedText }[] = [
  { value: 'flexible', label: { th: 'ยืดหยุ่นได้ (คุยกำหนดวันตามสโคป)', en: 'Flexible (By scope)' } },
  { value: 'urgent', label: { th: 'ด่วนภายใน 2–3 วัน', en: 'Urgent (2–3 days)' } },
  { value: 'week', label: { th: 'ภายใน 1 สัปดาห์', en: 'Within 1 week' } },
  { value: 'month', label: { th: 'ภายใน 2–4 สัปดาห์', en: '2–4 weeks' } }
];

export function t(obj: LocalizedText, lang: Lang): string {
  return obj[lang];
}
