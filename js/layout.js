// =========================================================
// Shared Layout — Sidebar, Topbar, Toast และ Modal ช่วยเหลือ
// =========================================================
function showToast(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  const bg = type === 'error' ? 'bg-rose-600' : type === 'info' ? 'bg-[#2140b0]' : 'bg-emerald-600';
  el.className = `toast-enter pointer-events-auto ${bg} text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg flex items-center gap-2`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function initLayout(activePage, pageTitle, pageSubtitle) {
  const lowCount = store.products.filter(p => p.stock <= p.reorder).length;
  const unpaidCount = store.orders.filter(o => o.status !== 'ชำระครบ').length;

  const navItems = [
    { key: 'dashboard', href: 'index.html', icon: 'layout-dashboard', label: 'แดชบอร์ด' },
    { key: 'products', href: 'products.html', icon: 'package', label: 'สินค้าและสต็อก', badge: lowCount, badgeBg: 'bg-[#2140b0]' },
    { key: 'sales', href: 'sales.html', icon: 'shopping-bag', label: 'บันทึกการขาย & VAT' },
    { key: 'documents', href: 'documents.html', icon: 'file-text', label: 'เอกสารการขาย' },
    { key: 'payments', href: 'payments.html', icon: 'credit-card', label: 'รับชำระและงวดชำระ', badge: unpaidCount, badgeBg: 'bg-[#f382df]' },
    { key: 'customers', href: 'customers.html', icon: 'users', label: 'ข้อมูลลูกค้า' },
    { key: 'history', href: 'history.html', icon: 'history', label: 'ประวัติย้อนหลัง' }
  ];

  const sidebarMount = document.getElementById('sidebarMount');
  if (sidebarMount) {
    sidebarMount.innerHTML = `
      <div id="mobileBackdrop" class="hidden fixed inset-0 bg-slate-900/30 z-30 lg:hidden"></div>
      <aside id="sidebar" class="fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-[#ebeef6] flex flex-col justify-between p-5 transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
        <div>
          <div class="flex items-center justify-between mb-7 px-1">
            <a href="index.html" class="flex items-center gap-2.5 no-underline">
              <div class="w-9 h-9 rounded-xl bg-[#2140b0] flex items-center justify-center text-white shadow-sm">
                <i data-lucide="boxes" class="w-5 h-5"></i>
              </div>
              <div>
                <div class="font-bold text-[1.05rem] leading-tight text-[#18203a]">CS-Stock</div>
                <div class="text-[11px] text-[#7a849e]">เจริญทรัพย์มั่งคั่ง</div>
              </div>
            </a>
            <button id="closeSidebarBtn" type="button" class="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="ปิดเมนู">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          <nav class="space-y-1.5">
            ${navItems.map(item => `
              <a href="${item.href}" class="nav-item ${item.key === activePage ? 'active' : ''}">
                <i data-lucide="${item.icon}" class="w-[18px] h-[18px]"></i>
                <span>${item.label}</span>
                ${item.badge !== undefined ? `<span class="ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full ${item.badgeBg} text-white">${item.badge}</span>` : ''}
              </a>
            `).join('')}
          </nav>
        </div>
        <div class="pt-4 border-t border-[#ebeef6] space-y-1">
          <button type="button" id="openHelpBtn" class="nav-item">
            <i data-lucide="help-circle" class="w-[18px] h-[18px]"></i>
            <span>คู่มือและรีเซ็ตข้อมูล</span>
          </button>
          <a href="login.html" class="nav-item text-rose-600 hover:bg-rose-50 hover:text-rose-700">
            <i data-lucide="log-out" class="w-[18px] h-[18px]"></i>
            <span>ออกจากระบบ</span>
          </a>
        </div>
      </aside>
    `;
  }

  const headerMount = document.getElementById('headerMount');
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="sticky top-0 z-20 bg-[#f7f8fc]/90 backdrop-blur-md px-5 lg:px-8 py-4 flex items-center justify-between gap-4 border-b border-[#ebeef6]/70">
        <div class="flex items-center gap-3">
          <button id="openSidebarBtn" type="button" class="lg:hidden p-2 rounded-xl bg-white border border-[#ebeef6] text-[#18203a]" aria-label="เปิดเมนู">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
          <div>
            <h1 class="text-xl lg:text-2xl font-bold text-[#18203a]">${pageTitle}</h1>
            <p class="text-xs text-[#7a849e] hidden sm:block">${pageSubtitle}</p>
          </div>
        </div>
        <div class="flex items-center gap-2.5 sm:gap-3">
          <button id="notifBellBtn" type="button" class="relative w-10 h-10 rounded-full bg-white border border-[#ebeef6] flex items-center justify-center text-[#4f5976] hover:border-[#2140b0] hover:text-[#2140b0] transition" title="การแจ้งเตือน">
            <i data-lucide="bell" class="w-[18px] h-[18px]"></i>
            <span class="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#f382df]"></span>
          </button>
          <div class="flex items-center gap-2.5 bg-white border border-[#ebeef6] rounded-full pl-1.5 pr-3.5 py-1">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-[#2140b0] to-[#7b5cfa] text-white text-xs font-bold flex items-center justify-center">สศ</div>
            <div class="hidden sm:block leading-tight">
              <div class="text-xs font-bold text-[#18203a]">เจ้าของกิจการ</div>
              <div class="text-[10px] text-[#7a849e]">สิทธิศักดิ์ (Owner)</div>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  // Help & Reset Demo Data Modal
  const modalDiv = document.createElement('div');
  modalDiv.id = 'helpModal';
  modalDiv.className = 'hidden fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4';
  modalDiv.innerHTML = `
    <div class="card-ui w-full max-w-lg p-6 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-[#18203a]">ขอบเขตระบบและจัดการข้อมูลตัวอย่าง</h3>
        <button type="button" id="closeHelpBtn" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <p class="text-xs text-[#5b6582]">ระบบบริหารสินค้าและเอกสารการขายสำหรับ <strong>บริษัท เจริญทรัพย์มั่งคั่ง จังหวัดภูเก็ต</strong> ข้อมูลทุกหน้าเชื่อมถึงกันอัตโนมัติผ่าน <code>localStorage</code></p>
      <div class="flex flex-wrap justify-between items-center gap-2 pt-3 border-t border-[#ebeef6]">
        <button type="button" id="resetDemoBtn" class="px-4 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-bold">รีเซ็ตข้อมูลตัวอย่างทั้งหมด</button>
        <button type="button" id="okHelpBtn" class="px-4 py-2 rounded-xl bg-[#2140b0] text-white text-xs font-bold">ปิดหน้าต่าง</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalDiv);

  const openBtn = document.getElementById('openSidebarBtn');
  const closeBtn = document.getElementById('closeSidebarBtn');
  const backdrop = document.getElementById('mobileBackdrop');
  const sidebar = document.getElementById('sidebar');
  if (openBtn && sidebar && backdrop) {
    openBtn.addEventListener('click', () => {
      sidebar.classList.remove('-translate-x-full');
      backdrop.classList.remove('hidden');
    });
    const hideMenu = () => {
      sidebar.classList.add('-translate-x-full');
      backdrop.classList.add('hidden');
    };
    if (closeBtn) closeBtn.addEventListener('click', hideMenu);
    backdrop.addEventListener('click', hideMenu);
  }

  document.getElementById('notifBellBtn')?.addEventListener('click', () => {
    showToast(`แจ้งเตือน: สินค้าใกล้หมด ${lowCount} รายการ • บิลรอชำระ ${unpaidCount} บิล`, 'info');
  });
  document.getElementById('openHelpBtn')?.addEventListener('click', () => modalDiv.classList.remove('hidden'));
  document.getElementById('closeHelpBtn')?.addEventListener('click', () => modalDiv.classList.add('hidden'));
  document.getElementById('okHelpBtn')?.addEventListener('click', () => modalDiv.classList.add('hidden'));
  document.getElementById('resetDemoBtn')?.addEventListener('click', () => {
    resetStore();
    location.reload();
  });

  if (window.lucide) lucide.createIcons();
}
