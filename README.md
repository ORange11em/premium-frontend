# Premium Frontend

**Skill สำหรับ AI Agent ที่ช่วยออกแบบ พัฒนา และตรวจ UI บนเว็บ มือถือ และเดสก์ท็อป** รองรับโจทย์ภาษาไทยและอังกฤษ เริ่มด้วยไฟล์หลักขนาดเล็ก เลือกอ่านเฉพาะเรื่องที่กำลังแก้ และใช้สคริปต์ทำงานที่ตรวจซ้ำได้

[คำสั่งหลัก](SKILL.md) · [สารบัญสำหรับ Agent](references/router.md) · [Motion Lab](examples/motion-lab/README.md) · [วิธีวัดผลกับโมเดลจริง](evaluations/README.md)

## เริ่มใช้ใน Codex

1. แตก ZIP แล้ววาง **ทั้งโฟลเดอร์** ใน `.agents/skills/premium-frontend/` ที่รากโปรเจกต์ หากต้องการใช้ข้ามโปรเจกต์บนเครื่องส่วนตัวที่รองรับ ให้วางใน `~/.agents/skills/premium-frontend/` แทน ตรวจว่า `SKILL.md` อยู่ใต้ `premium-frontend/` โดยตรง หากมีเวอร์ชันเดิมอยู่แล้ว ให้เปรียบเทียบก่อนทับ
2. เปิดเซสชันใหม่ถ้ารายการ Skill ยังไม่อัปเดต เรียก `$premium-frontend` พร้อมบอกผู้ใช้หลัก งานที่ต้องทำ เทคโนโลยี และข้อจำกัดที่รู้
3. หากใช้ Agent อื่นที่รองรับ [Agent Skills](https://agentskills.io/specification) ให้วางทั้งโฟลเดอร์ในตำแหน่ง Skill ของเครื่องมือนั้น ถ้าไม่มีระบบค้นหา Skill ให้ชี้ Agent ไปที่ไฟล์หลัก และอนุญาตให้อ่านไฟล์อ้างอิงเฉพาะงาน

ไฟล์หลักทำงานได้ในโหมดอ่านคำแนะนำล้วน ชุดคำนวณทางเลือกใช้ Python 3.10 ขึ้นไปและ standard library ส่วนการทดสอบเบราว์เซอร์ต้องมี Node.js 18 ขึ้นไป, Playwright 1.48 ขึ้นไป และ Chromium

## ตัวอย่างคำสั่งสำหรับคัดลอก

**งานใหม่**

> ใช้ $premium-frontend สร้างหน้าจองคิวคลินิกภาษาไทยบนมือถือสำหรับผู้สูงอายุ ผู้ใช้ต้องเห็นแพทย์ วันที่ เวลา และสถานที่ก่อนยืนยัน ทดสอบกรณีเน็ตหลุดและกดซ้ำ รักษาข้อมูลที่กรอกไว้ และบอกส่วนที่ยังไม่ได้ตรวจบนเครื่องจริง

**ปรับงานเดิม**

> ใช้ $premium-frontend ปรับตารางคำสั่งซื้อให้เทียบยอดได้เร็วและอ่านชื่อสินค้ายาวได้ที่ 360px รักษาสี ฟอนต์ และ API เดิม ตรวจด้วยคีย์บอร์ดและที่ 1440px ด้วย

**ตรวจอย่างเดียว**

> ใช้ $premium-frontend ตรวจหน้าชำระเงิน จุดที่คนอาจกดซ้ำ และการกลับมาแก้ข้อมูล จัดลำดับตามผลกระทบพร้อมวิธีทำซ้ำ ยังไม่แก้ไฟล์

## วิธีเลือกแนวทาง

งานแก้เฉพาะจุดใช้รูปแบบเดิม งานใหม่เลือกจากเป้าหมายก่อนเลือกสไตล์ เช่น ทั้งสามกรณีต่อไปนี้เกี่ยวกับการจอง แต่ควรจัดองค์ประกอบต่างกัน

| โจทย์ | สิ่งที่ต้องเห็นก่อน | รายละเอียดที่สร้างเอกลักษณ์ |
| --- | --- | --- |
| โรงแรม | ห้องพัก ช่วงวัน และราคารวม | ภาพวัสดุในห้องสัมพันธ์กับตัวเลือกห้อง |
| คลินิก | แพทย์ คิวว่าง สถานที่ | สรุปนัดที่ย้อนแก้ได้และไม่จองซ้ำ |
| เส้นทางเดินทาง | เวลาออกและจุดต่อรถ | เส้นทางที่แสดงเวลารอระหว่างจุด |

ตัวเลือกมี 25 ประเภทผลิตภัณฑ์ 13 เป้าหมาย 12 แนวภาพ และ 6 แพลตฟอร์มหรือรูปแบบข้ามแพลตฟอร์ม โมเดลเลือกอินพุตตามโจทย์ สคริปต์จัดลำดับตามกฎและส่งตัวเลือกสูงสุดสามแบบกลับมา คะแนนใช้เปรียบเทียบความตรงกับกฎ ความเหมาะสมกับผู้ใช้จริงยังต้องตรวจจากเนื้อหาและภาพที่สร้าง

## เครื่องมือที่เปิดใช้เมื่อจำเป็น

ตัวอย่างด้านล่างรันจากราก Skill ถ้าเรียกจากโปรเจกต์ ให้ระบุพาธไปยังสคริปต์ และใช้โฟลเดอร์ทำงานของโปรเจกต์สำหรับผลลัพธ์

```sh
# ดูแบบสรุปโดยไม่เขียนไฟล์
python3 scripts/design.py plan hotel --platform ios --goal reserve --locale th --explain
python3 scripts/guide.py components/forms --chars 1400
python3 scripts/motion.py "สปริง" --limit 1
python3 scripts/tokens.py contrast '#FFFFFF' '#14634F'

# สร้างไฟล์เอกลักษณ์ใหม่ จากนั้นดูระบบสีในรูปแบบ CSS หรือ JSON
python3 scripts/design.py plan clinic --platform android --audience older --locale th --save design.local.json
python3 scripts/tokens.py design.local.json --format css
python3 scripts/tokens.py design.local.json --format json
```

- **รักษาเอกลักษณ์** — ใช้ไฟล์สรุปเดิมกับทุกหน้าของโปรเจกต์นั้น `--save` ปฏิเสธการทับไฟล์เดิม ใช้ `--style` หรือ `--accent` เมื่อมีข้อกำหนดแบรนด์
- **ลดงานซ้ำ** — ประวัติข้ามโปรเจกต์ปิดไว้ตามค่าเริ่มต้น เมื่อได้รับอนุญาต คำสั่ง `remember` เก็บลักษณะดีไซน์เจ็ดค่าในเครื่อง และ `--history` อ่านเพื่อประกอบการเลือก ดู [วิธีใช้พร้อมตัวอย่าง](references/decisions.md) ผลิตภัณฑ์ในแบรนด์เดียวกันควรคงความสม่ำเสมอ
- **สี** — สร้างเฉดจาก OKLCH แปลงให้อยู่ใน sRGB ตรวจคู่สีตามบทบาท รองรับโทนสว่าง มืด และลดการเคลื่อนไหว สีสำหรับปุ่มอาจต่างจากสีตั้งต้นเพื่อให้อ่านได้ ทดสอบภาพพื้นหลังและความโปร่งใสด้วยตาอีกครั้ง
- **Context** — อ่าน `SKILL.md` ก่อนเสมอ เลือกเปิดคู่มือหรือผลค้นหาทีละเรื่อง ไฟล์หลักรุ่นนี้อยู่ราว 910 โทเคนเมื่อวัดด้วย `o200k_base` ยอดใช้งานจริงขึ้นกับโมเดล โค้ดโปรเจกต์ และผลจากเครื่องมือ

## ทดลอง Motion Lab

![ภาพตัวอย่างสวิตช์กลางวันและกลางคืน ปุ่มหัวใจ ปุ่มแม่เหล็ก และเอฟเฟกต์อื่นใน Motion Lab](examples/motion-lab/preview.png)

เปิด `examples/motion-lab/index.html` ในเบราว์เซอร์ หรือใช้เซิร์ฟเวอร์ในเครื่องจากราก Skill

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory examples/motion-lab
```

เปิด `http://127.0.0.1:4173/` แล้วลองค้นหา `Optimistic UI` เลือกผลลัพธ์ล้มเหลวและดูการคืนค่า ตัวอย่างที่ปรับค่าได้มี 48 แบบ ส่วน [แคตตาล็อกคำศัพท์](references/interactions.json) มี 102 รายการ รวมตัวอย่างชุดนี้ แนวคิดด้านฟิสิกส์ เสียง และการสั่น ตัวอย่างจะจำลองการทำงานกับเซิร์ฟเวอร์

## ตรวจสอบก่อนส่งงาน

ใช้ [คู่มือตรวจคุณภาพ](references/quality.md) ทดสอบเส้นทางหลักและกรณีผิดพลาด ตรวจภาพที่แสดงจริงและการเข้าถึง หากมีเว็บทดสอบในเครื่องและเครื่องมือพร้อม สามารถใช้คำสั่งนี้กับข้อมูลสมมติที่ได้รับอนุญาต

```sh
node scripts/audit.mjs http://127.0.0.1:4173/ --out .qa --widths 320,390,768,1280,1440,1920
```

สคริปต์สร้างภาพหน้าจอและรายงานในโฟลเดอร์ย่อยใหม่ ปกป้องไฟล์เหล่านี้เหมือนข้อมูลต้นทาง การตรวจอัตโนมัติครอบคลุมเพียงบางกรณี ต้องทดสอบโฟกัส คีย์บอร์ด ความหมายของข้อความ และอุปกรณ์จริงตามขอบเขตงานอีกครั้ง

### ตรวจชุด Skill เอง

```sh
python3 -B -m unittest discover -s tests -v
python3 -B -m unittest discover -s evaluations -v
node --test tests/audit.test.mjs tests/lab.test.mjs
python3 evaluations/score.py --list
```

มี 16 โจทย์สำหรับวัดผลแบบปกปิดชื่อ เปรียบเทียบโมเดลเดียวกันตอนเปิดและปิด Skill โดยดูทั้งงานที่ทำสำเร็จ คุณภาพภาพ จำนวนโทเคน และรอบแก้ไข ดู [แนวทางการประเมิน](evaluations/README.md) ก่อนสรุปผล โมเดลที่มีความสามารถต่างกันอาจให้ผลต่างกัน

## English quick start

Place this directory at `.agents/skills/premium-frontend/` in your project or use your host's Agent Skills directory. Invoke `$premium-frontend` with the user, task, platform and constraints. Start at [SKILL.md](SKILL.md). The optional Python tools are local, deterministic and dependency-free. Open the [reference router](references/router.md) for individual sections. Test the skill on your target model using the [paired evaluation kit](evaluations/README.md).

## Assets and attribution

Keep [Lucide and Feather acknowledgments](examples/motion-lab/icons-license.txt), the [DM Sans license](examples/motion-lab/fonts/dmsans-license.txt) and the [Noto Sans Thai license](examples/motion-lab/fonts/notosansthai-license.txt) with the bundled examples. The skill does not install packages or contact a model service automatically.
