# คู่มือ Off-Page SEO & แผนดึงลูกค้าเข้า `ggsk.dev` (Ready-to-Paste Kit)

> โครงสร้าง On-Page SEO ทั้ง 10 หน้า (`/` + 4 หน้าบริการ + `/guides/` + 4 บทความคู่มือ + `sitemap.xml` + `llms.txt` + JSON-LD) ถูกติดตั้งและตรวจผ่านแล้วบน `https://ggsk.dev/`
> ไฟล์นี้คือ **ขั้นตอนนอกเว็บ (Off-Page & Indexing)** ที่ทำครั้งเดียวแล้วช่วยให้ Google, Bing, AI Search (ChatGPT/Gemini/Perplexity) และลูกค้าจาก Fastwork/Social หาคุณเจอไวที่สุดครับ

---

## ส่วนที่ 1: ยื่น Index ให้ Google & AI Search รู้จักเว็บทันที (ทำวันแรก ~10 นาที)

### 1.1 Google Search Console (จำเป็นที่สุด — ฟรี ไม่มี Tracker)
1. ไปที่ [Google Search Console](https://search.google.com/search-console/) → เลือก **Add Property** → เลือกแบบ **Domain** ใส่ `ggsk.dev`
2. คัดลอกค่า **TXT Record** ที่ Google ให้มา ไปวางใน DNS ของโดเมน `ggsk.dev` (Cloudflare / Registrar) แล้วกด **Verify**
   - *(หากไม่สะดวกแก้ DNS ให้ส่ง `<meta name="google-site-verification" ...>` มาวางใน `index.html` แทนได้)*
3. เข้าเมนู **Sitemaps** → ใส่ `https://ggsk.dev/sitemap.xml` แล้วกด **Submit**
4. เข้าช่อง **URL Inspection** ด้านบน แล้วกด **Request Indexing** ทีละหน้า (อย่างน้อย 5 หน้าหลักนี้ก่อน):
   - `https://ggsk.dev/`
   - `https://ggsk.dev/services/web/`
   - `https://ggsk.dev/services/ai/`
   - `https://ggsk.dev/services/video/`
   - `https://ggsk.dev/services/roblox/`
   - `https://ggsk.dev/guides/website-pricing-guide/`
   - `https://ggsk.dev/guides/line-ai-chatbot-guide/`
   - `https://ggsk.dev/guides/short-video-editing-guide/`
   - `https://ggsk.dev/guides/roblox-scripting-hiring-guide/`

### 1.2 Bing Webmaster Tools (สำคัญสำหรับ ChatGPT Search / Copilot — ใช้เวลา 1 นาที)
1. ไปที่ [Bing Webmaster Tools](https://www.bing.com/webmasters/)
2. กด **Import from Google Search Console** (ดึงโดเมน + Sitemap `https://ggsk.dev/sitemap.xml` เข้ามาอัตโนมัติใน 1 คลิก)
3. ผลที่ได้: ทั้ง **Bing**, **DuckDuckGo**, และ **ChatGPT Search** จะดึงข้อมูลบริการ + ราคาจาก `ggsk.dev` และ `https://ggsk.dev/llms.txt` ไปแนะนำลูกค้าได้เร็วขึ้นมาก

---

## ส่วนที่ 2: ข้อความ SEO พร้อมก๊อปวางสำหรับ Fastwork (`@ggsk`)

> **หลักการ:** บน Fastwork ลูกค้าค้นด้วยคำสั้นๆ ตรงประเด็น ควรใส่คีย์เวิร์ดหลักไว้ **5 คำแรกของชื่อบริการ** และแนบลิงก์ผลงานที่ตรงหมวด (ไม่ชวนลูกค้าออกนอกระบบ Fastwork เพื่อไม่ผิดกฎแพลตฟอร์ม แต่ใช้ `ggsk.dev` เป็นหน้าพอร์ตโฟลิโอแสดงผลงานจริง)

### บริการที่ 1 — รับทำเว็บไซต์ / Landing Page / Web App
- **ชื่อบริการแนะนำ:** `รับทำเว็บไซต์ Landing Page & เว็บธุรกิจ โหลดไว รองรับมือถือ ตั้งค่า SEO ครบ`
- **แท็กค้นหา:** `รับทำเว็บไซต์`, `Landing Page`, `Web App`, `Responsive`, `SEO`, `เว็บ 2 ภาษา`
- **ลิงก์ Portfolio:** `https://ggsk.dev/services/web/`

### บริการที่ 2 — รับทำระบบ AI Automation & LINE Chatbot
- **ชื่อบริการแนะนำ:** `รับทำ LINE Chatbot AI ตอบลูกค้าจาก PDF/Sheets & ระบบออกรายงานอัตโนมัติ`
- **แท็กค้นหา:** `AI Automation`, `LINE Chatbot`, `ChatGPT`, `Python`, `ลดงานเอกสาร`, `Webhook`
- **ลิงก์ Portfolio:** `https://ggsk.dev/services/ai/`

### บริการที่ 3 — รับตัดต่อคลิปสั้น Reels / TikTok / Shorts & ปก 3D GFX
- **ชื่อบริการแนะนำ:** `รับตัดต่อคลิปสั้น TikTok Reels Shorts ใส่ซับอ่านง่าย + ออกแบบปก YouTube 3D GFX`
- **แท็กค้นหา:** `ตัดต่อคลิปสั้น`, `TikTok`, `Reels`, `Shorts`, `ปก YouTube`, `3D GFX`, `Blender`
- **ลิงก์ Portfolio:** `https://ggsk.dev/services/video/`

### บริการที่ 4 — รับเขียนสคริปต์ Roblox Studio (Luau) & UI
- **ชื่อบริการแนะนำ:** `รับเขียนสคริปต์ Roblox Studio (Luau) ระบบ Shop DataStore Combat & UI มือถือ`
- **แท็กค้นหา:** `Roblox`, `Roblox Studio`, `Luau`, `DataStore`, `สคริปต์ Roblox`, `UI Roblox`
- **ลิงก์ Portfolio:** `https://ggsk.dev/services/roblox/`

---

## ส่วนที่ 3: GitHub Profile README (`github.com/Harddisk4444/Harddisk4444`)

สร้าง Repository ชื่อ `Harddisk4444` (Public) แล้ววางข้อความด้านล่างใน `README.md` เพื่อสร้าง **High-Authority Backlink** ไปทุกหน้าบริการ (Google Index โปรไฟล์ GitHub เร็วมาก):

```markdown
# Hi, I'm Nattachai Atchariyakul (Harddisk) — [ggsk.dev](https://ggsk.dev/)

B.Eng. Computer Engineering · **ISC2 CC** Certified · 33 Verified Certificates

I build fast websites, practical AI automation workflows, short-form video/3D visuals, and server-authoritative Roblox Studio (Luau) systems — direct to builder, zero middlemen.

### Services & Starting Rates
- **[Websites, Landing Pages & Web Apps](https://ggsk.dev/services/web/)** — Lighthouse 100, mobile-first, SEO & HTTPS ready (from ฿2,500)
- **[AI Automation & LINE Chatbots](https://ggsk.dev/services/ai/)** — Document-backed LINE bots, Python scripts & automated DOCX/PDF pipelines (from ฿1,900)
- **[Short-Form Video & 3D GFX](https://ggsk.dev/services/video/)** — Reels/TikTok/Shorts editing & Blender 3D thumbnails (from ฿450)
- **[Roblox Studio Luau Engineering](https://ggsk.dev/services/roblox/)** — Server-authoritative combat, DataStore, Shop/Quest & mobile UI (from ฿600)

### Featured Shipped Work
- **Soul Hunt** (Roblox Action RPG + Official Guide Site): [soulhunt.ggsk.dev](https://soulhunt.ggsk.dev/)
- **Hiring & Pricing Guides (Thai)**: [ggsk.dev/guides](https://ggsk.dev/guides/)

### Hire / Contact
- **Website:** [https://ggsk.dev/](https://ggsk.dev/)
- **Fastwork:** [fastwork.com/user/ggsk](https://fastwork.com/user/ggsk)
- **LINE:** [hddlegend](https://line.me/ti/p/~hddlegend)
```

---

## ส่วนที่ 4: Bio & Pinned Post พร้อมก๊อปวาง (TikTok / YouTube / Facebook)

### TikTok (`@hddggsk`) Bio (สั้นกระชับ ไม่เกิน 80 ตัวอักษร)
```text
รับทำเว็บ · AI · ตัดต่อคลิป · ระบบ Roblox
ผลงานจริง+เรตราคา 👇
```
*(ใส่ Website Link: `https://ggsk.dev/`)*

### YouTube (`@hddGGSK`) Channel About + ท้าย Description ทุกคลิป
```text
ติดต่องานรับทำเว็บไซต์, ระบบ AI Automation / LINE Bot, ตัดต่อคลิปสั้น/ปก 3D GFX และเขียนสคริปต์ Roblox Studio (Luau):
🌐 รวมผลงานจริง & ราคาเริ่มต้น: https://ggsk.dev/
💬 ทัก LINE คุยตรง: https://line.me/ti/p/~hddlegend (ID: hddlegend)
🛡️ จ้างผ่าน Fastwork: https://fastwork.com/user/ggsk
```

### Facebook (`hddGGSK`) โพสต์ปักหมุดหน้าโปรไฟล์ / เพจ
```text
รับทำเว็บไซต์ · ระบบ AI Automation · ตัดต่อคลิปสั้น/3D GFX · เขียนสคริปต์ Roblox (คุยตรงกับคนทำ ไม่มีคนกลาง)

✅ รับทำเว็บไซต์ Landing Page / เว็บธุรกิจ โหลดไวติดมือถือ (เริ่ม ฿2,500)
👉 https://ggsk.dev/services/web/

✅ รับทำ LINE Chatbot AI ตอบจาก PDF/Sheets & ระบบออกรายงานอัตโนมัติ (เริ่ม ฿1,900)
👉 https://ggsk.dev/services/ai/

✅ รับตัดต่อ Reels / TikTok / Shorts + ปก YouTube 3D GFX (เริ่ม ฿450)
👉 https://ggsk.dev/services/video/

✅ รับเขียนสคริปต์ Roblox Studio (Luau) DataStore / Combat / UI มือถือ (เริ่ม ฿600)
👉 https://ggsk.dev/services/roblox/

ยังไม่ต้องมีบรีฟเป๊ะก็ได้ครับ แค่เล่าเป้าหมายคร่าวๆ เดี๋ยวช่วยวางแผนและตีราคาให้ฟรี
💬 LINE: hddlegend | 🛡️ Fastwork: fastwork.com/user/ggsk
```

---

## ส่วนที่ 5: แผนทำคอนเทนต์สั้น 4 สัปดาห์แรก (ตัวเร่งลูกค้าที่ไวที่สุด!)

| สัปดาห์ | คอนเทนต์สั้น 30–45 วิ (ลง TikTok + Reels + Shorts + กลุ่มเฉพาะทาง) | ลิงก์ปลายทาง |
| :---: | :--- | :--- |
| **1** | อัดจอโชว์เว็บ `ggsk.dev` ทำ Lighthouse 100/100 + แชร์เช็กลิสต์ *"จ้างทำเว็บราคาเท่าไหร่ไม่ให้โดนฟัน"* | `ggsk.dev/guides/website-pricing-guide/` |
| **2** | อัดจอโชว์ระบบ AI Autopilot / บอทอ่าน PDF แล้วออกรายงานใน 1 นาที vs ทำมือ 2 ชม. | `ggsk.dev/services/ai/` |
| **3** | โชว์เบื้องหลังระบบ Soul Hunt / ใครเป็นผี? + เผย 3 จุดกันโปร (Server-Authoritative) ใน Roblox Studio | `ggsk.dev/services/roblox/` |
| **4** | โชว์ Before/After ตัดต่อคลิปสั้น 3 วิแรก + โปสเตอร์ 3D / 2.5D Parallax 60fps | `ggsk.dev/services/video/` |
