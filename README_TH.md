# Cream s♡︎da Website

เว็บไซต์โครงสร้างสำหรับร้าน Cream s♡︎da ตาม Reference เมนู 2027 ที่แนบมา

## โครงสร้าง

- `index.html` — โครงสร้างเว็บไซต์ทั้งหมด
- `css/style.css` — สี Layout Responsive และ Animation
- `js/main.js` — ดาว Animation, Mobile Menu และ Booking Modal
- `assets/menu-2027-reference.webp` — ภาพ Reference ที่แนบมา
- `assets/logo.png` — **ให้นำโลโก้จริงของร้านมาใส่ตรงนี้** (ไม่ได้สร้างโลโก้ใหม่)

## การใส่โลโก้

นำไฟล์โลโก้จริงของร้านมาไว้ที่:

`assets/logo.png`

ถ้าต้องการใช้ชื่อไฟล์อื่น ให้แก้ `src` ของ `<img>` ใน `index.html`

## การใส่ Google Forms

เปิด `js/main.js` แล้วแก้:

`const GOOGLE_FORM_URL = "";`

เป็น URL ของ Google Forms จริง

ระบบจะไม่เปิด Google Forms จนกว่าลูกค้าจะกด "ยอมรับข้อตกลง"

## การแก้ข้อตกลง

แก้รายการใน:

`const BOOKING_TERMS = [...]`

ใน `js/main.js`

## การเพิ่มผลงาน

ใน `index.html` ให้คัดลอก `<article class="work-card">...</article>` ในหมวดที่ต้องการเพิ่ม

จากนั้นเปลี่ยน:

- ชื่อผลงาน
- รูปใน `.work-placeholder`
- ราคา

## การเพิ่มราคา

แก้ข้อความ `—` ใน Price Section ของ `index.html` โดยใส่ราคาจริงจากเมนูของร้านภายหลัง

## หมายเหตุ

โปรเจกต์นี้ไม่มี Library ภายนอกและไม่ต้องติดตั้ง package เพิ่ม เปิด `index.html` ใน Browser ได้เลย
