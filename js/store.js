// =========================================================
// Shared Store (localStorage) — เชื่อมข้อมูลร่วมกันทุกหน้า
// =========================================================
const STORAGE_KEY = 'charoensup_store_v1';

const DEFAULT_DATA = {
  products: [
    { id: 'P001', sku: 'PEN-001', name: 'ปากกาลูกลื่น 0.5 มม. สีน้ำเงิน (แพ็ค 12 ด้าม)', category: 'ปากกาและเครื่องเขียน', price: 115, stock: 84, reorder: 20 },
    { id: 'P002', sku: 'PAP-001', name: 'กระดาษถ่ายเอกสาร A4 80 แกรม (แพ็ค 5 รีม)', category: 'กระดาษและสมุด', price: 620, stock: 42, reorder: 15 },
    { id: 'P003', sku: 'NBK-002', name: 'สมุดปกอ่อนเส้นบรรทัด 80 แผ่น (แพ็ค 12 เล่ม)', category: 'กระดาษและสมุด', price: 195, stock: 12, reorder: 15 },
    { id: 'P004', sku: 'FLD-001', name: 'แฟ้มสันกว้าง A4 สัน 3 นิ้ว (แพ็ค 6 เล่ม)', category: 'แฟ้มและอุปกรณ์จัดเก็บ', price: 390, stock: 31, reorder: 10 },
    { id: 'P005', sku: 'PEN-004', name: 'ปากกาเน้นข้อความ 6 สีพาสเทล (แพ็ค 10 ชุด)', category: 'ปากกาและเครื่องเขียน', price: 480, stock: 9, reorder: 12 },
    { id: 'P006', sku: 'OFF-003', name: 'ลวดเย็บกระดาษ เบอร์ 10 (แพ็ค 24 กล่อง)', category: 'อุปกรณ์สำนักงานอื่นๆ', price: 210, stock: 55, reorder: 15 }
  ],
  customers: [
    { id: 'C001', name: 'โรงเรียนอนุบาลภูเก็ตวิทยา', address: '88 ถ.เยาวราช ต.ตลาดใหญ่ อ.เมือง จ.ภูเก็ต 83000', taxId: '0835542001122', phone: '076-212-450' },
    { id: 'C002', name: 'หจก. อันดามัน ออฟฟิศ ซัพพลาย', address: '142/5 ถ.เทพกระษัตรี ต.รัษฎา อ.เมือง จ.ภูเก็ต 83000', taxId: '0833558004590', phone: '076-248-901' },
    { id: 'C003', name: 'ร้านเครื่องเขียนป่าตอง สเตชั่นเนอรี่', address: '59 ถ.ผังเมืองสาย ก ต.ป่าตอง อ.กะทู้ จ.ภูเก็ต 83150', taxId: '0835561007823', phone: '076-341-220' },
    { id: 'C004', name: 'บริษัท กะตะ รีสอร์ท กรุ๊ป จำกัด', address: '210 ถ.กะตะ ต.กะรน อ.เมือง จ.ภูเก็ต 83100', taxId: '0835559003318', phone: '076-330-555' }
  ],
  orders: [
    {
      id: 'SO-2026-001', customerId: 'C001', date: '2026-11-18', vatType: 'exclusive',
      items: [
        { productId: 'P002', name: 'กระดาษถ่ายเอกสาร A4 80 แกรม (แพ็ค 5 รีม)', qty: 15, price: 620 },
        { productId: 'P001', name: 'ปากกาลูกลื่น 0.5 มม. สีน้ำเงิน (แพ็ค 12 ด้าม)', qty: 20, price: 115 }
      ],
      subtotal: 11600, vat: 812, grandTotal: 12412, paidAmount: 12412, status: 'ชำระครบ'
    },
    {
      id: 'SO-2026-002', customerId: 'C002', date: '2026-11-20', vatType: 'inclusive',
      items: [
        { productId: 'P004', name: 'แฟ้มสันกว้าง A4 สัน 3 นิ้ว (แพ็ค 6 เล่ม)', qty: 18, price: 390 },
        { productId: 'P006', name: 'ลวดเย็บกระดาษ เบอร์ 10 (แพ็ค 24 กล่อง)', qty: 12, price: 210 }
      ],
      subtotal: 8915.89, vat: 624.11, grandTotal: 9540, paidAmount: 5000, status: 'ชำระบางส่วน'
    },
    {
      id: 'SO-2026-003', customerId: 'C003', date: '2026-11-21', vatType: 'none',
      items: [
        { productId: 'P003', name: 'สมุดปกอ่อนเส้นบรรทัด 80 แผ่น (แพ็ค 12 เล่ม)', qty: 25, price: 195 },
        { productId: 'P005', name: 'ปากกาเน้นข้อความ 6 สีพาสเทล (แพ็ค 10 ชุด)', qty: 8, price: 480 }
      ],
      subtotal: 8715, vat: 0, grandTotal: 8715, paidAmount: 0, status: 'ค้างชำระ'
    },
    {
      id: 'SO-2026-004', customerId: 'C004', date: '2026-11-22', vatType: 'exclusive',
      items: [
        { productId: 'P002', name: 'กระดาษถ่ายเอกสาร A4 80 แกรม (แพ็ค 5 รีม)', qty: 10, price: 620 }
      ],
      subtotal: 6200, vat: 434, grandTotal: 6634, paidAmount: 6634, status: 'ชำระครบ'
    }
  ],
  documents: [
    { id: 'DOC-001', number: 'REC-2026-001', type: 'REC', orderId: 'SO-2026-001', date: '2026-11-18' },
    { id: 'DOC-002', number: 'INV-2026-002', type: 'INV', orderId: 'SO-2026-002', date: '2026-11-20' },
    { id: 'DOC-003', number: 'DN-2026-002', type: 'DN', orderId: 'SO-2026-002', date: '2026-11-20' },
    { id: 'DOC-004', number: 'QT-2026-003', type: 'QT', orderId: 'SO-2026-003', date: '2026-11-21' },
    { id: 'DOC-005', number: 'REC-2026-004', type: 'REC', orderId: 'SO-2026-004', date: '2026-11-22' }
  ],
  payments: [
    { id: 'PAY-001', orderId: 'SO-2026-001', installmentNo: 1, date: '2026-11-18', amount: 12412, method: 'โอนผ่านธนาคาร', note: 'ชำระครบเต็มจำนวน' },
    { id: 'PAY-002', orderId: 'SO-2026-002', installmentNo: 1, date: '2026-11-20', amount: 5000, method: 'โอนผ่านธนาคาร', note: 'มัดจำงวดที่ 1 (แบ่งชำระ 2 งวด)' },
    { id: 'PAY-003', orderId: 'SO-2026-004', installmentNo: 1, date: '2026-11-22', amount: 6634, method: 'เงินสด', note: 'ชำระครบหน้าคลัง' }
  ],
  stockMovements: [
    { id: 'MV-001', date: '2026-11-15 09:30', productName: 'กระดาษถ่ายเอกสาร A4 80 แกรม (แพ็ค 5 รีม)', type: 'IN', qty: 50, ref: 'PO-2026-081 รับเข้าคลังหลัก' },
    { id: 'MV-002', date: '2026-11-18 14:15', productName: 'กระดาษถ่ายเอกสาร A4 80 แกรม (แพ็ค 5 รีม)', type: 'OUT', qty: 15, ref: 'SO-2026-001 ตัดสต็อกอัตโนมัติ' },
    { id: 'MV-003', date: '2026-11-20 11:05', productName: 'แฟ้มสันกว้าง A4 สัน 3 นิ้ว (แพ็ค 6 เล่ม)', type: 'OUT', qty: 18, ref: 'SO-2026-002 ตัดสต็อกอัตโนมัติ' },
    { id: 'MV-004', date: '2026-11-21 16:20', productName: 'สมุดปกอ่อนเส้นบรรทัด 80 แผ่น (แพ็ค 12 เล่ม)', type: 'OUT', qty: 25, ref: 'SO-2026-003 ตัดสต็อกอัตโนมัติ' }
  ]
};

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function resetStore() {
  const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveStore(fresh);
  return fresh;
}

const store = loadStore();

const fmtBaht = (n) => '฿' + Number(n || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtShortBaht = (n) => '฿' + Math.round(Number(n || 0)).toLocaleString('th-TH');
const getCustomer = (id) => store.customers.find(c => c.id === id) || { name: 'ไม่ระบุลูกค้า', address: '-', taxId: '-', phone: '-' };
const getOrder = (id) => store.orders.find(o => o.id === id);

const DOC_TYPE_LABELS = {
  QT: { name: 'ใบเสนอราคา', badge: 'badge-info' },
  INV: { name: 'ใบแจ้งหนี้', badge: 'badge-partial' },
  DN: { name: 'ใบส่งสินค้า', badge: 'badge-info' },
  REC: { name: 'ใบเสร็จรับเงิน', badge: 'badge-paid' }
};

const VAT_TYPE_LABELS = {
  exclusive: 'VAT แยกนอก 7%',
  inclusive: 'VAT รวมใน 7%',
  none: 'ไม่คิด VAT'
};
