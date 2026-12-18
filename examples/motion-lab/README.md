# Motion Lab · คลังตัวอย่างการตอบสนองของ UI

เปิด [index.html](index.html) จากโฟลเดอร์นี้ในเบราว์เซอร์รุ่นใหม่ได้ทันที เก็บไฟล์ทั้งหมดไว้ด้วยกัน ภาพ ไอคอน และฟอนต์รวมอยู่ในชุดแล้ว หากเครื่องไม่อนุญาตให้เปิดไฟล์เว็บโดยตรง ให้เปิดผ่านเซิร์ฟเวอร์พัฒนาเว็บในเครื่องที่คุณใช้อยู่

- ค้นหาคำไทยหรืออังกฤษ กดชื่อการ์ดหรือปุ่มปรับค่าเพื่อดูวิธีเล่น และลองเปลี่ยนค่าทีละตัวจากจุดเริ่มต้น
- เลือก 0.5× เพื่อสังเกตจังหวะ หรือ 1× เพื่อประเมินการใช้งานจริง กด “คืนค่าเริ่มต้น” เพื่อเปรียบเทียบ
- ลองค้นหา `Optimistic UI` แล้วเลือก “ล้มเหลว” สังเกตยอดถูกใจขณะรอและเมื่อย้อนไปค่าเดิม
- กด / เพื่อค้นหา กด Esc เพื่อปิดหน้าต่าง รายการที่บันทึกและค่าที่ตั้งไว้อยู่ในเบราว์เซอร์หากเปิดให้เก็บข้อมูล

## Implementation notes

All 48 demonstrations run entirely in the browser. Saving, copying, sending and loading are simulated. Haptic feedback may use the device vibration API after an explicit user gesture. An on-screen animation is provided when vibration is unavailable. Automatic effects respect the system reduced-motion preference by default.

For one effect, search its English title in `catalog.js`, then look up its short ID in the switch statements in `demo.js` and the associated selectors in `effects.css`. The catalog also contains Thai explanations, tuning ranges and easing choices. The selector and dialog live in `app.js`. Use the effect as a behavior reference and adapt styling, accessible names and values to the destination product.

Run `node --test tests/lab.test.mjs` from the skill root with Node.js 18+, Playwright and Chromium installed. Set `CHROMIUM_PATH` to an existing Chromium executable if needed. Tests render local assets through intercepted requests in an offline browser context. They open each demo, modify a control, play and reset, then exercise touch input and rollback at 320 px. Physical device vibration and the visual quality of individual animation frames need separate review.

## Asset notices

Keep these notices with the corresponding assets when redistributing.

- [Lucide icons](icons-license.txt), ISC license including Feather attribution
- [DM Sans](fonts/dmsans-license.txt), SIL Open Font License 1.1
- [Noto Sans Thai](fonts/notosansthai-license.txt), SIL Open Font License 1.1
