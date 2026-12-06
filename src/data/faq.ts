import type { LocalizedText } from './types';

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: {
      th: 'ทักคุยบรีฟงาน',
      en: 'Share Your Brief'
    },
    detail: {
      th: 'ส่งตัวอย่างที่อยากได้หรือปัญหาที่ต้องการแก้ผ่าน LINE, Facebook หรือ Fastwork เพื่อเช็กความเป็นไปได้',
      en: 'Message via LINE, Facebook, or Fastwork with your goal, reference links, and target timeline.'
    }
  },
  {
    step: '02',
    title: {
      th: 'ประเมินราคาฟรี & ล็อกสโคป',
      en: 'Free Quote & Scope'
    },
    detail: {
      th: 'สรุปฟีเจอร์ ราคา และวันส่งมอบให้ชัดเจนก่อนเริ่มงาน จะได้เข้าใจตรงกันทั้งสองฝ่าย',
      en: 'Get a clear scope, fixed price quote, and delivery schedule with zero hidden costs.'
    }
  },
  {
    step: '03',
    title: {
      th: 'ลงมือทำ & อัปเดตเป็นระยะ',
      en: 'Build & Progress Updates'
    },
    detail: {
      th: 'ส่งภาพตัวอย่าง ลิงก์พรีวิว หรือคลิปทดลองให้ดูระหว่างทำ เพื่อปรับให้ตรงความต้องการแต่เนิ่นๆ',
      en: 'Receive preview links, screenshots, or test builds along the way so feedback stays quick.'
    }
  },
  {
    step: '04',
    title: {
      th: 'ตรวจรับงาน & ส่งมอบครบชุด',
      en: 'Review & Handover'
    },
    detail: {
      th: 'แก้ไขตามขอบเขตที่ตกลง ส่งมอบไฟล์ต้นฉบับหรือขึ้นระบบจริง พร้อมอธิบายวิธีใช้งาน',
      en: 'Final polish within agreed revisions, source or production deployment, and concise handover notes.'
    }
  }
];

export const FAQS: FaqItem[] = [
  {
    q: {
      th: 'จ้างตรงผ่าน LINE / Facebook หรือจ้างผ่าน Fastwork ต่างกันยังไง?',
      en: 'What is the difference between hiring directly vs. via Fastwork?'
    },
    a: {
      th: 'งานและราคาตั้งต้นเหมือนกันครับ ถ้าต้องการระบบตัวกลางถือเงินคุ้มครองผู้ว่าจ้างและออกเอกสารในแพลตฟอร์ม สามารถกดสั่งผ่าน Fastwork ได้เลย ส่วนถ้าอยากคุยเร็ว ปรับสโคปยืดหยุ่น หรือส่งไฟล์บรีฟทันที ทักทาง LINE (hddlegend) หรือ Facebook Messenger จะสะดวกกว่าครับ',
      en: 'Work quality and base pricing are identical. Use Fastwork when you want platform escrow and automated checkout; message directly on LINE (hddlegend) or Messenger when you want rapid scoping and flexible custom bundles.'
    }
  },
  {
    q: {
      th: 'ทักไปสอบถามหรือให้ประเมินราคาก่อนมีค่าใช้จ่ายไหม?',
      en: 'Do you charge for consultation or quotes?'
    },
    a: {
      th: 'ประเมินราคาและวางแผนเบื้องต้นให้ฟรีครับ แค่บอกเป้าหมายและงบคร่าวๆ ผมจะช่วยจัดลำดับว่าส่วนไหนควรทำก่อนเพื่อให้อยู่ในงบที่คุ้มที่สุด',
      en: 'No — consultation and scope quotes are free. Share your goal and rough budget, and I will outline the cleanest path.'
    }
  },
  {
    q: {
      th: 'แก้ไขงานได้กี่ครั้ง และแบ่งจ่ายเป็นงวดได้ไหม?',
      en: 'How do revisions and milestone payments work?'
    },
    a: {
      th: 'ปรับแก้งานตามสโคปที่ตกลงไว้ได้ 2–3 รอบฟรี สำหรับงานพัฒนาเว็บหรือระบบขนาดกลางสามารถแบ่งชำระเป็นมัดจำ + ส่งมอบพรีวิว + ส่งมอบงานจริง เพื่อให้มั่นใจทั้งสองฝ่ายครับ',
      en: 'Packages include 2–3 revision rounds within the agreed scope. Larger web or automation projects can be split into clear deposit and delivery milestones.'
    }
  },
  {
    q: {
      th: 'ข้อมูลบรีฟ รหัสผ่าน หรือไฟล์บริษัทปลอดภัยแค่ไหน?',
      en: 'How is client data or access credentials handled?'
    },
    a: {
      th: 'ผมทำงานสาย Cyber Security โดยตรง จึงใช้หลัก Least Privilege เสมอ: ขอสิทธิ์เท่าที่จำเป็น เก็บข้อมูลลูกค้าเป็นความลับ ไม่นำไปเผยแพร่ต่อ และส่งคืนสิทธิ์หรือโค้ดทั้งหมดหลังจบงาน',
      en: 'With a cybersecurity background, I follow least-privilege access strictly: credentials stay isolated, client data stays confidential, and full code/assets belong to you on delivery.'
    }
  },
  {
    q: {
      th: 'หลังส่งมอบงานแล้ว ถ้าอยากปรับแก้หรือเพิ่มฟีเจอร์ต่อมีค่าดูแลไหม?',
      en: 'Do you support updates after handover?'
    },
    a: {
      th: 'รับประกันแก้บั๊กจากโค้ดเดิมให้ฟรี 14–30 วันหลังส่งมอบ และหากต้องการเพิ่มฟีเจอร์ใหม่หรือดูแลรายเดือนสามารถทักคุยราคาตามจริงเป็นครั้งๆ ได้เลยครับ',
      en: 'Bug fixes for delivered code are covered free for 14–30 days after handover. New features or ongoing maintenance can be quoted separately as needed.'
    }
  }
];
