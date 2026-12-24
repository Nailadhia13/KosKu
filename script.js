(() => {
  'use strict';

  const STORAGE_KEY = 'kosku_transactions_v1';

  const CATEGORY_ICONS = {
    'Makan & Minum':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v7a3 3 0 0 0 6 0V3"/><path d="M7 3v18"/><path d="M16 3c0 4 3 4 3 8v10"/><path d="M16 3v8"/></svg>',
    Transport:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5Z"/><circle cx="8.5" cy="17" r="1.5"/><circle cx="15.5" cy="17" r="1.5"/><path d="M5 12h14"/></svg>',
    'Kebutuhan Kos':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>',
    Hiburan:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="3"/><path d="M8 12.5h4"/><path d="M10 10.5v4"/><circle cx="15.5" cy="11.5" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13.5" r="0.8" fill="currentColor"/></svg>',
    'Uang Bulanan':
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor"/></svg>',
    Lainnya:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/></svg>',
  };

  const TRASH_ICON =
    '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></svg>';

  // Elemen DOM
  const totalBalanceEl = document.getElementById('total-balance');
  const balanceStatusEl = document.getElementById('balance-status');
  const totalIncomeEl = document.getElementById('total-income');
  const totalExpenseEl = document.getElementById('total-expense');

  const formEl = document.getElementById('transaction-form');
  const typeRadios = document.querySelectorAll('input[name="type"]');
  const titleInput = document.getElementById('title-input');
  const amountInput = document.getElementById('amount-input');
  const amountPreview = document.getElementById('amount-preview');
  const dateInput = document.getElementById('date-input');
  const categoryInput = document.getElementById('category-input');
  const formErrorEl = document.getElementById('form-error');
  const submitBtn = document.getElementById('submit-btn');
  const submitBtnLabel = submitBtn.querySelector('span');

  const filterButtons = document.querySelectorAll('.filter-btn');
  const transactionCountEl = document.getElementById('transaction-count');
  const transactionListEl = document.getElementById('transaction-list');
  const emptyStateEl = document.getElementById('empty-state');
  const emptyTitleEl = document.getElementById('empty-title');
  const emptyDescEl = document.getElementById('empty-desc');

  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toast-message');
  const toastUndoBtn = document.getElementById('toast-undo-btn');
  const installBtn = document.getElementById('install-btn');

  // State aplikasi
  let transactions = loadTransactions();
  let activeFilter = 'semua';
  let lastDeleted = null;
  let toastTimer = null;
  let deferredInstallPrompt = null;

  // Format angka menjadi Rupiah, contoh: Rp 50.000 atau -Rp 50.000
  function formatRupiah(amount) {
    const absValue = Math.round(Math.abs(amount));
    const formatted = absValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return amount < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
  }

  // Ambil tanggal hari ini sesuai zona waktu lokal (YYYY-MM-DD)
  function getTodayLocalISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Format tanggal YYYY-MM-DD menjadi label singkat Bahasa Indonesia
  function formatDateLabel(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
      return '-';
    }

    const today = getTodayLocalISO();
    if (isoDate === today) {
      return 'Hari ini';
    }

    const [year, month, day] = isoDate.split('-').map(Number);
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
    ];
    return `${day} ${months[month - 1]} ${year}`;
  }

  function generateId() {
    return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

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
      showToast('Gagal menyimpan data ke penyimpanan browser.');
    }
  }

  function getSelectedType() {
    const checked = document.querySelector('input[name="type"]:checked');
    return checked ? checked.value : 'pengeluaran';
  }

  function syncSubmitButtonStyle() {
    const type = getSelectedType();
    const isIncome = type === 'pemasukan';
    submitBtn.classList.toggle('is-income', isIncome);
    submitBtn.classList.toggle('is-expense', !isIncome);
    submitBtnLabel.textContent = isIncome ? 'Simpan Pemasukan' : 'Simpan Pengeluaran';
  }

  function showFormError(message) {
    formErrorEl.textContent = message;
    formErrorEl.hidden = false;
  }

  function clearFormError() {
    formErrorEl.textContent = '';
    formErrorEl.hidden = true;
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

  function updateSummary() {
    let income = 0;
    let expense = 0;

    for (const tx of transactions) {
      if (tx.type === 'pemasukan') {
        income += tx.amount;
      } else {
        expense += tx.amount;
      }
    }

    const balance = income - expense;

    totalBalanceEl.textContent = formatRupiah(balance);
    totalIncomeEl.textContent = formatRupiah(income);
    totalExpenseEl.textContent = formatRupiah(expense);

    totalBalanceEl.classList.toggle('is-negative', balance < 0);
    balanceStatusEl.classList.remove('is-positive', 'is-negative');

    if (balance > 0) {
      balanceStatusEl.textContent = 'Surplus';
      balanceStatusEl.classList.add('is-positive');
    } else if (balance < 0) {
      balanceStatusEl.textContent = 'Defisit';
      balanceStatusEl.classList.add('is-negative');
    } else {
      balanceStatusEl.textContent = 'Seimbang';
    }
  }

  function getFilteredSortedTransactions() {
    const filtered = transactions.filter((tx) => {
      if (activeFilter === 'semua') return true;
      return tx.type === activeFilter;
    });

    return filtered.sort((a, b) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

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

  function renderHistory() {
    const items = getFilteredSortedTransactions();
    transactionCountEl.textContent = String(items.length);

    transactionListEl.textContent = '';

    if (items.length === 0) {
      emptyStateEl.hidden = false;
      if (transactions.length === 0) {
        emptyTitleEl.textContent = 'Belum ada transaksi';
        emptyDescEl.textContent = 'Mulai catat pemasukan atau pengeluaran harianmu melalui form.';
      } else {
        const label = activeFilter === 'pemasukan' ? 'pemasukan' : 'pengeluaran';
        emptyTitleEl.textContent = `Belum ada ${label}`;
        emptyDescEl.textContent = `Tidak ditemukan transaksi dengan kategori jenis ${label}.`;
      }
      return;
    }

    emptyStateEl.hidden = true;
    const fragment = document.createDocumentFragment();
    for (const tx of items) {
      fragment.appendChild(createTransactionElement(tx));
    }
    transactionListEl.appendChild(fragment);
  }

  function render() {
    updateSummary();
    renderHistory();
  }

  function handleDelete(id) {
    const index = transactions.findIndex((tx) => tx.id === id);
    if (index === -1) return;

    const [removed] = transactions.splice(index, 1);
    lastDeleted = { item: removed, index };
    saveTransactions();
    render();
    showToast(`"${removed.title}" dihapus.`, true);
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearFormError();

    const type = getSelectedType();
    const title = titleInput.value.trim();
    const rawAmount = amountInput.value.trim();
    const amount = Number(rawAmount);
    const category = categoryInput.value;
    const date = dateInput.value || getTodayLocalISO();

    if (!title) {
      showFormError('Judul atau keterangan wajib diisi.');
      titleInput.focus();
      return;
    }

    if (!rawAmount || !Number.isFinite(amount) || amount <= 0) {
      showFormError('Masukkan jumlah nominal lebih dari 0.');
      amountInput.focus();
      return;
    }

    if (!date) {
      showFormError('Pilih tanggal transaksi.');
      dateInput.focus();
      return;
    }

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
    render();

    // Reset input utama, pertahankan tanggal hari ini & jenis terakhir
    titleInput.value = '';
    amountInput.value = '';
    amountPreview.textContent = '';
    dateInput.value = date;
    titleInput.focus();

    showToast(
      type === 'pemasukan'
        ? `Pemasukan ${formatRupiah(newTransaction.amount)} dicatat.`
        : `Pengeluaran ${formatRupiah(newTransaction.amount)} dicatat.`
    );
  }

  // Event Listeners
  typeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      syncSubmitButtonStyle();
      // Bantu pengguna memilih kategori yang umum saat berpindah jenis transaksi
      if (!radio.checked) return;
      if (radio.value === 'pemasukan' && categoryInput.value === 'Makan & Minum') {
        categoryInput.value = 'Uang Bulanan';
      } else if (radio.value === 'pengeluaran' && categoryInput.value === 'Uang Bulanan') {
        categoryInput.value = 'Makan & Minum';
      }
    });
  });

  amountInput.addEventListener('input', () => {
    const val = Number(amountInput.value);
    if (amountInput.value && Number.isFinite(val) && val > 0) {
      amountPreview.textContent = `= ${formatRupiah(val)}`;
    } else {
      amountPreview.textContent = '';
    }
  });

  formEl.addEventListener('submit', handleSubmit);

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.dataset.filter;
      if (!nextFilter || nextFilter === activeFilter) return;

      activeFilter = nextFilter;
      filterButtons.forEach((item) => {
        const isActive = item.dataset.filter === activeFilter;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });
      renderHistory();
    });
  });

  toastUndoBtn.addEventListener('click', () => {
    if (!lastDeleted) return;
    const { item, index } = lastDeleted;
    transactions.splice(Math.min(index, transactions.length), 0, item);
    lastDeleted = null;
    if (toastTimer) clearTimeout(toastTimer);
    toastEl.hidden = true;
    saveTransactions();
    render();
    showToast(`"${item.title}" dikembalikan.`);
  });

  // Dukungan tombol Install PWA jika browser mendukung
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

  // Inisialisasi awal
  dateInput.value = getTodayLocalISO();
  syncSubmitButtonStyle();
  render();
})();
