// FluxoFinance Core Application Script (Salary Category + Continuous Carryover Starting Balance)

const STORAGE_KEY = 'FLUXO_FINANCE_DATA_V1';

const CATEGORY_COLORS = {
  'Salário': '#4f46e5',
  'Vendas / Serviços': '#059669',
  'Alimentação': '#d97706',
  'Moradia': '#2563eb',
  'Transporte': '#7c3aed',
  'Estudos': '#db2777',
  'Lazer': '#0891b2',
  'Saúde': '#dc2626',
  'Assinaturas': '#4f46e5',
  'Outros': '#475569'
};

const CATEGORY_SVG_ICONS = {
  'Salário': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>`,
  'Vendas / Serviços': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  'Alimentação': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  'Moradia': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'Transporte': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="22" height="13" rx="2"/><line x1="7" y1="21" x2="7" y2="16"/><line x1="17" y1="21" x2="17" y2="16"/></svg>`,
  'Estudos': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  'Lazer': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  'Saúde': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  'Assinaturas': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  'Outros': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>`
};

const DEFAULT_INCOME_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`;
const DEFAULT_EXPENSE_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>`;
const DEBTOR_USER_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

// Register Service Worker for Offline PWA Support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('[PWA] Service Worker registered:', reg.scope))
      .catch(err => console.error('[PWA] Service Worker registration failed:', err));
  });
}

// State
let state = {
  currentDate: new Date(),
  initialBalance: 0.00,
  transactions: [],
  debtors: [],
  activeTab: 'tab-dashboard',
  currentFilter: 'all',
  txTypeToggle: 'expense'
};

function getInitialSampleData() {
  const now = new Date();
  const year = now.getFullYear();
  const monthStr = String(now.getMonth() + 1).padStart(2, '0');

  return {
    initialBalance: 2000.00,
    transactions: [
      {
        id: 'tx-1',
        type: 'income',
        description: 'Salário Mensal',
        amount: 4500.00,
        date: `${year}-${monthStr}-05`,
        category: 'Salário',
        status: 'verified',
        recurring: true
      },
      {
        id: 'tx-2',
        type: 'expense',
        description: 'Aluguel do Apê',
        amount: 1400.00,
        date: `${year}-${monthStr}-10`,
        category: 'Moradia',
        status: 'verified',
        recurring: true
      },
      {
        id: 'tx-3',
        type: 'expense',
        description: 'Supermercado Mensal',
        amount: 680.50,
        date: `${year}-${monthStr}-12`,
        category: 'Alimentação',
        status: 'verified',
        recurring: false
      },
      {
        id: 'tx-4',
        type: 'expense',
        description: 'Internet Fibra 500MB',
        amount: 120.00,
        date: `${year}-${monthStr}-15`,
        category: 'Assinaturas',
        status: 'pending',
        recurring: true
      },
      {
        id: 'tx-5',
        type: 'expense',
        description: 'Mensalidade Faculdade BCC',
        amount: 750.00,
        date: `${year}-${monthStr}-20`,
        category: 'Estudos',
        status: 'pending',
        recurring: true
      }
    ],
    debtors: [
      {
        id: 'debtor-1',
        name: 'Lucas Ferreira',
        description: 'Venda do Computador Antigo',
        amount: 850.00,
        date: `${year}-${monthStr}-25`,
        status: 'pending'
      },
      {
        id: 'debtor-2',
        name: 'Marcos Silva',
        description: 'Empréstimo PIX',
        amount: 150.00,
        date: `${year}-${monthStr}-18`,
        status: 'pending'
      }
    ]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.initialBalance = parsed.initialBalance || 0.00;
      state.transactions = parsed.transactions || [];
      state.debtors = parsed.debtors || [];
    } else {
      const sample = getInitialSampleData();
      state.initialBalance = sample.initialBalance;
      state.transactions = sample.transactions;
      state.debtors = sample.debtors;
      saveState();
    }
  } catch (e) {
    console.error('Error loading state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      initialBalance: state.initialBalance,
      transactions: state.transactions,
      debtors: state.debtors
    }));
  } catch (e) {
    console.error('Error saving state:', e);
  }
}

function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);
}

function formatDateBR(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function getMonthYearLabel(dateObj) {
  const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  return `${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function changeMonth(delta) {
  state.currentDate.setMonth(state.currentDate.getMonth() + delta);
  processRecurringTransactions();
  renderAll();
}

function setTodayMonth() {
  state.currentDate = new Date();
  processRecurringTransactions();
  renderAll();
}

function processRecurringTransactions() {
  const targetYear = state.currentDate.getFullYear();
  const targetMonth = state.currentDate.getMonth();

  const recurringBase = state.transactions.filter(t => t.recurring);

  recurringBase.forEach(item => {
    const itemDate = new Date(item.date + 'T00:00:00');
    const existsInTargetMonth = state.transactions.some(t => {
      const d = new Date(t.date + 'T00:00:00');
      return t.description === item.description &&
             d.getFullYear() === targetYear &&
             d.getMonth() === targetMonth;
    });

    if (!existsInTargetMonth) {
      const targetDay = String(itemDate.getDate()).padStart(2, '0');
      const targetMonthStr = String(targetMonth + 1).padStart(2, '0');
      const newDateStr = `${targetYear}-${targetMonthStr}-${targetDay}`;

      state.transactions.push({
        id: 'tx-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
        type: item.type,
        description: item.description,
        amount: item.amount,
        date: newDateStr,
        category: item.category,
        status: 'pending',
        recurring: true
      });
    }
  });
  saveState();
}

function renderAll() {
  renderMonthHeader();
  renderSummaryCards();
  renderAlertBanner();
  renderTransactionList();
  renderDebtorsSummary();
  renderDebtorsFullList();
  renderAnalyticsChart();
  triggerNotificationsCheck();
}

function renderMonthHeader() {
  document.getElementById('display-month-year').textContent = getMonthYearLabel(state.currentDate);
}

function getCurrentMonthTransactions() {
  const targetYear = state.currentDate.getFullYear();
  const targetMonth = state.currentDate.getMonth();

  return state.transactions.filter(t => {
    const d = new Date(t.date + 'T00:00:00');
    return d.getFullYear() === targetYear && d.getMonth() === targetMonth;
  });
}

// Continuous Carryover Balance Calculation
function calculateCarryoverBalances() {
  const currentYear = state.currentDate.getFullYear();
  const currentMonth = state.currentDate.getMonth();
  const firstDayCurrentMonth = new Date(currentYear, currentMonth, 1);

  let carryoverRealized = state.initialBalance;
  let carryoverProjected = state.initialBalance;

  state.transactions.forEach(t => {
    const d = new Date(t.date + 'T00:00:00');
    if (d < firstDayCurrentMonth) {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'income') {
        carryoverProjected += amt;
        if (t.status === 'verified') carryoverRealized += amt;
      } else {
        carryoverProjected -= amt;
        if (t.status === 'verified') carryoverRealized -= amt;
      }
    }
  });

  return { carryoverRealized, carryoverProjected };
}

function renderSummaryCards() {
  const currentTxs = getCurrentMonthTransactions();
  const { carryoverRealized, carryoverProjected } = calculateCarryoverBalances();

  let monthIncome = 0;
  let monthExpense = 0;
  let monthRealizedNet = 0;
  let monthProjectedNet = 0;

  currentTxs.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'income') {
      monthIncome += amt;
      monthProjectedNet += amt;
      if (t.status === 'verified') monthRealizedNet += amt;
    } else {
      monthExpense += amt;
      monthProjectedNet -= amt;
      if (t.status === 'verified') monthRealizedNet -= amt;
    }
  });

  const finalRealizedBalance = carryoverRealized + monthRealizedNet;
  const finalProjectedBalance = carryoverProjected + monthProjectedNet;

  document.getElementById('val-start-balance').textContent = formatBRL(carryoverRealized);
  document.getElementById('val-income').textContent = formatBRL(monthIncome);
  document.getElementById('val-expense').textContent = formatBRL(monthExpense);
  document.getElementById('val-balance-realized').textContent = formatBRL(finalRealizedBalance);
  document.getElementById('val-balance-diff').textContent = `Projeção Final Acumulada: ${formatBRL(finalProjectedBalance)}`;

  const maxVal = Math.max(monthIncome, monthExpense, 1);
  document.getElementById('bar-income').style.width = `${Math.min((monthIncome / maxVal) * 100, 100)}%`;
  document.getElementById('bar-expense').style.width = `${Math.min((monthExpense / maxVal) * 100, 100)}%`;

  const inputBase = document.getElementById('input-base-balance');
  if (inputBase) inputBase.value = state.initialBalance;
}

function renderAlertBanner() {
  const banner = document.getElementById('alert-banner');
  const alertMsg = document.getElementById('alert-message');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const pendingTxs = state.transactions.filter(t => {
    if (t.status !== 'pending') return false;
    const d = new Date(t.date + 'T00:00:00');
    const diffDays = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  });

  const pendingDebtors = state.debtors.filter(d => d.status === 'pending');

  if (pendingTxs.length > 0 || pendingDebtors.length > 0) {
    banner.classList.remove('hidden');
    alertMsg.textContent = `Atenção: ${pendingTxs.length} conta(s) a vencer nos próximos dias e ${pendingDebtors.length} cobrança(s) pendente(s)!`;
  } else {
    banner.classList.add('hidden');
  }
}

function triggerNotificationsCheck() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const pendingTxs = state.transactions.filter(t => {
      if (t.status !== 'pending') return false;
      const d = new Date(t.date + 'T00:00:00');
      const diffDays = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 2;
    });

    if (pendingTxs.length > 0) {
      new Notification("FluxoFinance — Lembrete de Vencimento", {
        body: `Você tem ${pendingTxs.length} lançamento(s) prestes a vencer nos próximos dias.`,
        icon: './manifest.json'
      });
    }
  }
}

function renderTransactionList() {
  const container = document.getElementById('tx-list');
  container.innerHTML = '';

  let txs = getCurrentMonthTransactions();

  if (state.currentFilter === 'pending') {
    txs = txs.filter(t => t.status === 'pending');
  } else if (state.currentFilter === 'verified') {
    txs = txs.filter(t => t.status === 'verified');
  }

  txs.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (txs.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 30px 10px;">
        <p style="margin-top: 8px;">Nenhum lançamento encontrado para este período.</p>
      </div>
    `;
    return;
  }

  txs.forEach(t => {
    const isIncome = t.type === 'income';
    const isVerified = t.status === 'verified';

    const item = document.createElement('div');
    item.className = 'tx-item';
    item.onclick = () => openTxModal(t);

    const iconSvg = CATEGORY_SVG_ICONS[t.category] || (isIncome ? DEFAULT_INCOME_ICON : DEFAULT_EXPENSE_ICON);

    item.innerHTML = `
      <div class="tx-left">
        <div class="tx-icon-box">${iconSvg}</div>
        <div class="tx-details">
          <span class="tx-title">${escapeHTML(t.description)}</span>
          <div class="tx-meta">
            <span>${formatDateBR(t.date)}</span>
            <span>• ${t.category}</span>
            ${t.recurring ? '<span>• Recorrente</span>' : ''}
          </div>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${isIncome ? 'amount-income' : 'amount-expense'}">
          ${isIncome ? '+' : '-'} ${formatBRL(t.amount)}
        </span>
        <button class="badge-status-pill ${isVerified ? 'badge-verified' : 'badge-pending'}" 
              onclick="event.stopPropagation(); toggleTxStatus('${t.id}')">
          ${isVerified ? 'Conferido' : 'Pendente'}
        </button>
      </div>
    `;

    container.appendChild(item);
  });
}

function toggleTxStatus(txId) {
  const tx = state.transactions.find(t => t.id === txId);
  if (tx) {
    tx.status = tx.status === 'verified' ? 'pending' : 'verified';
    saveState();
    renderAll();
  }
}

function renderDebtorsSummary() {
  const container = document.getElementById('debtors-summary-list');
  container.innerHTML = '';

  const pendingDebtors = state.debtors.filter(d => d.status === 'pending');

  if (pendingDebtors.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 15px;">
        <p style="font-size: 13px;">Nenhuma cobrança pendente!</p>
      </div>
    `;
    return;
  }

  pendingDebtors.slice(0, 3).forEach(d => {
    const item = document.createElement('div');
    item.className = 'debtor-item';
    item.onclick = () => openDebtorModal(d);

    item.innerHTML = `
      <div class="debtor-left">
        <div class="tx-icon-box">${DEBTOR_USER_ICON}</div>
        <div class="tx-details">
          <span class="tx-title">${escapeHTML(d.name)}</span>
          <span class="tx-meta">${escapeHTML(d.description)} (Cobrar: ${formatDateBR(d.date)})</span>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount amount-income">${formatBRL(d.amount)}</span>
        <button class="badge-status-pill badge-pending" onclick="event.stopPropagation(); confirmDebtorPayment('${d.id}')">
          Cobrar / Recebido
        </button>
      </div>
    `;
    container.appendChild(item);
  });
}

function renderDebtorsFullList() {
  const container = document.getElementById('debtors-full-list');
  container.innerHTML = '';

  let totalPending = 0;
  let count = 0;

  state.debtors.forEach(d => {
    if (d.status === 'pending') {
      totalPending += parseFloat(d.amount) || 0;
      count++;
    }

    const isPaid = d.status === 'paid';

    const item = document.createElement('div');
    item.className = 'debtor-item';
    item.onclick = () => openDebtorModal(d);

    item.innerHTML = `
      <div class="debtor-left">
        <div class="tx-icon-box">${DEBTOR_USER_ICON}</div>
        <div class="tx-details">
          <span class="tx-title">${escapeHTML(d.name)}</span>
          <span class="tx-meta">${escapeHTML(d.description)} — Data: ${formatDateBR(d.date)}</span>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${isPaid ? '' : 'amount-income'}">${formatBRL(d.amount)}</span>
        <button class="badge-status-pill ${isPaid ? 'badge-verified' : 'badge-pending'}"
              onclick="event.stopPropagation(); confirmDebtorPayment('${d.id}')">
          ${isPaid ? 'Recebido' : 'Cobrar / Receber'}
        </button>
      </div>
    `;
    container.appendChild(item);
  });

  document.getElementById('debtor-total-pending').textContent = formatBRL(totalPending);
  document.getElementById('debtor-count').textContent = `${count} pessoa(s)`;
}

function confirmDebtorPayment(debtorId) {
  const debtor = state.debtors.find(d => d.id === debtorId);
  if (!debtor) return;

  if (debtor.status === 'pending') {
    if (confirm(`Confirmar recebimento de ${formatBRL(debtor.amount)} de ${debtor.name}? Isso criará uma entrada no mês!`)) {
      debtor.status = 'paid';
      
      const today = new Date().toISOString().split('T')[0];
      state.transactions.push({
        id: 'tx-' + Date.now(),
        type: 'income',
        description: `Recebimento de ${debtor.name} (${debtor.description})`,
        amount: debtor.amount,
        date: today,
        category: 'Vendas / Serviços',
        status: 'verified',
        recurring: false
      });

      saveState();
      renderAll();
    }
  } else {
    debtor.status = 'pending';
    saveState();
    renderAll();
  }
}

function renderAnalyticsChart() {
  const canvas = document.getElementById('category-chart');
  const legend = document.getElementById('category-legend');
  if (!canvas || !legend) return;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const currentTxs = getCurrentMonthTransactions().filter(t => t.type === 'expense');

  if (currentTxs.length === 0) {
    legend.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Sem gastos no mês selecionado.</p>';
    return;
  }

  const catTotals = {};
  let totalExpenses = 0;

  currentTxs.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    catTotals[t.category] = (catTotals[t.category] || 0) + amt;
    totalExpenses += amt;
  });

  let startAngle = 0;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const outerRadius = 110;
  const innerRadius = 65;

  legend.innerHTML = '';

  Object.keys(catTotals).forEach(cat => {
    const amt = catTotals[cat];
    const sliceAngle = (amt / totalExpenses) * 2 * Math.PI;
    const color = CATEGORY_COLORS[cat] || '#64748b';

    ctx.beginPath();
    ctx.arc(centerX, centerY, outerRadius, startAngle, startAngle + sliceAngle);
    ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();

    startAngle += sliceAngle;

    const percent = Math.round((amt / totalExpenses) * 100);
    const row = document.createElement('div');
    row.className = 'legend-item';
    row.innerHTML = `
      <div class="legend-left">
        <span class="legend-color" style="background: ${color};"></span>
        <span>${cat} (${percent}%)</span>
      </div>
      <span style="font-weight: 600;">${formatBRL(amt)}</span>
    `;
    legend.appendChild(row);
  });
}

function openTxModal(tx = null) {
  const modal = document.getElementById('modal-tx');
  const form = document.getElementById('form-tx');
  const btnDelete = document.getElementById('btn-delete-tx');
  const title = document.getElementById('modal-tx-title');

  form.reset();

  if (tx) {
    title.textContent = 'Editar Lançamento';
    document.getElementById('tx-id').value = tx.id;
    document.getElementById('tx-description').value = tx.description;
    document.getElementById('tx-amount').value = tx.amount;
    document.getElementById('tx-date').value = tx.date;
    document.getElementById('tx-category').value = tx.category;
    document.getElementById('tx-status').value = tx.status;
    document.getElementById('tx-recurring').checked = tx.recurring || false;

    setTxTypeToggle(tx.type);
    btnDelete.classList.remove('hidden');
  } else {
    title.textContent = 'Novo Lançamento';
    document.getElementById('tx-id').value = '';
    document.getElementById('tx-date').value = new Date().toISOString().split('T')[0];
    setTxTypeToggle('expense');
    btnDelete.classList.add('hidden');
  }

  modal.classList.remove('hidden');
}

function closeTxModal() {
  document.getElementById('modal-tx').classList.add('hidden');
}

function setTxTypeToggle(type) {
  state.txTypeToggle = type;
  document.querySelectorAll('.btn-toggle').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.type === type);
  });
}

function openDebtorModal(debtor = null) {
  const modal = document.getElementById('modal-debtor');
  const form = document.getElementById('form-debtor');
  const btnDelete = document.getElementById('btn-delete-debtor');
  const title = document.getElementById('modal-debtor-title');

  form.reset();

  if (debtor) {
    title.textContent = 'Editar Devedor';
    document.getElementById('debtor-id').value = debtor.id;
    document.getElementById('debtor-name').value = debtor.name;
    document.getElementById('debtor-description').value = debtor.description;
    document.getElementById('debtor-amount').value = debtor.amount;
    document.getElementById('debtor-date').value = debtor.date;
    btnDelete.classList.remove('hidden');
  } else {
    title.textContent = 'Novo Devedor / Cobrança';
    document.getElementById('debtor-id').value = '';
    document.getElementById('debtor-date').value = new Date().toISOString().split('T')[0];
    btnDelete.classList.add('hidden');
  }

  modal.classList.remove('hidden');
}

function closeDebtorModal() {
  document.getElementById('modal-debtor').classList.add('hidden');
}

async function exportMonthlyJSONLog() {
  const currentYear = state.currentDate.getFullYear();
  const currentMonth = state.currentDate.getMonth();
  const monthLabel = getMonthYearLabel(state.currentDate);
  const monthStr = String(currentMonth + 1).padStart(2, '0');

  const monthTxs = getCurrentMonthTransactions();
  const { carryoverRealized, carryoverProjected } = calculateCarryoverBalances();

  let totalIncome = 0;
  let totalExpense = 0;
  let verifiedIncome = 0;
  let verifiedExpense = 0;

  monthTxs.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'income') {
      totalIncome += amt;
      if (t.status === 'verified') verifiedIncome += amt;
    } else {
      totalExpense += amt;
      if (t.status === 'verified') verifiedExpense += amt;
    }
  });

  const activeDebtors = state.debtors.map(d => ({
    name: d.name,
    description: d.description,
    amount: d.amount,
    date: d.date,
    status: d.status
  }));

  const logPayload = {
    appName: "FluxoFinance",
    logType: "MonthlyFinancialLog",
    exportDate: new Date().toISOString(),
    period: {
      year: currentYear,
      month: currentMonth + 1,
      label: monthLabel
    },
    summary: {
      startingBalance: carryoverRealized,
      totalIncome,
      totalExpense,
      realizedBalance: carryoverRealized + (verifiedIncome - verifiedExpense),
      projectedBalance: carryoverProjected + (totalIncome - totalExpense),
      verifiedIncome,
      verifiedExpense,
      pendingCount: monthTxs.filter(t => t.status === 'pending').length
    },
    transactions: monthTxs.map(t => ({
      id: t.id,
      type: t.type,
      description: t.description,
      amount: t.amount,
      date: t.date,
      category: t.category,
      status: t.status,
      recurring: t.recurring
    })),
    debtors: activeDebtors
  };

  const filename = `fluxofinance_log_${currentYear}_${monthStr}.json`;
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logPayload, null, 2));
  
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", filename);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();

  let syncedToObsidian = false;
  try {
    const response = await fetch('/api/sync-log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(logPayload)
    });
    if (response.ok) {
      const resData = await response.json();
      if (resData.success) syncedToObsidian = true;
    }
  } catch (err) {
    console.log('[AutoSync] Server not reachable over Wi-Fi, saved offline only.');
  }

  if (syncedToObsidian) {
    alert(`Log do mês de ${monthLabel} exportado!\n\n✅ SINCRONIZADO AUTOMATICAMENTE com o Obsidian no seu computador!\nVocê pode entrar no chat e pedir para "dar um refresh do mês".`);
  } else {
    alert(`Log do mês de ${monthLabel} salvo como "${filename}" no seu aparelho.\n(Sem conexão direta com o PC no momento)`);
  }
}

function exportBackupJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `FluxoFinance_FullBackup_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

function importBackupJSON(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const parsed = JSON.parse(event.target.result);
      if (parsed.transactions || parsed.debtors) {
        state.initialBalance = parsed.initialBalance || 0.00;
        state.transactions = parsed.transactions || [];
        state.debtors = parsed.debtors || [];
        saveState();
        renderAll();
        alert('Backup importado com sucesso!');
      } else {
        alert('Arquivo de backup inválido.');
      }
    } catch (err) {
      alert('Erro ao carregar o arquivo JSON.');
    }
  };
  reader.readAsText(file);
}

function resetAllData() {
  if (confirm('Tem certeza de que deseja apagar TODOS os lançamentos e devedores? Esta ação não pode ser desfeita.')) {
    state.initialBalance = 0.00;
    state.transactions = [];
    state.debtors = [];
    saveState();
    renderAll();
  }
}

function escapeHTML(str) {
  return (str || '').replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

function initEventListeners() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-page').forEach(page => page.classList.add('hidden'));

      btn.classList.add('active');
      const targetTab = btn.dataset.tab;
      document.getElementById(targetTab).classList.remove('hidden');
      state.activeTab = targetTab;

      if (targetTab === 'tab-analytics') renderAnalyticsChart();
    });
  });

  document.getElementById('prev-month').addEventListener('click', () => changeMonth(-1));
  document.getElementById('next-month').addEventListener('click', () => changeMonth(1));
  document.getElementById('btn-today').addEventListener('click', () => setTodayMonth());

  const btnEditBalance = document.getElementById('btn-edit-initial-balance');
  if (btnEditBalance) {
    btnEditBalance.addEventListener('click', () => {
      const val = prompt('Informe o Saldo Inicial Base da Conta (R$):', state.initialBalance);
      if (val !== null) {
        const num = parseFloat(val);
        if (!isNaN(num)) {
          state.initialBalance = num;
          saveState();
          renderAll();
        }
      }
    });
  }

  const btnSaveBase = document.getElementById('btn-save-base-balance');
  if (btnSaveBase) {
    btnSaveBase.addEventListener('click', () => {
      const val = document.getElementById('input-base-balance').value;
      const num = parseFloat(val);
      if (!isNaN(num)) {
        state.initialBalance = num;
        saveState();
        renderAll();
        alert('Saldo inicial salvo com sucesso!');
      }
    });
  }

  document.querySelectorAll('.btn-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentFilter = btn.dataset.filter;
      renderTransactionList();
    });
  });

  document.getElementById('btn-open-tx-modal').addEventListener('click', () => openTxModal());
  document.getElementById('btn-open-debtor-modal').addEventListener('click', () => openDebtorModal());
  document.getElementById('fab-add').addEventListener('click', () => openTxModal());
  document.getElementById('btn-view-all-debtors').addEventListener('click', () => {
    document.querySelector('[data-tab="tab-debtors"]').click();
  });

  document.getElementById('btn-add-debtor').addEventListener('click', () => openDebtorModal());

  document.getElementById('btn-export-month-json').addEventListener('click', exportMonthlyJSONLog);
  document.getElementById('btn-export-month-json-settings').addEventListener('click', exportMonthlyJSONLog);

  document.getElementById('btn-close-tx-modal').addEventListener('click', closeTxModal);
  document.getElementById('btn-close-debtor-modal').addEventListener('click', closeDebtorModal);
  document.getElementById('btn-dismiss-alert').addEventListener('click', () => {
    document.getElementById('alert-banner').classList.add('hidden');
  });

  document.querySelectorAll('.btn-toggle').forEach(btn => {
    btn.addEventListener('click', () => setTxTypeToggle(btn.dataset.type));
  });

  document.getElementById('form-tx').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('tx-id').value;
    const description = document.getElementById('tx-description').value;
    const amount = parseFloat(document.getElementById('tx-amount').value);
    const date = document.getElementById('tx-date').value;
    const category = document.getElementById('tx-category').value;
    const status = document.getElementById('tx-status').value;
    const recurring = document.getElementById('tx-recurring').checked;

    if (id) {
      const idx = state.transactions.findIndex(t => t.id === id);
      if (idx !== -1) {
        state.transactions[idx] = { ...state.transactions[idx], type: state.txTypeToggle, description, amount, date, category, status, recurring };
      }
    } else {
      state.transactions.push({
        id: 'tx-' + Date.now(),
        type: state.txTypeToggle,
        description,
        amount,
        date,
        category,
        status,
        recurring
      });
    }

    saveState();
    closeTxModal();
    renderAll();
  });

  document.getElementById('btn-delete-tx').addEventListener('click', () => {
    const id = document.getElementById('tx-id').value;
    if (id && confirm('Deseja realmente excluir este lançamento?')) {
      state.transactions = state.transactions.filter(t => t.id !== id);
      saveState();
      closeTxModal();
      renderAll();
    }
  });

  document.getElementById('form-debtor').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('debtor-id').value;
    const name = document.getElementById('debtor-name').value;
    const description = document.getElementById('debtor-description').value;
    const amount = parseFloat(document.getElementById('debtor-amount').value);
    const date = document.getElementById('debtor-date').value;

    if (id) {
      const idx = state.debtors.findIndex(d => d.id === id);
      if (idx !== -1) {
        state.debtors[idx] = { ...state.debtors[idx], name, description, amount, date };
      }
    } else {
      state.debtors.push({
        id: 'debtor-' + Date.now(),
        name,
        description,
        amount,
        date,
        status: 'pending'
      });
    }

    saveState();
    closeDebtorModal();
    renderAll();
  });

  document.getElementById('btn-delete-debtor').addEventListener('click', () => {
    const id = document.getElementById('debtor-id').value;
    if (id && confirm('Deseja excluir este devedor?')) {
      state.debtors = state.debtors.filter(d => d.id !== id);
      saveState();
      closeDebtorModal();
      renderAll();
    }
  });

  document.getElementById('btn-export-json').addEventListener('click', exportBackupJSON);
  document.getElementById('import-json-file').addEventListener('change', importBackupJSON);
  document.getElementById('btn-reset-data').addEventListener('click', resetAllData);
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initEventListeners();
  renderAll();
});
