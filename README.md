# 🚗 Cars Center HUB

แพลตฟอร์มซื้อ-ขายและจัดการรถยนต์มือสองแบบครบวงจร (Used Car Dealership & Broker Platform) ที่ออกแบบมาเพื่อนายหน้าขายรถยนต์และเต็นท์รถโดยเฉพาะ มาพร้อมกับระบบหน้าร้านสำหรับลูกค้า (Storefront) และระบบจัดการหลังบ้าน (Admin Dashboard) ที่ทรงพลัง

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript)

## ✨ ฟีเจอร์เด่น (Key Features)

### สำหรับลูกค้า (Public Storefront)
- **ระบบค้นหาและกรองรถยนต์:** ค้นหารถที่ต้องการได้อย่างรวดเร็ว พร้อมแสดงสถานะ (พร้อมขาย, จองแล้ว, ขายแล้ว)
- **หน้ารายละเอียดรถที่สวยงาม:** แสดงข้อมูลสเปครถอย่างครบถ้วน (ยี่ห้อ, รุ่น, ปี, ไมล์, ฯลฯ) พร้อมระบบแกลลอรี่รูปภาพที่ลื่นไหล
- **เครื่องคำนวณค่างวด (Finance Calculator):** ช่วยลูกค้าคำนวณยอดจัดไฟแนนซ์ ดอกเบี้ย และค่างวดรายเดือนได้แบบเรียลไทม์ (เลือกกรอกเงินดาวน์เป็น % หรือจำนวนเงินก็ได้)
- **ระบบ SEO ขั้นสูง:** โครงสร้างเว็บรองรับ SEO เต็มรูปแบบ ช่วยให้ติดหน้าแรก Google ได้ง่ายขึ้น

### สำหรับผู้ดูแลระบบ / นายหน้า (Admin Dashboard)
- **ระบบจัดการสต็อกรถ:** เพิ่ม, แก้ไข, และอัปเดตข้อมูลรถยนต์ได้อย่างละเอียด (อัปโหลดรูปภาพทีละหลายรูปได้ทันที)
- **ระบบบันทึกแหล่งที่มา (Tent Tracking):** สามารถจดบันทึกได้ว่ารถแต่ละคันรับมาจาก "เต็นท์" ไหน (ข้อมูลนี้จะถูกเก็บเป็นความลับ เห็นเฉพาะแอดมินเท่านั้น ป้องกันลูกค้าข้ามไปติดต่อเต็นท์โดยตรง)
- **ระบบจัดการสถานะ:** เปลี่ยนสถานะรถ (ร่าง, พร้อมขาย, จองแล้ว, ขายแล้ว) ได้อย่างง่ายดาย
- **ระบบ Authentication ปลอดภัย:** ล็อกอินเข้าสู่ระบบหลังบ้านด้วยเทคโนโลยี JWT/Session ผ่าน Supabase

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
- **Frontend:** Next.js (App Router), React, Tailwind CSS, TypeScript
- **Backend & Database:** Supabase (PostgreSQL)
- **Storage:** Supabase Storage (สำหรับการจัดการรูปภาพรถยนต์)
- **Authentication:** Supabase Auth

## 🚀 วิธีการติดตั้งและรันโปรเจกต์ (Getting Started)

1. **โคลนโปรเจกต์ (Clone the repository)**
   ```bash
   git clone https://github.com/kittiphat78/used-car-platform.git
   cd used-car-platform
   ```

2. **ติดตั้ง Dependencies**
   ```bash
   npm install
   ```

3. **ตั้งค่า Environment Variables**
   สร้างไฟล์ `.env.local` ในโฟลเดอร์ root และใส่ค่าของ Supabase ลงไป:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. **รันเซิร์ฟเวอร์ (Run Development Server)**
   ```bash
   npm run dev
   ```
   จากนั้นเปิดบราวเซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

## 🗄️ โครงสร้างฐานข้อมูลเบื้องต้น (Database Setup)
โปรเจกต์นี้จำเป็นต้องมีตาราง `cars` และ Bucket สำหรับเก็บรูปภาพ
- รันโค้ด SQL จากในโฟลเดอร์ `supabase/migrations/` ใน SQL Editor ของ Supabase เพื่อสร้างและอัปเดตฐานข้อมูลให้พร้อมใช้งาน
- อย่าลืมสร้าง Storage Bucket ชื่อ `car-images` และตั้งค่าให้เป็น Public

---

**© Cars Center HUB** - สงวนลิขสิทธิ์ทุกประการ
