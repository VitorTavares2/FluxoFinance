# 📱 FluxoFinance — Gestão Financeira Pessoal & Sync Obsidian

Aplicativo Web / PWA de gestão financeira pessoal com controle de receitas, despesas, saldos conferidos, contas a receber (devedores) e exportação de logs automatizados em JSON para sincronização com o **Obsidian Vault**.

---

## 🌟 Funcionalidades

* **📅 Seletor de Mês & Projeção**: Navegação mensal com cálculo automático de Saldo Inicial, Saldo Realizado (Conferido) e Projeção Final.
* **💰 Controle de Transações**: Categorização de Entradas (Receitas) e Saídas (Despesas), com suporte a repetição recorrente.
* **🤝 Devedores & Contas a Receber**: Gestão dedicada de valores devidos por terceiros com datas registradas.
* **📄 Exportação de Log JSON para Obsidian**: Botão direto de exportação `fluxofinance_log_YYYY_MM.json` pronto para sincronização.
* **📱 Progressive Web App (PWA)**: Suporte para instalação direta no celular ("Adicionar à Tela de Início").

---

## 🚀 Como Executar Localmente

```bash
# Executar servidor local no projeto
npx serve -l 3000
```
Acesse `http://localhost:3000` no seu navegador.

---

## 🔒 Deploy no Vercel (Passo a Passo)

1. Faça o push deste repositório para o seu **GitHub**.
2. Acesse `https://vercel.com/new` e importe o repositório **FluxoFinance**.
3. O Vercel detectará automaticamente os arquivos estáticos e fará o deploy em segundos!
4. No celular, abra a URL gerada pelo Vercel e toque em **"Adicionar à Tela de Início"** para transformar em aplicativo executável.

---

## 📜 Histórico de Versionamento Particionado (Git)

Para aplicar o histórico de versionamento particionado em 5 commits semânticos atômicos na sua máquina:

```powershell
.\scripts\git-partitioned-commit.ps1
```
