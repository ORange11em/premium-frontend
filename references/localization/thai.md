# Thai interfaces

Set the correct language on the document or subtree. Use a Thai face with clear tone marks at the target sizes. Test mixed Thai, Latin and numerals on the same baseline. Choose line height with room for stacked marks above and below the line. Avoid negative tracking, uppercase transforms and hand-inserted spaces between Thai words.

- Give labels and buttons intrinsic height. Prefer Thai word wrapping with emergency wrapping for unbroken IDs. Keep a way to read the complete value.
- Preserve the native input method. Ignore Enter shortcuts while composition is active. Use grapheme segmentation for user-perceived character limits. Preserve original spelling in saved names.
- Choose Buddhist or Gregorian years explicitly for the product. The same date may read “9 ก.พ. 2569” or “9 ก.พ. 2026”. Label the calendar when confusion would affect a booking. Use the intended time zone. Never shift years twice.
- Use “บันทึกการเปลี่ยนแปลง” and “ลองอีกครั้ง” for clear actions. On failure say what remains safe when true, such as “ยังบันทึกไม่ได้ ข้อมูลที่กรอกยังอยู่”.

Test “ผู้ใช้ที่ได้รับสิทธิ์”, “น้ำดื่ม”, “ตั้งค่าพื้นที่จัดเก็บข้อมูล”, “฿1,250.00” and “ไฟล์รายงาน Q4.pdf” at narrow width and 200% text. Check clipping, caret movement and fallback font loading.
