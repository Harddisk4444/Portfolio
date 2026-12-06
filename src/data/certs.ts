import type { LocalizedText } from './types';

export type CertCategory = 'cyber' | 'ai' | 'marketing' | 'events';

export interface Certificate {
  id: string;
  category: CertCategory;
  featured?: boolean;
  title: string;
  issuer: string;
  date: string;
  description: LocalizedText;
  image: string;
  width: number;
  height: number;
  verifyUrl: string;
}

const ALBUM_URL = 'https://www.facebook.com/media/set/?set=a.1240868353303788&type=3';
const fbPhoto = (fbid: string) => `https://www.facebook.com/photo/?fbid=${fbid}&set=a.1240868353303788`;

export const CERTS: Certificate[] = [
  {
    id: 'cert_33',
    category: 'cyber',
    featured: true,
    title: 'Foundations of Cyber Threat Intelligence (0.75 CPE)',
    issuer: 'AttackIQ Academy',
    date: 'Oct 2026',
    description: {
      th: 'จบหลักสูตรพื้นฐานด้าน Cyber Threat Intelligence (CTI) ระดับปฏิบัติการ พร้อมหน่วยกิต .75 CPE',
      en: 'Completed AttackIQ Academy Cyber Threat Intelligence foundations covering adversary behavior and intelligence application (.75 CPE).'
    },
    image: './assets/images/certificates/AttackIQ Foundations of Cyber Threat Intelligence - 2026.jpg',
    width: 1400,
    height: 991,
    verifyUrl: fbPhoto('2107369453320336')
  },
  {
    id: 'cert_32',
    category: 'ai',
    featured: true,
    title: 'ปัญญาประดิษฐ์เพื่อนคู่คิด Tool Kit เพื่อความสุขสำเร็จ',
    issuer: 'BDE × TH AiPASS × Google for Education',
    date: 'Aug 2026',
    description: {
      th: 'ผ่านการอบรมการใช้เครื่องมือ AI เพื่อเพิ่มประสิทธิภาพการทำงานและสร้างสรรค์ผลงาน (สำนักงานคณะกรรมการดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งชาติ)',
      en: 'Certified by BDE, TH Ai Passport, and Google for Education on practical generative AI toolkits for workflow productivity.'
    },
    image: './assets/images/certificates/BDE Google AI Companion Toolkit - 2026.jpg',
    width: 1400,
    height: 1050,
    verifyUrl: fbPhoto('2079554339435181')
  },
  {
    id: 'cert_31',
    category: 'cyber',
    featured: true,
    title: 'การเตรียมความพร้อมระบบสารสนเทศเพื่อเข้าสู่ยุคควอนตัม ครั้งที่ 1',
    issuer: 'NCSA Thailand (สกมช.)',
    date: 'May 2026',
    description: {
      th: 'ผ่านการฝึกอบรมเชิงปฏิบัติการเตรียมความพร้อมระบบสารสนเทศและแผนรับมือด้านความมั่นคงปลอดภัยยุคควอนตัม สำหรับผู้ปฏิบัติงาน',
      en: 'Completed NCSA practitioner training on post-quantum readiness and enterprise information system migration planning.'
    },
    image: './assets/images/certificates/NCSA Quantum-Era Information Systems Readiness - 2026.jpg',
    width: 1400,
    height: 1050,
    verifyUrl: fbPhoto('2021072455283370')
  },
  {
    id: 'cert_30',
    category: 'events',
    featured: true,
    title: 'NCSA AI CTF 2026 Thailand Tournament',
    issuer: 'NCSA Thailand / THNCA',
    date: 'Mar 2026',
    description: {
      th: 'เข้าร่วมการแข่งขัน NCSA AI CTF 2026 แก้โจทย์ด้านความปลอดภัยระบบ AI และการป้องกันภัยคุกคามยุคใหม่',
      en: 'Competed in NCSA AI CTF 2026 Thailand Tournament tackling AI security, prompt abuse, and defensive CTF scenarios.'
    },
    image: './assets/images/certificates/NCSA AI CTF 2026.jpg',
    width: 1400,
    height: 990,
    verifyUrl: ALBUM_URL
  },
  {
    id: 'cert_11',
    category: 'cyber',
    title: 'พระราชบัญญัติการปฏิบัติราชการทางอิเล็กทรอนิกส์ (Digital Government Act)',
    issuer: 'DGA / TDGA',
    date: '2026',
    description: {
      th: 'ผ่านการอบรมมาตรฐานการบริการดิจิทัลภาครัฐและกรอบกฎหมายธุรกรรมอิเล็กทรอนิกส์',
      en: 'Certified on Thailand Digital Government Act standards, electronic workflows, and compliant digital public services.'
    },
    image: './assets/images/certificates/Digital Government Act - 2026.jpg',
    width: 1448,
    height: 2048,
    verifyUrl: fbPhoto('1981712415886041')
  },
  {
    id: 'cert_6',
    category: 'ai',
    title: 'AI for Smart Office',
    issuer: 'NCSA / Smart Academy',
    date: '2026',
    description: {
      th: 'ประยุกต์ใช้ Generative AI ช่วยจัดการเอกสารอัตโนมัติ และลดขั้นตอนงานสำนักงาน',
      en: 'Validates practical use of generative AI to automate documentation and streamline daily workflows.'
    },
    image: './assets/images/certificates/Certificate_for_AI_for_Smart_Office - 2026.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1933954700661813')
  },
  {
    id: 'cert_25',
    category: 'events',
    title: "Thailand's National Cyber Exercise 2025 (NCX 2025)",
    issuer: 'NCSA Thailand (สกมช.)',
    date: '2025',
    description: {
      th: 'ร่วมฝึกซ้อมรับมือภัยคุกคามทางไซเบอร์ระดับชาติ (NCX 2025) ด้านโครงสร้างพื้นฐานสำคัญของประเทศ',
      en: 'Participated in Thailand national cyber defense tabletop and operational exercises (NCX 2025).'
    },
    image: "./assets/images/certificates/Thailand's National Cyber Exercise 2025 (NCX 2025).jpg",
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1933322450725038')
  },
  {
    id: 'cert_7',
    category: 'cyber',
    title: 'Certified Cybersecurity Educator Professional (CCEP)',
    issuer: 'Red Team Leaders / NCSA',
    date: 'Dec 2025',
    description: {
      th: 'รับรองทักษะการถ่ายทอดความรู้และออกแบบแนวทางป้องกันภัยไซเบอร์สำหรับองค์กรและผู้เรียน',
      en: 'Certifies capability to train teams and design practical security awareness programs.'
    },
    image: './assets/images/certificates/Certified Cybersecurity Educator Professional (CCEP) - 2025.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1882309245826359')
  },
  {
    id: 'cert_27',
    category: 'cyber',
    title: 'Threat Hunting Endgame Workshop',
    issuer: 'UK Government / NCSA / BSSN / BAE Systems',
    date: 'Nov 2025',
    description: {
      th: 'อบรมเชิงปฏิบัติการนานาชาติ Threat Hunting ขั้นสูง วิเคราะห์ Memory, Registry และติดตามร่องรอยผู้โจมตี',
      en: 'International workshop hosted by BSSN & BAE Systems covering advanced endpoint threat hunting and IoC analysis.'
    },
    image: './assets/images/certificates/Threat Hunting Endgame Workshop 2025.jpg',
    width: 2048,
    height: 1444,
    verifyUrl: fbPhoto('1860383841352233')
  },
  {
    id: 'cert_8',
    category: 'cyber',
    featured: true,
    title: 'ISC2 Certified in Cybersecurity (CC)',
    issuer: 'ISC2',
    date: 'Dec 2024',
    description: {
      th: 'วุฒิบัตรสากลด้านความปลอดภัยไซเบอร์จาก ISC2 ครอบคลุมหลักการป้องกันระบบ เครือข่าย และควบคุมสิทธิ์การเข้าถึง (ผลถึง พ.ย. 2027)',
      en: 'Global ISC2 certification validating security principles, incident response, access control, and network defense (active through Nov 2027).'
    },
    image: './assets/images/certificates/Certified in Cybersecurity (CC)- 2024.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1585293075527979')
  },
  {
    id: 'cert_24',
    category: 'events',
    title: "Thailand's National Cyber Exercise 2024 (NCX 2024)",
    issuer: 'NCSA Thailand (สกมช.)',
    date: '2024',
    description: {
      th: 'ผ่านการฝึกซ้อมรับมือเหตุการณ์ภัยคุกคามไซเบอร์ระดับชาติประจำปี 2024',
      en: 'Active participant in Thailand National Cyber Exercise 2024 incident response simulations.'
    },
    image: "./assets/images/certificates/Thailand's National Cyber Exercise 2024.jpg",
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1663229381067681')
  },
  {
    id: 'cert_18',
    category: 'ai',
    title: 'Microsoft 365 Copilot Practitioner',
    issuer: 'NCSA × Microsoft',
    date: 'Dec 2024',
    description: {
      th: 'การใช้ AI และ Copilot ออกแบบ Prompt เพื่อเร่งความเร็วการทำงานเอกสารและวิเคราะห์ข้อมูลในองค์กร',
      en: 'Joint NCSA × Microsoft program covering prompt design and Copilot automation workflows.'
    },
    image: './assets/images/certificates/Microsoft 365 Copilot - 2024.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1609409406449679')
  },
  {
    id: 'cert_1',
    category: 'ai',
    title: 'AI Skills for All',
    issuer: 'NCSA × Microsoft',
    date: 'Dec 2024',
    description: {
      th: 'พื้นฐานแนวคิดและการประยุกต์ใช้ปัญญาประดิษฐ์อย่างปลอดภัยในงานสายอาชีพจริง',
      en: 'Foundational knowledge of artificial intelligence tools and responsible real-world adoption.'
    },
    image: './assets/images/certificates/AI Skills for All - 2024.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1609409433116343')
  },
  {
    id: 'cert_23',
    category: 'events',
    title: 'Thailand Cyber Top Talent 2024',
    issuer: 'NCSA / THNCA / Huawei',
    date: 'Oct 2024',
    description: {
      th: 'เข้าร่วมการแข่งขันทักษะความปลอดภัยไซเบอร์ระดับประเทศ (ทีม 9tun)',
      en: 'Competed in Thailand Cyber Top Talent 2024 national CTF championship (Team 9tun).'
    },
    image: './assets/images/certificates/Thailand Cyber Top Talent 2024.jpg',
    width: 2048,
    height: 1449,
    verifyUrl: fbPhoto('1573339500056670')
  },
  {
    id: 'cert_9',
    category: 'cyber',
    title: 'Cybersecurity Foundation Course (21 hrs)',
    issuer: 'NCSA e-Learning',
    date: 'Aug 2024',
    description: {
      th: 'หลักสูตรความมั่นคงปลอดภัยไซเบอร์พื้นฐาน 21 ชั่วโมง สถาปัตยกรรมระบบปลอดภัยและการป้องกันเครือข่าย',
      en: '21-hour foundation course on secure architecture and network defense mechanisms.'
    },
    image: './assets/images/certificates/Cybersecurity Foundation Course - 2024.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1570172617040025')
  },
  {
    id: 'cert_5',
    category: 'events',
    title: 'CWIE Day 2024 — Oral Presentation',
    issuer: 'CWIE Association',
    date: 'Apr 2024',
    description: {
      th: 'การแข่งขันผลงานสหกิจศึกษาและการศึกษาเชิงบูรณาการกับการทำงาน ประเภท Oral Presentation ด้านวิทยาศาสตร์และเทคโนโลยี',
      en: 'Presented science and technology cooperative work-integrated project at CWIE Day 2024.'
    },
    image: './assets/images/certificates/CWIE - 2024.jpg',
    width: 828,
    height: 584,
    verifyUrl: fbPhoto('1443775599679728')
  },
  {
    id: 'cert_29',
    category: 'cyber',
    title: 'TI & MXDR / DFIR / Threat Hunting Practical Training',
    issuer: 'Group-IB',
    date: '2024',
    description: {
      th: 'การประยุกต์ใช้ Threat Intelligence, MXDR, Threat Hunting และการสืบสวนภัยคุกคามไซเบอร์ในเคสจริง',
      en: 'Operational use cases in Threat Intelligence, MXDR, DFIR, Threat Hunting, and cyber investigations.'
    },
    image: './assets/images/certificates/dfir - 2024_02.jpg',
    width: 2048,
    height: 1447,
    verifyUrl: fbPhoto('1430153367708618')
  },
  {
    id: 'cert_28',
    category: 'cyber',
    title: 'หลักสูตรการตอบสนองและรับมือภัยคุกคามทางไซเบอร์ภาคปฏิบัติ (DFIR)',
    issuer: 'NCSA / ThaiCERT / Group-IB / Atlantex',
    date: '2024',
    description: {
      th: 'อบรมเชิงปฏิบัติการยับยั้งเหตุ วิเคราะห์ Log และตรวจพิสูจน์พยานหลักฐานดิจิทัลบนระบบปลายทาง',
      en: 'Hands-on training on rapid threat containment, forensic log reconstruction, and endpoint triage.'
    },
    image: './assets/images/certificates/dfir - 2024.jpg',
    width: 2000,
    height: 1414,
    verifyUrl: fbPhoto('1404795026911119')
  },
  {
    id: 'cert_19',
    category: 'cyber',
    title: 'Network Defense Essentials (NDE)',
    issuer: 'EC-Council',
    date: 'Nov 2023',
    description: {
      th: 'การวางระบบป้องกันเครือข่าย Firewall, โปรโตคอลที่ปลอดภัย และการตรวจจับผู้บุกรุก',
      en: 'Foundational network defense covering firewall policy design, secure protocols, and IDS/IPS monitoring.'
    },
    image: './assets/images/certificates/Network Defense Essentials - 2023.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1366693534054602')
  },
  {
    id: 'cert_13',
    category: 'cyber',
    title: 'Ethical Hacking Essentials (EHE)',
    issuer: 'EC-Council',
    date: 'Nov 2023',
    description: {
      th: 'พื้นฐานการทดสอบเจาะระบบ ตรวจช่องโหว่เว็บแอปพลิเคชัน และจำลองมุมมองผู้โจมตีเพื่อปิดช่องโหว่',
      en: 'Core skills in vulnerability scanning, web app exploitation concepts, and ethical penetration testing.'
    },
    image: './assets/images/certificates/Ethical Hacking Essentials - 2023.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1366693550721267')
  },
  {
    id: 'cert_10',
    category: 'cyber',
    title: 'Digital Forensics Essentials (DFE)',
    issuer: 'EC-Council',
    date: 'Nov 2023',
    description: {
      th: 'หลักการเก็บและวิเคราะห์หลักฐานดิจิทัลบนระบบไฟล์และการสืบสวนเหตุการณ์ผิดปกติ',
      en: 'Digital forensics fundamentals: evidence handling, file system analysis, and incident investigation.'
    },
    image: './assets/images/certificates/Digital Forensics Essentials - 2023.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1366693537387935')
  },
  {
    id: 'cert_4',
    category: 'cyber',
    title: 'Basic Cybersecurity',
    issuer: 'NCSA THNCA MOOC',
    date: 'Sep 2023',
    description: {
      th: 'พื้นฐานความมั่นคงปลอดภัยไซเบอร์ ความปลอดภัยรหัสผ่าน ความเป็นส่วนตัวของข้อมูล และการใช้งานอย่างปลอดภัย',
      en: 'Core cybersecurity concepts, data privacy, password hygiene, and threat awareness.'
    },
    image: './assets/images/certificates/Basic Cybersecurity - 2023.jpg',
    width: 2048,
    height: 1448,
    verifyUrl: fbPhoto('1336439560413333')
  },
  {
    id: 'cert_20',
    category: 'events',
    title: 'PSRU Cyber Hackathon 2023 — รางวัลรองชนะเลิศ (Team Cypher)',
    issuer: 'NCSA / PSRU',
    date: 'Sep 2023',
    description: {
      th: 'รางวัลรองชนะเลิศอันดับ 1 ระดับมหาวิทยาลัย จากการแข่งขัน PSRU Cyber Hackathon 2023',
      en: '1st Runner-Up University Level award at PSRU Cyber Hackathon 2023 (Team Cypher).'
    },
    image: './assets/images/certificates/PSRU CYBER HACKATHON 2023 - 02.jpg',
    width: 2048,
    height: 1449,
    verifyUrl: fbPhoto('1330780830979206')
  },
  {
    id: 'cert_21',
    category: 'events',
    title: 'PSRU Cyber Hackathon 2023 (21 hrs)',
    issuer: 'NCSA / PSRU',
    date: 'Sep 2023',
    description: {
      th: 'ผ่านการแข่งขันพัฒนาและป้องกันระบบความมั่นคงปลอดภัยไซเบอร์ 21 ชั่วโมงเต็ม',
      en: '21-hour cybersecurity hackathon participation covering practical attack/defense challenges.'
    },
    image: './assets/images/certificates/PSRU CYBER HACKATHON 2023.jpg',
    width: 2048,
    height: 1449,
    verifyUrl: fbPhoto('1329827757741180')
  },
  {
    id: 'cert_12',
    category: 'events',
    title: 'DownUnderCTF 2023 (684 / 2,076 Teams)',
    issuer: 'DownUnderCTF',
    date: '2023',
    description: {
      th: 'แข่งขัน CTF นานาชาติในโจทย์ Reverse Engineering, Cryptography และ Web Exploitation (ทีม Cycle)',
      en: 'International CTF competition solving Web, Crypto, and Reverse challenges (Team Cycle, rank 684/2,076).'
    },
    image: './assets/images/certificates/DownUnderCTF - 2023.jpg',
    width: 1755,
    height: 1241,
    verifyUrl: fbPhoto('1329827694407853')
  },
  {
    id: 'cert_16',
    category: 'marketing',
    title: 'IC3 Digital Literacy GS6 Level 1',
    issuer: 'Certiport',
    date: 'Apr 2023',
    description: {
      th: 'มาตรฐานสากลด้านทักษะดิจิทัล การจัดการระบบคอมพิวเตอร์ เครือข่าย และเครื่องมือออนไลน์',
      en: 'Global digital literacy certification covering computing fundamentals, networking, and online workflows.'
    },
    image: './assets/images/certificates/IC3 GS6 LEVEL1 - 2023.jpg',
    width: 2048,
    height: 1582,
    verifyUrl: fbPhoto('1247689022621721')
  },
  {
    id: 'cert_14',
    category: 'marketing',
    featured: true,
    title: 'Foundations of Digital Marketing and E-commerce (1/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'พื้นฐานการตลาดดิจิทัล โมเดลธุรกิจออนไลน์ และเส้นทางการตัดสินใจซื้อของลูกค้า (Customer Journey)',
      en: 'Google Digital Marketing 1/7: digital channels, e-commerce funnels, and customer acquisition.'
    },
    image: './assets/images/certificates/Foundations of Digital Marketing and E-commerce - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867623303861')
  },
  {
    id: 'cert_3',
    category: 'marketing',
    title: 'Attract and Engage Customers with Digital Marketing (2/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'การทำ SEO, SEM และกลยุทธ์ดึงดูดลูกค้าเป้าหมายเข้าสู่เว็บไซต์และเพจอย่างมีประสิทธิภาพ',
      en: 'Google Digital Marketing 2/7: SEO, SEM, and strategies for attracting target audiences.'
    },
    image: './assets/images/certificates/Attract and Engage Customers with Digital Marketing - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867619970528')
  },
  {
    id: 'cert_15',
    category: 'marketing',
    title: 'From Likes to Leads: Interact with Customers Online (3/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'การวางแคมเปญคอนเทนต์บนโซเชียลมีเดียเพื่อเปลี่ยนยอดการมองเห็นให้เป็นลูกค้าที่ทักแชทซื้อสินค้า',
      en: 'Google Digital Marketing 3/7: converting social engagement into qualified leads.'
    },
    image: './assets/images/certificates/From Likes to Leads Interact with Customers Online - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867739970516')
  },
  {
    id: 'cert_2',
    category: 'marketing',
    title: 'Assess for Success: Marketing Analytics and Measurement (4/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'การวัดผลแคมเปญด้วยตัวชี้วัด KPI, Analytics และปรับปรุงอัตรา Conversion จากข้อมูลจริง',
      en: 'Google Digital Marketing 4/7: analytics tracking, KPI measurement, and conversion optimization.'
    },
    image: './assets/images/certificates/Assess for Success Marketing Analytics and Measurement - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867843303839')
  },
  {
    id: 'cert_17',
    category: 'marketing',
    title: 'Make the Sale: Build, Launch, and Manage Ecommerce Stores (5/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'การสร้าง วางโครงสร้างร้านค้าออนไลน์ การจัดการสต็อก และปรับปรุงหน้า Checkout ให้ปิดการขายง่ายขึ้น',
      en: 'Google Digital Marketing 5/7: building online storefronts, product presentation, and checkout flow.'
    },
    image: './assets/images/certificates/Make the Sale Build, Launch, and Manage Ecommerce Stores - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867703303853')
  },
  {
    id: 'cert_22',
    category: 'marketing',
    title: 'Satisfaction Guaranteed: Develop Customer Loyalty Online (6/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'การดูแลลูกค้าหลังการขาย สร้างความพึงพอใจ และการทำให้ลูกค้ากลับมาซื้อซ้ำ',
      en: 'Google Digital Marketing 6/7: customer retention, post-sale service, and repeat business.'
    },
    image: './assets/images/certificates/Satisfaction Guaranteed Develop Customer Loyalty Online - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867766637180')
  },
  {
    id: 'cert_26',
    category: 'marketing',
    title: 'Think Outside the Inbox: Email Marketing (7/7)',
    issuer: 'Google (Coursera)',
    date: '2023',
    description: {
      th: 'การออกแบบแคมเปญอีเมลอัตโนมัติ แบ่งกลุ่มผู้รับ และทดสอบ A/B Testing เพื่อเพิ่มยอดเปิดอ่าน',
      en: 'Google Digital Marketing 7/7: email automation workflows, audience segmentation, and A/B testing.'
    },
    image: './assets/images/certificates/Think Outside the Inbox Email Marketing - 2023.jpg',
    width: 2048,
    height: 1583,
    verifyUrl: fbPhoto('1240867926637164')
  }
];
