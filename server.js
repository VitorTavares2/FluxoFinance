const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5050;
const PUBLIC_DIR = __dirname;
const OBSIDIAN_VAULT_REPORTS = 'C:\\Users\\vitor\\Documents\\Vitor\\20_Areas\\22_Personal_Finance\\Relatorios_Mensais';
const OBSIDIAN_SYSTEM_LOGS = 'C:\\Users\\vitor\\Documents\\Vitor\\_system\\logs.md';

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  // CORS Headers for local Wi-Fi mobile devices
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Endpoint: Auto-Sync Monthly Log to Obsidian Vault
  if (req.method === 'POST' && req.url === '/api/sync-log') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const year = payload.period.year;
        const month = String(payload.period.month).padStart(2, '0');
        const monthLabel = payload.period.label || `${month}/${year}`;

        if (!fs.existsSync(OBSIDIAN_VAULT_REPORTS)) {
          fs.mkdirSync(OBSIDIAN_VAULT_REPORTS, { recursive: true });
        }

        // 1. Save raw JSON log
        const jsonFilename = `fluxofinance_log_${year}_${month}.json`;
        const jsonPath = path.join(OBSIDIAN_VAULT_REPORTS, jsonFilename);
        fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2), 'utf-8');

        // 2. Generate Markdown Report for Obsidian
        const mdFilename = `Relatorio_${year}_${month}.md`;
        const mdPath = path.join(OBSIDIAN_VAULT_REPORTS, mdFilename);

        const summary = payload.summary || {};
        const transactions = payload.transactions || [];
        const debtors = payload.debtors || [];

        const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

        let txTableRows = transactions.map(t => 
          `| ${t.date} | ${t.type === 'income' ? '💰 Entrada' : '💸 Saída'} | ${t.description} | ${t.category} | ${formatCurrency(t.amount)} | ${t.status === 'verified' ? '🟢 Conferido' : '🟡 Pendente'} |`
        ).join('\n');

        let debtorRows = debtors.map(d =>
          `| ${d.name} | ${d.description} | ${formatCurrency(d.amount)} | ${d.date} | ${d.status === 'paid' ? '🟢 Recebido' : '🟡 Pendente'} |`
        ).join('\n');

        const mdContent = `---
tags:
  - relatorio-financeiro
  - financas
  - bcc
type: report
period: ${year}-${month}
updated: ${new Date().toISOString().split('T')[0]}
---

# 📊 Relatório Financeiro — ${monthLabel}

Relatório mensal sincronizado automaticamente pelo aplicativo **FluxoFinance**.

---

## 📈 Resumo do Mês
- **Total de Entradas:** ${formatCurrency(summary.totalIncome)}
- **Total de Saídas:** ${formatCurrency(summary.totalExpense)}
- **Saldo Conferido (Realizado):** ${formatCurrency(summary.realizedBalance)}
- **Projeção Final de Caixa:** ${formatCurrency(summary.projectedBalance)}
- **Lançamentos Pendentes:** ${summary.pendingCount || 0} item(ns)

---

## 📋 Lista de Lançamentos
| Data | Tipo | Descrição | Categoria | Valor | Status |
| :---: | :---: | :--- | :--- | :---: | :---: |
${txTableRows || '| — | — | Nenhum lançamento registrado | — | — | — |'}

---

## 🤝 Devedores & Contas a Receber
| Nome | Descrição | Valor Devido | Data Prevista | Status |
| :--- | :--- | :---: | :---: | :---: |
${debtorRows || '| — | Nenhuma cobrança pendente | — | — | — |'}

---
- **Voltar ao MOC de Finanças:** [[MOC_Financas]]
- **Voltar ao Hub Master:** [[00_MASTER_INDEX]]
`;

        fs.writeFileSync(mdPath, mdContent, 'utf-8');

        // 3. Append to system logs
        const logLine = `- ${new Date().toISOString()} - Sincronizado log financeiro de ${monthLabel} (${jsonFilename} e ${mdFilename})\n`;
        if (fs.existsSync(path.dirname(OBSIDIAN_SYSTEM_LOGS))) {
          fs.appendFileSync(OBSIDIAN_SYSTEM_LOGS, logLine, 'utf-8');
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ success: true, message: `Log de ${monthLabel} salvo com sucesso no Obsidian!` }));
      } catch (err) {
        console.error('Error handling sync-log:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // Static File Serving
  let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.end('<h1>404 - Not Found</h1>');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`FluxoFinance Web App running at http://localhost:${PORT}`);
});
