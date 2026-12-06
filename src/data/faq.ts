import type { LocalizedText } from './types';

export interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export const FAQS: FaqItem[] = [
  {
    q: {
      th: 'ทักคุยตรง (LINE / Facebook) กับจ้างผ่าน Fastwork ต่างกันยังไง?',
      en: 'Direct chat (LINE / Messenger) vs. Fastwork — how should I hire?'
    },
    a: {
      th: 'ได้งานคุณภาพเดียวกันและราคาตั้งต้นเท่ากันครับ ถ้าต้องการระบบตัวกลางถือเงินคุ้มครองและออกเอกสารในแพลตฟอร์ม กดจ้างผ่าน Fastwork ได้เลย ส่วนถ้าอยากคุยสโคปเร็ว ปรับแพ็กเกจยืดหยุ่น หรือส่งไฟล์อ้างอิงง่ายๆ ทักทาง LINE (hddlegend) หรือ Facebook Messenger จะไวกว่าครับ',
      en: 'Same base rates and delivery standards. Choose Fastwork if you want platform escrow; message via LINE (hddlegend) or Facebook Messenger when you want quick back-and-forth scoping.'
    }
  },
  {
    q: {
      th: 'ยังคิดสโคปไม่ออก ทักไปถามเฉยๆ ก่อนได้ไหม?',
      en: 'Can I message even before my requirements are finalized?'
    },
    a: {
      th: 'ได้เลยครับ แค่เล่าเป้าหมายคร่าวๆ กับงบประมาณที่มี ผมจะช่วยสรุปให้ว่าควรทำส่วนไหนก่อนเพื่อให้คุ้มงบที่สุด ประเมินราคาฟรีไม่มีค่าใช้จ่ายครับ',
      en: 'Yes — share your goal and rough budget, and I will outline practical options and a clear quote at no cost.'
    }
  },
  {
    q: {
      th: 'แบ่งชำระและแก้งานระหว่างทำยังไง?',
      en: 'How do payments and revisions work?'
    },
    a: {
      th: 'งานส่วนใหญ่ปรับแก้ตามสโคปที่ตกลงได้ 2–3 รอบฟรี สำหรับงานเว็บหรือระบบขนาดกลางสามารถแบ่งจ่ายเป็นงวด (มัดจำเริ่มงาน / ส่งลิงก์ทดลองเล่น / ส่งมอบไฟล์จริง) เพื่อความสบายใจทั้งสองฝั่งครับ',
      en: 'Packages include 2–3 revision rounds within scope. Larger web or game builds can be split into clear deposit, preview, and final handover milestones.'
    }
  },
  {
    q: {
      th: 'ข้อมูลบริษัท รหัสผ่าน หรือไฟล์ลูกค้าจะปลอดภัยไหม?',
      en: 'How do you handle sensitive client credentials and files?'
    },
    a: {
      th: 'ผมมีพื้นฐานงานด้าน Cyber Security (ISC2 CC) จึงขอสิทธิ์เข้าถึงเท่าที่จำเป็นเท่านั้น ไม่เก็บรหัสผ่านลูกค้าหลังจบงาน และไม่นำข้อมูลภายในหรือไฟล์ส่วนตัวไปเผยแพร่ต่อเด็ดขาดครับ',
      en: 'With an ISC2 CC security background, I only request least-privilege access, hand back all accounts and code on completion, and keep client materials strictly confidential.'
    }
  }
];
