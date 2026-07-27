# Script de Versionamento Particionado para o FluxoFinance (PWA)
$git = "C:\Users\vitor\git\cmd\git.exe"

Write-Host "🚀 Inicializando repositório Git..." -ForegroundColor Green
& $git init
& $git config user.name "VitorTavares2"
& $git config user.email "vitor.tavares@github.com"
& $git config init.defaultBranch main

Write-Host "🚀 Executando versionamento particionado em 5 commits semânticos..." -ForegroundColor Green

# Commit 1: PWA Config
& $git add manifest.json sw.js .gitignore
& $git commit -m "feat(init): estrutura base do PWA, manifest.json e service worker (sw.js)"
Write-Host "✅ Commit 1/5 concluído: Estrutura PWA" -ForegroundColor Cyan

# Commit 2: Estilos & Glassmorphism
& $git add index.css
& $git commit -m "feat(ui): interface visual responsiva, layout glassmorphism e estilos (index.css)"
Write-Host "✅ Commit 2/5 concluído: Estilos e Design System" -ForegroundColor Cyan

# Commit 3: Markup & Estrutura
& $git add index.html
& $git commit -m "feat(core): estrutura HTML semantica, modais, seletor de mes e navegacao (index.html)"
Write-Host "✅ Commit 3/5 concluído: Markup e Estrutura DOM" -ForegroundColor Cyan

# Commit 4: Lógica do App
& $git add app.js server.js
& $git commit -m "feat(logic): gestao de estado, lancamentos, devedores, saldos e exportacao JSON (app.js)"
Write-Host "✅ Commit 4/5 concluído: Lógica e Estado da Aplicação" -ForegroundColor Cyan

# Commit 5: Documentação & Deploy
& $git add README.md scripts/
& $git commit -m "docs(setup): documentacao do projeto, guia de deploy e scripts de integracao (README.md)"
Write-Host "✅ Commit 5/5 concluído: Documentação e Deploy" -ForegroundColor Cyan

Write-Host "🎉 Repositório inicializado com histórico particionado completo!" -ForegroundColor Yellow
