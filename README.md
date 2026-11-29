# Charoensup Sales & Stock — Mockup Web App (VS Code Project)

โครงการพัฒนาระบบบริหารสินค้าและเอกสารการขาย **บริษัท เจริญทรัพย์มั่งคั่ง จังหวัดภูเก็ต** (ของสิทธิศักดิ์)  
ออกแบบหน้าจอตามสไตล์ BDPay Dashboard แยกไฟล์แต่ละหน้าอย่างชัดเจน สามารถแก้ไขและใช้งานข้ามหน้าได้จริงผ่าน `localStorage`

## โครงสร้างไฟล์ (Project Structure)

```text
charoensup_mockup_vscode/
├── .vscode/
│   ├── extensions.json     # แนะนำส่วนขยาย Live Server และ Gemini Code Assist
│   └── settings.json       # การตั้งค่า Editor และ Live Server
├── css/
│   └── style.css           # โทนสี (CSS Variables) และสไตล์ UI หลักทั้งหมด
├── js/
│   ├── store.js            # ฐานข้อมูลจำลองร่วมกันทุกหน้า (บันทึกใน localStorage)
│   └── layout.js           # แถบเมนูซ้าย (Sidebar), แถบบน (Header) และแจ้งเตือน (Toast)
├── index.html              # หน้าแดชบอร์ด (Dashboard)
├── products.html           # หน้าสินค้าและสต็อกหน่วยแพ็ค (Products & Stock)
├── sales.html              # หน้าบันทึกการขายและคำนวณ VAT 7% (Sales & VAT)
├── documents.html          # หน้าเอกสารการขาย QT/INV/DN/REC และพิมพ์ PDF
├── payments.html           # หน้ารับชำระเงินและแบ่งชำระเป็นงวด (Payments)
├── customers.html          # หน้าข้อมูลลูกค้า (Customers)
├── history.html            # หน้าประวัติย้อนหลัง (History)
└── login.html              # หน้าเข้าสู่ระบบเจ้าของกิจการ (Authentication)
```

## วิธีเปิดและรันใน VS Code

1. แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ `charoensup_mockup_vscode` ใน **Visual Studio Code** (`File > Open Folder...`)
2. ติดตั้งส่วนขยาย **Live Server** (`ritwickdey.LiveServer`) ตามที่ VS Code แนะนำมุมขวาล่าง
3. เปิดไฟล์ `index.html` แล้วคลิกปุ่ม **Go Live** มุมขวาล่าง เพื่อเปิดดูหน้าเว็บและแก้โค้ดพร้อมรีเฟรชอัตโนมัติ (หรือดับเบิลคลิก `index.html` เปิดในเบราว์เซอร์ได้ทันที)

## วิธีเชื่อมต่อ Gemini กับ VS Code

- **สำหรับบัญชี Google Cloud (Standard / Enterprise):**
  1. ติดตั้งส่วนขยาย [Gemini Code Assist](https://marketplace.visualstudio.com/items?itemName=Google.geminicodeassist) (รหัส `Google.geminicodeassist` ซึ่งตั้งค่าแนะนำไว้แล้วใน `.vscode/extensions.json`)
  2. คลิกไอคอน **Gemini Code Assist** ที่แถบด้านซ้ายของ VS Code → กด **Login to Google Cloud** และเลือก Google Cloud Project ที่เปิดใช้งาน Gemini for Google Cloud API
- **สำหรับบัญชี Google บุคคลทั่วไป (Personal / AI Pro / AI Ultra):**
  - ตั้งแต่ 18 มิถุนายน 2026 ส่วนขยาย Gemini Code Assist ใน IDE หยุดให้บริการล็อกอินด้วยบัญชีบุคคลทั่วไป โดย Google แนะนำให้ย้ายไปใช้งาน **Antigravity / Antigravity CLI** แทน (ดูรายละเอียดเพิ่มเติมที่ [Google for Developers](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals))

## เคล็ดลับการแก้ไขสีและ UI

- เปลี่ยนสีหลักทั้งหมดได้ในไฟล์ `css/style.css` ที่ส่วน `:root` (`--primary`, `--pink`, `--purple`, `--cyan`, `--bg-main`)
- แก้ไขข้อมูลสินค้าหรือลูกค้าเริ่มต้นได้ในไฟล์ `js/store.js` (หากแก้ข้อมูลเริ่มต้นแล้วไม่เห็นการเปลี่ยนแปลง ให้กดปุ่ม **คู่มือและขอบเขตระบบ → รีเซ็ตข้อมูลตัวอย่าง**)
