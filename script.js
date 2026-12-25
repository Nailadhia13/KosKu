(() => {
  'use strict';

  const STORAGE_KEY = 'kosku_transactions_v1';
  const PROFILE_STORAGE_KEY = 'kosku_profile_v1';

  const VALID_PAGES = ['dashboard', 'pemasukan', 'pengeluaran', 'profil'];

  const INCOME_CATEGORIES = [
    'Uang Bulanan',
    'Gaji/Freelance',
    'Bonus/Hadiah',
    'Lainnya',
  ];

  const EXPENSE_CATEGORIES = [
    'Makan & Minum',
    'Transport',
    'Kebutuhan Kos',
    'Hiburan',
    'Tagihan/WiFi',
    'Lainnya',
  ];

  const EXPENSE_CATEGORY_COLORS = {
    'Makan & Minum': '#ff6b6b',
    Transport: '#60a5fa',
    'Kebutuhan Kos': '#fbbf24',
    Hiburan: '#a78bfa',
    'Tagihan/WiFi': '#2dd4bf',
    Lainnya: '#94a3b8',
  };

  const FALLBACK_COLORS = [
    '#fb923c',
    '#f472b6',
    '#38bdf8',
    '#c084fc',
    '#a3e635',
  ];

  const DEFAULT_PROFILE = {
    name: 'Anak Kos',
    place: '',
    monthlyBudget: 0,
  };

  const CATEGORY_ICONS = {
    'Makan & Minum':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v7a3 3 0 0 0 6 0V3"/><path d="M7 3v18"/><path d="M16 3c0 4 3 4 3 8v10"/><path d="M16 3v8"/></svg>',
    Transport:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5Z"/><circle cx="8.5" cy="17" r="1.5"/><circle cx="15.5" cy="17" r="1.5"/><path d="M5 12h14"/></svg>',
    'Kebutuhan Kos':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>',
    Hiburan:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="3"/><path d="M8 12.5h4"/><path d="M10 10.5v4"/><circle cx="15.5" cy="11.5" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13.5" r="0.8" fill="currentColor"/></svg>',
    'Tagihan/WiFi':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>',
    'Uang Bulanan':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor"/></svg>',
    'Gaji/Freelance':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg>',
    'Bonus/Hadiah':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 4.8 0 0 1 12 8a4.8 4.8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
    Lainnya:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/></svg>',
  };

  const TRASH_ICON =
    '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></svg>';

  const MONTH_NAMES = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const SHORT_MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];

  // ==================== DOM REFERENCES ====================
  // Navigasi & Header
  const headerTitleEl = document.getElementById('header-title');
  const headerSubtitleEl = document.getElementById('header-subtitle');
  const navButtons = document.querySelectorAll('[data-page]');
  const gotoButtons = document.querySelectorAll('[data-goto]');
  const pageSections = {
    dashboard: document.getElementById('page-dashboard'),
    pemasukan: document.getElementById('page-pemasukan'),
    pengeluaran: document.getElementById('page-pengeluaran'),
    profil: document.getElementById('page-profil'),
  };
  const sidebarAvatarEl = document.getElementById('sidebar-avatar');
  const sidebarUserNameEl = document.getElementById('sidebar-user-name');
  const sidebarUserPlaceEl = document.getElementById('sidebar-user-place');
  const installBtn = document.getElementById('install-btn');

  // Dashboard
  const totalBalanceEl = document.getElementById('total-balance');
  const balanceStatusEl = document.getElementById('balance-status');
  const greetingMetaEl = document.getElementById('greeting-meta');
  const totalIncomeEl = document.getElementById('total-income');
  const totalExpenseEl = document.getElementById('total-expense');
  const quickIncomeBtn = document.getElementById('quick-income-btn');
  const quickExpenseBtn = document.getElementById('quick-expense-btn');

  // Budget
  const budgetMonthLabelEl = document.getElementById('budget-month-label');
  const budgetStatusBadgeEl = document.getElementById('budget-status-badge');
  const budgetSummaryTextEl = document.getElementById('budget-summary-text');
  const budgetPercentTextEl = document.getElementById('budget-percent-text');
  const budgetProgressbarEl = document.getElementById('budget-progressbar');
  const budgetProgressFillEl = document.getElementById('budget-progress-fill');
  const budgetNoteEl = document.getElementById('budget-note');
  const budgetSetupBtn = document.getElementById('budget-setup-btn');

  // Charts
  const donutCanvas = document.getElementById('expense-category-chart');
  const donutEmptyState = document.getElementById('donut-empty-state');
  const donutLegendEl = document.getElementById('donut-legend');
  const barCanvas = document.getElementById('cashflow-bar-chart');
  const barEmptyState = document.getElementById('bar-empty-state');

  // Dashboard Recent History
  const dashboardRecentCountEl = document.getElementById('dashboard-recent-count');
  const dashboardListEl = document.getElementById('dashboard-transaction-list');
  const dashboardEmptyEl = document.getElementById('dashboard-empty-state');

  // Halaman Pemasukan
  const incomePageTotalEl = document.getElementById('income-page-total');
  const incomePageMonthEl = document.getElementById('income-page-month');
  const incomePageCountMetaEl = document.getElementById('income-page-count-meta');
  const incomeForm = document.getElementById('income-form');
  const incomeTitleInput = document.getElementById('income-title');
  const incomeAmountInput = document.getElementById('income-amount');
  const incomeAmountPreview = document.getElementById('income-amount-preview');
  const incomeDateInput = document.getElementById('income-date');
  const incomeCategoryInput = document.getElementById('income-category');
  const incomeFormErrorEl = document.getElementById('income-form-error');
  const incomeListCountEl = document.getElementById('income-list-count');
  const incomeListEl = document.getElementById('income-transaction-list');
  const incomeEmptyEl = document.getElementById('income-empty-state');

  // Halaman Pengeluaran
  const expensePageTotalEl = document.getElementById('expense-page-total');
  const expensePageMonthEl = document.getElementById('expense-page-month');
  const expensePageCountMetaEl = document.getElementById('expense-page-count-meta');
  const expenseForm = document.getElementById('expense-form');
  const expenseTitleInput = document.getElementById('expense-title');
  const expenseAmountInput = document.getElementById('expense-amount');
  const expenseAmountPreview = document.getElementById('expense-amount-preview');
  const expenseDateInput = document.getElementById('expense-date');
  const expenseCategoryInput = document.getElementById('expense-category');
  const expenseFormErrorEl = document.getElementById('expense-form-error');
  const expenseListCountEl = document.getElementById('expense-list-count');
  const expenseListEl = document.getElementById('expense-transaction-list');
  const expenseEmptyEl = document.getElementById('expense-empty-state');

  // Halaman Profil
  const profileAvatarEl = document.getElementById('profile-avatar');
  const profileDisplayNameEl = document.getElementById('profile-display-name');
  const profileDisplayPlaceEl = document.getElementById('profile-display-place');
  const profileDisplayBudgetEl = document.getElementById('profile-display-budget');
  const profileDisplayTxCountEl = document.getElementById('profile-display-tx-count');
  const profileForm = document.getElementById('profile-form');
  const profileNameInput = document.getElementById('profile-name-input');
  const profilePlaceInput = document.getElementById('profile-place-input');
  const profileBudgetInput = document.getElementById('profile-budget-input');
  const profileBudgetPreview = document.getElementById('profile-budget-preview');
  const profileFormErrorEl = document.getElementById('profile-form-error');
  const exportDataBtn = document.getElementById('export-data-btn');
  const resetDataBtn = document.getElementById('reset-data-btn');

  // Modal Quick Action
  const quickModal = document.getElementById('quick-modal');
  const quickModalBadge = document.getElementById('quick-modal-badge');
  const quickModalTitle = document.getElementById('quick-modal-title');
  const quickModalClose = document.getElementById('quick-modal-close');
  const quickCancelBtn = document.getElementById('quick-cancel-btn');
  const quickForm = document.getElementById('quick-transaction-form');
  const quickTypeInput = document.getElementById('quick-type-input');
  const quickTitleInput = document.getElementById('quick-title-input');
  const quickAmountInput = document.getElementById('quick-amount-input');
  const quickAmountPreview = document.getElementById('quick-amount-preview');
  const quickDateInput = document.getElementById('quick-date-input');
  const quickCategoryInput = document.getElementById('quick-category-input');
  const quickFormErrorEl = document.getElementById('quick-form-error');
  const quickSubmitBtn = document.getElementById('quick-submit-btn');
  const quickSubmitLabel = quickSubmitBtn.querySelector('span');

  // Modal Konfirmasi Reset
  const confirmResetModal = document.getElementById('confirm-reset-modal');
  const confirmResetCancelBtn = document.getElementById('confirm-reset-cancel');
  const confirmResetBtn = document.getElementById('confirm-reset-btn');

  // Toast
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toast-message');
  const toastUndoBtn = document.getElementById('toast-undo-btn');

  // ==================== STATE ====================
  let transactions = loadTransactions();
  let profile = loadProfile();
  let currentPage = getInitialPage();
  let lastDeleted = null;
  let toastTimer = null;
  let deferredInstallPrompt = null;
  let lastModalTrigger = null;

  let donutChart = null;
  let barChart = null;

  // ==================== UTILITIES ====================
  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    const absValue = Math.round(Math.abs(num));
    const formatted = absValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return num < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
  }

  function formatCompactRupiah(value) {
    const abs = Math.abs(value);
    if (abs >= 1_000_000) {
      const jt = value / 1_000_000;
      return `Rp ${Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.', ',')}jt`;
    }
    if (abs >= 1_000) {
      return `Rp ${Math.round(value / 1_000)}rb`;
    }
    return `Rp ${value}`;
  }

  function getTodayLocalISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getCurrentMonthKey() {
    return getTodayLocalISO().slice(0, 7);
  }

  function getCurrentMonthLabel() {
    const now = new Date();
    return `${MONTH_NAMES[now.getMonth()]} ${now.getFullYear()}`;
  }

  function formatDateLabel(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
      return '-';
    }
    if (isoDate === getTodayLocalISO()) {
      return 'Hari ini';
    }
    const [year, month, day] = isoDate.split('-').map(Number);
    return `${day} ${SHORT_MONTHS[month - 1]} ${year}`;
  }

  function getInitials(name) {
    const cleaned = (name || 'AK').trim();
    if (!cleaned) return 'AK';
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function generateId() {
    return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function sortTransactions(list) {
    return [...list].sort((a, b) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  function getCategoryColor(category, index) {
    return EXPENSE_CATEGORY_COLORS[category] || FALLBACK_COLORS[index % FALLBACK_COLORS.length];
  }

  // ==================== STORAGE ====================
  function loadTransactions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          (item.type === 'pemasukan' || item.type === 'pengeluaran') &&
          typeof item.title === 'string' &&
          typeof item.amount === 'number' &&
          Number.isFinite(item.amount) &&
          item.amount > 0 &&
          typeof item.category === 'string' &&
          typeof item.date === 'string'
      );
    } catch {
      return [];
    }
  }

  function saveTransactions() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      showToast('Gagal menyimpan transaksi ke penyimpanan browser.');
    }
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PROFILE };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_PROFILE };
      const name = typeof parsed.name === 'string' && parsed.name.trim()
        ? parsed.name.trim()
        : DEFAULT_PROFILE.name;
      const place = typeof parsed.place === 'string' ? parsed.place.trim() : '';
      const budgetNum = Number(parsed.monthlyBudget);
      const monthlyBudget = Number.isFinite(budgetNum) && budgetNum > 0
        ? Math.round(budgetNum)
        : 0;
      return { name, place, monthlyBudget };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      showToast('Gagal menyimpan profil ke penyimpanan browser.');
    }
  }

  // ==================== FEEDBACK & UI HELPERS ====================
  function showFormError(el, message) {
    el.textContent = message;
    el.hidden = false;
  }

  function clearFormError(el) {
    el.textContent = '';
    el.hidden = true;
  }

  function bindAmountPreview(inputEl, previewEl) {
    const update = () => {
      const val = Number(inputEl.value);
      if (inputEl.value && Number.isFinite(val) && val > 0) {
        previewEl.textContent = `= ${formatRupiah(val)}`;
      } else {
        previewEl.textContent = '';
      }
    };
    inputEl.addEventListener('input', update);
    return update;
  }

  function showToast(message, allowUndo = false) {
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastMessageEl.textContent = message;
    toastUndoBtn.hidden = !allowUndo;
    toastEl.hidden = false;

    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
      toastUndoBtn.hidden = true;
      lastDeleted = null;
    }, allowUndo ? 4500 : 2800);
  }

  // ==================== SPA ROUTING ====================
  function getInitialPage() {
    const hash = window.location.hash.replace('#', '').trim().toLowerCase();
    return VALID_PAGES.includes(hash) ? hash : 'dashboard';
  }

  function updateHeaderText() {
    const placeSuffix = profile.place ? ` • ${profile.place}` : '';
    const pageMeta = {
      dashboard: {
        title: 'Dashboard',
        subtitle: `Halo, ${profile.name}${placeSuffix}`,
      },
      pemasukan: {
        title: 'Pemasukan',
        subtitle: 'Catat & pantau semua dana masuk',
      },
      pengeluaran: {
        title: 'Pengeluaran',
        subtitle: 'Kendalikan pengeluaran harianmu',
      },
      profil: {
        title: 'Profil',
        subtitle: 'Pengaturan akun, budget & data',
      },
    };
    const meta = pageMeta[currentPage] || pageMeta.dashboard;
    headerTitleEl.textContent = meta.title;
    headerSubtitleEl.textContent = meta.subtitle;
  }

  function navigateTo(page, updateHash = true) {
    const target = VALID_PAGES.includes(page) ? page : 'dashboard';
    currentPage = target;

    for (const key of VALID_PAGES) {
      const section = pageSections[key];
      const isCurrent = key === target;
      section.hidden = !isCurrent;
      section.classList.toggle('is-active', isCurrent);
    }

    navButtons.forEach((btn) => {
      const isCurrent = btn.dataset.page === target;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    updateHeaderText();

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }

    if (target === 'dashboard') {
      requestAnimationFrame(() => {
        if (donutChart) donutChart.resize();
        if (barChart) barChart.resize();
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== TRANSACTION ITEM RENDERER ====================
  function createTransactionElement(tx) {
    const li = document.createElement('li');
    const isIncome = tx.type === 'pemasukan';
    li.className = `transaction-item ${isIncome ? 'tx-item-income' : 'tx-item-expense'}`;

    const iconWrap = document.createElement('div');
    iconWrap.className = 'tx-icon';
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML = CATEGORY_ICONS[tx.category] || CATEGORY_ICONS.Lainnya;

    const info = document.createElement('div');
    info.className = 'tx-info';

    const title = document.createElement('p');
    title.className = 'tx-title';
    title.textContent = tx.title;

    const meta = document.createElement('p');
    meta.className = 'tx-meta';

    const categoryBadge = document.createElement('span');
    categoryBadge.className = 'tx-category';
    categoryBadge.textContent = tx.category;

    const dot = document.createElement('span');
    dot.textContent = '•';
    dot.setAttribute('aria-hidden', 'true');

    const dateText = document.createElement('span');
    dateText.textContent = formatDateLabel(tx.date);

    meta.append(categoryBadge, dot, dateText);
    info.append(title, meta);

    const right = document.createElement('div');
    right.className = 'tx-right';

    const amount = document.createElement('p');
    amount.className = 'tx-amount';
    amount.textContent = `${isIncome ? '+' : '-'}${formatRupiah(tx.amount)}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.setAttribute('aria-label', `Hapus transaksi ${tx.title}`);
    deleteBtn.title = 'Hapus transaksi';
    deleteBtn.innerHTML = TRASH_ICON;
    deleteBtn.addEventListener('click', () => handleDelete(tx.id));

    right.append(amount, deleteBtn);
    li.append(iconWrap, info, right);

    return li;
  }

  function renderTransactionList(containerEl, emptyEl, items) {
    containerEl.textContent = '';
    if (items.length === 0) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    const fragment = document.createDocumentFragment();
    for (const tx of items) {
      fragment.appendChild(createTransactionElement(tx));
    }
    containerEl.appendChild(fragment);
  }

  // ==================== AGGREGATIONS ====================
  function computeStats() {
    const currentMonth = getCurrentMonthKey();
    let totalIncome = 0;
    let totalExpense = 0;
    let monthIncome = 0;
    let monthExpense = 0;
    const expenseByCategory = {};

    for (const tx of transactions) {
      const isThisMonth = tx.date && tx.date.startsWith(currentMonth);
      if (tx.type === 'pemasukan') {
        totalIncome += tx.amount;
        if (isThisMonth) monthIncome += tx.amount;
      } else {
        totalExpense += tx.amount;
        if (isThisMonth) monthExpense += tx.amount;
        const cat = tx.category || 'Lainnya';
        expenseByCategory[cat] = (expenseByCategory[cat] || 0) + tx.amount;
      }
    }

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      monthIncome,
      monthExpense,
      expenseByCategory,
    };
  }

  // ==================== CHARTS (Chart.js) ====================
  function showChartLibraryFallback() {
    donutEmptyState.hidden = false;
    barEmptyState.hidden = false;
    donutEmptyState.querySelector('.chart-empty-title').textContent = 'Grafik belum tersedia';
    donutEmptyState.querySelector('.chart-empty-desc').textContent =
      'Hubungkan internet sekali agar library Chart.js termuat.';
    barEmptyState.querySelector('.chart-empty-title').textContent = 'Grafik belum tersedia';
    barEmptyState.querySelector('.chart-empty-desc').textContent =
      'Hubungkan internet sekali agar library Chart.js termuat.';
  }

  function renderDonutLegend(labels, values, colors, totalExpense) {
    donutLegendEl.textContent = '';
    if (labels.length === 0 || totalExpense <= 0) return;

    const fragment = document.createDocumentFragment();
    labels.forEach((label, idx) => {
      const pct = Math.round((values[idx] / totalExpense) * 100);
      const li = document.createElement('li');
      li.className = 'legend-item';

      const wrap = document.createElement('span');
      wrap.className = 'legend-label-wrap';

      const dot = document.createElement('span');
      dot.className = 'legend-dot';
      dot.style.backgroundColor = colors[idx];
      dot.setAttribute('aria-hidden', 'true');

      const name = document.createElement('span');
      name.className = 'legend-name';
      name.textContent = label;
      name.title = `${label}: ${formatRupiah(values[idx])}`;

      const pctEl = document.createElement('span');
      pctEl.className = 'legend-pct';
      pctEl.textContent = `${pct}%`;

      wrap.append(dot, name);
      li.append(wrap, pctEl);
      fragment.appendChild(li);
    });

    donutLegendEl.appendChild(fragment);
  }

  function updateCharts(stats) {
    if (typeof Chart === 'undefined') {
      showChartLibraryFallback();
      return;
    }

    // 1. Donut Chart: Komposisi Pengeluaran per Kategori
    const entries = Object.entries(stats.expenseByCategory).sort((a, b) => b[1] - a[1]);
    const donutLabels = entries.map(([cat]) => cat);
    const donutValues = entries.map(([, val]) => val);
    const donutColors = donutLabels.map((cat, idx) => getCategoryColor(cat, idx));

    const hasExpenseData = donutValues.length > 0 && stats.totalExpense > 0;
    donutEmptyState.hidden = hasExpenseData;
    if (hasExpenseData) {
      donutEmptyState.querySelector('.chart-empty-title').textContent = 'Belum ada data pengeluaran';
      donutEmptyState.querySelector('.chart-empty-desc').textContent =
        'Tambahkan pengeluaran untuk melihat komposisi kategori.';
    }
    renderDonutLegend(donutLabels, donutValues, donutColors, stats.totalExpense);

    if (!donutChart) {
      donutChart = new Chart(donutCanvas, {
        type: 'doughnut',
        data: {
          labels: donutLabels,
          datasets: [
            {
              data: donutValues,
              backgroundColor: donutColors,
              borderColor: '#1a1a1d',
              borderWidth: 3,
              hoverOffset: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '64%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#27272c',
              titleColor: '#f5f5f7',
              bodyColor: '#e4e4e7',
              borderColor: 'rgba(255,255,255,0.14)',
              borderWidth: 1,
              padding: 10,
              callbacks: {
                label(context) {
                  const value = Number(context.raw) || 0;
                  const dataset = context.dataset.data;
                  const sum = dataset.reduce((acc, v) => acc + v, 0);
                  const pct = sum > 0 ? Math.round((value / sum) * 100) : 0;
                  return ` ${formatRupiah(value)} (${pct}%)`;
                },
              },
            },
          },
        },
      });
    } else {
      donutChart.data.labels = donutLabels;
      donutChart.data.datasets[0].data = donutValues;
      donutChart.data.datasets[0].backgroundColor = donutColors;
      donutChart.update();
    }

    // 2. Bar Chart: Total Pemasukan vs Pengeluaran
    const hasAnyTx = stats.totalIncome > 0 || stats.totalExpense > 0;
    barEmptyState.hidden = hasAnyTx;
    if (hasAnyTx) {
      barEmptyState.querySelector('.chart-empty-title').textContent = 'Belum ada transaksi';
      barEmptyState.querySelector('.chart-empty-desc').textContent =
        'Catat transaksi pertama untuk melihat grafik perbandingan.';
    }

    const barData = [stats.totalIncome, stats.totalExpense];

    if (!barChart) {
      barChart = new Chart(barCanvas, {
        type: 'bar',
        data: {
          labels: ['Pemasukan', 'Pengeluaran'],
          datasets: [
            {
              label: 'Total',
              data: barData,
              backgroundColor: ['rgba(52, 211, 153, 0.85)', 'rgba(255, 107, 107, 0.85)'],
              hoverBackgroundColor: ['#34d399', '#ff6b6b'],
              borderColor: ['#10b981', '#f05252'],
              borderWidth: 1,
              borderRadius: 10,
              maxBarThickness: 68,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#27272c',
              titleColor: '#f5f5f7',
              bodyColor: '#e4e4e7',
              borderColor: 'rgba(255,255,255,0.14)',
              borderWidth: 1,
              padding: 10,
              callbacks: {
                label(context) {
                  return ` ${formatRupiah(Number(context.raw) || 0)}`;
                },
              },
            },
          },
          scales: {
            x: {
              grid: { display: false },
              border: { color: 'rgba(255,255,255,0.1)' },
              ticks: {
                color: '#d4d4d8',
                font: { size: 12, weight: '600' },
              },
            },
            y: {
              beginAtZero: true,
              border: { display: false },
              grid: { color: 'rgba(255,255,255,0.06)' },
              ticks: {
                color: '#a1a1aa',
                font: { size: 11 },
                maxTicksLimit: 5,
                callback(value) {
                  return formatCompactRupiah(Number(value));
                },
              },
            },
          },
        },
      });
    } else {
      barChart.data.datasets[0].data = barData;
      barChart.update();
    }
  }

  // ==================== RENDER SECTIONS ====================
  function renderBudget(monthExpense) {
    budgetMonthLabelEl.textContent = getCurrentMonthLabel();
    const budget = profile.monthlyBudget;

    budgetStatusBadgeEl.className = 'status-pill';
    budgetPercentTextEl.className = 'budget-percent';
    budgetProgressFillEl.className = 'progress-fill';

    if (!budget || budget <= 0) {
      budgetStatusBadgeEl.textContent = 'Belum Diatur';
      budgetStatusBadgeEl.classList.add('is-neutral');
      budgetSummaryTextEl.textContent = `${formatRupiah(monthExpense)} / Belum diatur`;
      budgetPercentTextEl.textContent = '0%';
      budgetProgressFillEl.style.width = '0%';
      budgetProgressFillEl.classList.add('is-safe');
      budgetProgressbarEl.setAttribute('aria-valuenow', '0');
      budgetNoteEl.textContent =
        'Atur target budget bulanan di halaman Profil untuk mulai memantau pengeluaranmu.';
      budgetSetupBtn.hidden = false;
      return;
    }

    const rawPercent = (monthExpense / budget) * 100;
    const roundedPercent = Math.round(rawPercent);
    const barWidth = Math.min(rawPercent, 100);
    const remaining = budget - monthExpense;

    budgetSummaryTextEl.textContent = `${formatRupiah(monthExpense)} / ${formatRupiah(budget)}`;
    budgetPercentTextEl.textContent = `${roundedPercent}%`;
    budgetProgressFillEl.style.width = `${barWidth}%`;
    budgetProgressbarEl.setAttribute('aria-valuenow', String(Math.round(barWidth)));
    budgetSetupBtn.hidden = true;

    if (rawPercent >= 100) {
      budgetStatusBadgeEl.textContent = 'Melebihi Batas';
      budgetStatusBadgeEl.classList.add('is-danger');
      budgetPercentTextEl.classList.add('is-danger');
      budgetProgressFillEl.classList.add('is-danger');
      budgetNoteEl.textContent =
        `Melebihi target budget sebesar ${formatRupiah(Math.abs(remaining))}. Saatnya berhemat!`;
    } else if (rawPercent >= 80) {
      budgetStatusBadgeEl.textContent = 'Mendekati Batas';
      budgetStatusBadgeEl.classList.add('is-warning');
      budgetPercentTextEl.classList.add('is-warning');
      budgetProgressFillEl.classList.add('is-warning');
      budgetNoteEl.textContent =
        `Waspada! Sisa budget bulan ini tinggal ${formatRupiah(remaining)}.`;
    } else {
      budgetStatusBadgeEl.textContent = 'Aman';
      budgetStatusBadgeEl.classList.add('is-safe');
      budgetPercentTextEl.classList.add('is-safe');
      budgetProgressFillEl.classList.add('is-safe');
      budgetNoteEl.textContent = `Sisa budget bulan ini masih ${formatRupiah(remaining)}.`;
    }
  }

  function renderProfileUI() {
    const initials = getInitials(profile.name);
    const placeText = profile.place || 'Kos / Kampus belum diatur';

    sidebarAvatarEl.textContent = initials;
    sidebarUserNameEl.textContent = profile.name;
    sidebarUserPlaceEl.textContent = profile.place || 'Atur profil & budget';

    profileAvatarEl.textContent = initials;
    profileDisplayNameEl.textContent = profile.name;
    profileDisplayPlaceEl.textContent = placeText;
    profileDisplayBudgetEl.textContent =
      profile.monthlyBudget > 0 ? formatRupiah(profile.monthlyBudget) : 'Belum diatur';
    profileDisplayTxCountEl.textContent = `${transactions.length}`;

    greetingMetaEl.textContent = profile.place
      ? `Halo, ${profile.name} • ${profile.place}`
      : `Halo, ${profile.name}`;

    updateHeaderText();
  }

  function syncProfileFormValues() {
    profileNameInput.value = profile.name;
    profilePlaceInput.value = profile.place;
    profileBudgetInput.value = profile.monthlyBudget > 0 ? String(profile.monthlyBudget) : '';
    profileBudgetPreview.textContent =
      profile.monthlyBudget > 0 ? `= ${formatRupiah(profile.monthlyBudget)}` : '';
  }

  function renderAll() {
    const stats = computeStats();
    const sorted = sortTransactions(transactions);
    const incomes = sorted.filter((tx) => tx.type === 'pemasukan');
    const expenses = sorted.filter((tx) => tx.type === 'pengeluaran');

    // Dashboard summary
    totalBalanceEl.textContent = formatRupiah(stats.balance);
    totalIncomeEl.textContent = formatRupiah(stats.totalIncome);
    totalExpenseEl.textContent = formatRupiah(stats.totalExpense);

    totalBalanceEl.classList.toggle('is-negative', stats.balance < 0);
    balanceStatusEl.classList.remove('is-positive', 'is-negative');

    if (stats.balance > 0) {
      balanceStatusEl.textContent = 'Surplus';
      balanceStatusEl.classList.add('is-positive');
    } else if (stats.balance < 0) {
      balanceStatusEl.textContent = 'Defisit';
      balanceStatusEl.classList.add('is-negative');
    } else {
      balanceStatusEl.textContent = 'Seimbang';
    }

    // Budget progress & Charts
    renderBudget(stats.monthExpense);
    updateCharts(stats);

    // Dashboard 5 recent transactions
    const recentFive = sorted.slice(0, 5);
    dashboardRecentCountEl.textContent = String(recentFive.length);
    renderTransactionList(dashboardListEl, dashboardEmptyEl, recentFive);

    // Halaman Pemasukan
    incomePageTotalEl.textContent = formatRupiah(stats.totalIncome);
    incomePageMonthEl.textContent = formatRupiah(stats.monthIncome);
    incomePageCountMetaEl.textContent = `${incomes.length} item`;
    incomeListCountEl.textContent = String(incomes.length);
    renderTransactionList(incomeListEl, incomeEmptyEl, incomes);

    // Halaman Pengeluaran
    expensePageTotalEl.textContent = formatRupiah(stats.totalExpense);
    expensePageMonthEl.textContent = formatRupiah(stats.monthExpense);
    expensePageCountMetaEl.textContent = `${expenses.length} item`;
    expenseListCountEl.textContent = String(expenses.length);
    renderTransactionList(expenseListEl, expenseEmptyEl, expenses);

    // Profil & Greeting
    renderProfileUI();
  }

  // ==================== TRANSACTION ACTIONS ====================
  function addTransaction({ type, title, amount, category, date }) {
    const newTransaction = {
      id: generateId(),
      type,
      title,
      amount: Math.round(amount),
      category,
      date,
      createdAt: Date.now(),
    };

    transactions.unshift(newTransaction);
    saveTransactions();
    renderAll();

    showToast(
      type === 'pemasukan'
        ? `Pemasukan ${formatRupiah(newTransaction.amount)} dicatat.`
        : `Pengeluaran ${formatRupiah(newTransaction.amount)} dicatat.`
    );
  }

  function handleDelete(id) {
    const index = transactions.findIndex((tx) => tx.id === id);
    if (index === -1) return;

    const [removed] = transactions.splice(index, 1);
    lastDeleted = { item: removed, index };
    saveTransactions();
    renderAll();
    showToast(`"${removed.title}" dihapus.`, true);
  }

  function validateTransactionForm(fields) {
    const title = fields.titleEl.value.trim();
    const rawAmount = fields.amountEl.value.trim();
    const amount = Number(rawAmount);
    const date = fields.dateEl.value || getTodayLocalISO();
    const category = fields.categoryEl.value;

    if (!title) {
      showFormError(fields.errorEl, 'Judul atau keterangan wajib diisi.');
      fields.titleEl.focus();
      return null;
    }
    if (!rawAmount || !Number.isFinite(amount) || amount <= 0) {
      showFormError(fields.errorEl, 'Masukkan jumlah nominal lebih dari 0.');
      fields.amountEl.focus();
      return null;
    }
    if (!date) {
      showFormError(fields.errorEl, 'Pilih tanggal transaksi.');
      fields.dateEl.focus();
      return null;
    }

    return { title, amount, date, category };
  }

  // ==================== MODAL HELPERS ====================
  function populateCategorySelect(selectEl, type) {
    const categories = type === 'pemasukan' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    selectEl.textContent = '';
    for (const cat of categories) {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      selectEl.appendChild(option);
    }
  }

  function openQuickModal(type, triggerEl) {
    lastModalTrigger = triggerEl || document.activeElement;
    const isIncome = type === 'pemasukan';

    quickTypeInput.value = type;
    quickModalBadge.textContent = isIncome ? 'Pemasukan Cepat' : 'Pengeluaran Cepat';
    quickModalBadge.className = `status-pill ${isIncome ? 'is-income' : 'is-expense'}`;
    quickModalTitle.textContent = isIncome ? 'Tambah Pemasukan' : 'Tambah Pengeluaran';
    quickTitleInput.placeholder = isIncome
      ? 'Contoh: Kiriman bulanan, Freelance'
      : 'Contoh: Makan siang, Bensin, Kopi';
    quickSubmitBtn.className = `submit-btn ${isIncome ? 'is-income' : 'is-expense'}`;
    quickSubmitLabel.textContent = isIncome ? 'Simpan Pemasukan' : 'Simpan Pengeluaran';

    populateCategorySelect(quickCategoryInput, type);
    quickTitleInput.value = '';
    quickAmountInput.value = '';
    quickAmountPreview.textContent = '';
    quickDateInput.value = getTodayLocalISO();
    clearFormError(quickFormErrorEl);

    quickModal.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => quickTitleInput.focus());
  }

  function closeQuickModal() {
    if (quickModal.hidden) return;
    quickModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
  }

  function openResetModal() {
    lastModalTrigger = resetDataBtn;
    confirmResetModal.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => confirmResetCancelBtn.focus());
  }

  function closeResetModal() {
    if (confirmResetModal.hidden) return;
    confirmResetModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
  }

  // ==================== EXPORT & RESET ====================
  function exportDataJSON() {
    const payload = {
      app: 'KosKu',
      version: 2,
      exportedAt: new Date().toISOString(),
      profile,
      transactions,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kosku-backup-${getTodayLocalISO()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast('Data cadangan JSON berhasil diunduh.');
  }

  function resetAllData() {
    transactions = [];
    profile = { ...DEFAULT_PROFILE };
    lastDeleted = null;

    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Abaikan jika browser membatasi storage
    }

    syncProfileFormValues();
    renderAll();
    closeResetModal();
    showToast('Semua data telah direset.');
  }

  // ==================== EVENT LISTENERS ====================
  // Navigasi SPA
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  gotoButtons.forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.goto));
  });

  window.addEventListener('hashchange', () => {
    const hashPage = getInitialPage();
    if (hashPage !== currentPage) {
      navigateTo(hashPage, false);
    }
  });

  // Quick Action Buttons
  quickIncomeBtn.addEventListener('click', () => openQuickModal('pemasukan', quickIncomeBtn));
  quickExpenseBtn.addEventListener('click', () => openQuickModal('pengeluaran', quickExpenseBtn));

  // Modal Quick Action
  quickModalClose.addEventListener('click', closeQuickModal);
  quickCancelBtn.addEventListener('click', closeQuickModal);
  quickModal.addEventListener('click', (event) => {
    if (event.target === quickModal) closeQuickModal();
  });

  quickForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFormError(quickFormErrorEl);
    const data = validateTransactionForm({
      titleEl: quickTitleInput,
      amountEl: quickAmountInput,
      dateEl: quickDateInput,
      categoryEl: quickCategoryInput,
      errorEl: quickFormErrorEl,
    });
    if (!data) return;

    addTransaction({
      type: quickTypeInput.value === 'pemasukan' ? 'pemasukan' : 'pengeluaran',
      ...data,
    });
    closeQuickModal();
  });

  // Form Halaman Pemasukan
  incomeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFormError(incomeFormErrorEl);
    const data = validateTransactionForm({
      titleEl: incomeTitleInput,
      amountEl: incomeAmountInput,
      dateEl: incomeDateInput,
      categoryEl: incomeCategoryInput,
      errorEl: incomeFormErrorEl,
    });
    if (!data) return;

    addTransaction({ type: 'pemasukan', ...data });
    incomeTitleInput.value = '';
    incomeAmountInput.value = '';
    incomeAmountPreview.textContent = '';
    incomeDateInput.value = data.date;
    incomeTitleInput.focus();
  });

  // Form Halaman Pengeluaran
  expenseForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFormError(expenseFormErrorEl);
    const data = validateTransactionForm({
      titleEl: expenseTitleInput,
      amountEl: expenseAmountInput,
      dateEl: expenseDateInput,
      categoryEl: expenseCategoryInput,
      errorEl: expenseFormErrorEl,
    });
    if (!data) return;

    addTransaction({ type: 'pengeluaran', ...data });
    expenseTitleInput.value = '';
    expenseAmountInput.value = '';
    expenseAmountPreview.textContent = '';
    expenseDateInput.value = data.date;
    expenseTitleInput.focus();
  });

  // Form Profil
  profileForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFormError(profileFormErrorEl);

    const name = profileNameInput.value.trim();
    const place = profilePlaceInput.value.trim();
    const rawBudget = profileBudgetInput.value.trim();
    const budgetNum = rawBudget === '' ? 0 : Number(rawBudget);

    if (!name) {
      showFormError(profileFormErrorEl, 'Nama pengguna wajib diisi.');
      profileNameInput.focus();
      return;
    }

    if (!Number.isFinite(budgetNum) || budgetNum < 0) {
      showFormError(profileFormErrorEl, 'Target budget tidak valid (harus 0 atau lebih).');
      profileBudgetInput.focus();
      return;
    }

    profile = {
      name,
      place,
      monthlyBudget: Math.round(budgetNum),
    };

    saveProfile();
    syncProfileFormValues();
    renderAll();
    showToast('Profil & budget berhasil disimpan.');
  });

  // Data Management
  exportDataBtn.addEventListener('click', exportDataJSON);
  resetDataBtn.addEventListener('click', openResetModal);
  confirmResetCancelBtn.addEventListener('click', closeResetModal);
  confirmResetBtn.addEventListener('click', resetAllData);
  confirmResetModal.addEventListener('click', (event) => {
    if (event.target === confirmResetModal) closeResetModal();
  });

  // Keyboard Escape untuk menutup modal
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!quickModal.hidden) closeQuickModal();
    if (!confirmResetModal.hidden) closeResetModal();
  });

  // Live Rupiah previews
  bindAmountPreview(quickAmountInput, quickAmountPreview);
  bindAmountPreview(incomeAmountInput, incomeAmountPreview);
  bindAmountPreview(expenseAmountInput, expenseAmountPreview);
  bindAmountPreview(profileBudgetInput, profileBudgetPreview);

  // Toast Undo
  toastUndoBtn.addEventListener('click', () => {
    if (!lastDeleted) return;
    const { item, index } = lastDeleted;
    transactions.splice(Math.min(index, transactions.length), 0, item);
    lastDeleted = null;
    if (toastTimer) clearTimeout(toastTimer);
    toastEl.hidden = true;
    saveTransactions();
    renderAll();
    showToast(`"${item.title}" dikembalikan.`);
  });

  // Dukungan tombol Install PWA
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installBtn.hidden = false;
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } finally {
      deferredInstallPrompt = null;
      installBtn.hidden = true;
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.hidden = true;
    showToast('KosKu berhasil di-install!');
  });

  // ==================== INISIALISASI ====================
  const today = getTodayLocalISO();
  incomeDateInput.value = today;
  expenseDateInput.value = today;
  quickDateInput.value = today;

  syncProfileFormValues();
  renderAll();
  navigateTo(currentPage, false);
})();
