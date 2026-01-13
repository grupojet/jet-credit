# 🚀 Grupo Jet - Análise de Crédito

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-blue?logo=github)](https://pages.github.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Online-success)](https://seu-usuario.github.io/grupo-jet-credit)

> Plataforma profissional de análise e negociação de crédito com cálculo automático de parcelamento ideal

## 🌐 Demo Online

**Acesse:** https://seu-usuario.github.io/grupo-jet-credit

(Substitua `seu-usuario` pelo seu nome de usuário do GitHub)

## ✨ Funcionalidades

- 📊 **Import de Planilhas** - Excel (.xlsx, .xls) e CSV
- 📈 **Dashboard Interativo** - Métricas em tempo real
- 🔍 **Análise por Credor** - Classificação automática de risco
- 💡 **Cálculo Inteligente** - Parcelamento ideal baseado em risco
- 📄 **Propostas Profissionais** - Geração automática de PDFs
- 📱 **100% Responsivo** - Funciona em todos os dispositivos

## 🚀 Deploy no GitHub Pages

### Método 1: Via Upload (Mais Fácil)

1. **Criar Repositório**
   - Acesse: https://github.com/new
   - Nome: `grupo-jet-credit`
   - Tipo: Public
   - Click "Create repository"

2. **Upload dos Arquivos**
   - Click "uploading an existing file"
   - Arraste os arquivos:
     - `index.html`
     - `app.js`
     - `README.md`
   - Click "Commit changes"

3. **Ativar GitHub Pages**
   - Vá em "Settings" (⚙️)
   - Menu lateral: "Pages"
   - Source: `main` branch
   - Folder: `/ (root)`
   - Click "Save"

4. **Aguardar Deploy**
   - ⏰ 2-5 minutos
   - ✅ Site online!

### Método 2: Via Git (Profissional)

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/grupo-jet-credit.git
cd grupo-jet-credit

# 2. Adicione os arquivos
cp path/to/index.html .
cp path/to/app.js .
cp path/to/README.md .

# 3. Commit e Push
git add .
git commit -m "Initial commit: Plataforma Grupo Jet"
git push origin main

# 4. Ativar GitHub Pages nas configurações do repositório
```

## 📁 Estrutura de Arquivos

```
grupo-jet-credit/
├── index.html          # Página principal (18 KB)
├── app.js             # JavaScript otimizado (24 KB)
└── README.md          # Este arquivo
```

## 🎨 Identidade Visual

- **Laranja Grupo Jet:** `#F16D29`
- **Cinza Corporativo:** `#4D4D4D`
- Logo integrado via CDN
- Design responsivo e moderno

## 💻 Tecnologias

- HTML5
- CSS3 (Bootstrap 5)
- JavaScript ES6+
- Chart.js (gráficos)
- SheetJS (planilhas)
- jsPDF (geração PDF)

## 📊 Formato da Planilha

| Nome do Credor | Valor em Atraso (R$) | Valor a Vencer (R$) | Prazo Médio (dias) | Taxa de Juros (%) |
|----------------|---------------------|---------------------|-------------------|-------------------|
| Fornecedor A   | 85000               | 45000               | 90                | 2.5               |
| Fornecedor B   | 45000               | 30000               | 60                | 2.0               |

**Observações:**
- Primeira linha = cabeçalho
- Valores sem símbolos de moeda
- Taxa em % (ex: 2.5)

## 🔧 Desenvolvimento Local

```bash
# Servidor HTTP simples
python3 -m http.server 8080

# Ou com Node.js
npx http-server -p 8080

# Acessar
open http://localhost:8080
```

## 📱 Compatibilidade

- ✅ Chrome / Edge / Brave
- ✅ Firefox
- ✅ Safari (Mac / iOS)
- ✅ Mobile (Android / iOS)

## 🔐 Segurança

- ✅ Processamento 100% local
- ✅ Nenhum dado enviado para servidor
- ✅ HTTPS automático (GitHub Pages)
- ✅ CDNs com SRI (Subresource Integrity)

## 🎯 Lógica de Negociação

### Classificação de Risco

| Status | % em Atraso | Desconto | Parcelas |
|--------|------------|----------|----------|
| 🔴 Crítico | >70% | 15% | 6-18x |
| 🟡 Alerta | 40-70% | 10% | 6-18x |
| 🟢 Normal | <40% | 5% | 6-18x |

### Cálculo de Parcelamento

- **Entrada:** 20% do valor negociado
- **Parcelas:** 
  - Até R$ 30k: 6x
  - R$ 30k - R$ 100k: 12x
  - Acima R$ 100k: 18x
- **Juros:** Taxa customizável

## 📄 Licença

MIT License - © 2026 Grupo Jet

## 📞 Suporte

Para dúvidas ou sugestões:
- 📧 Email: contato@grupojet.com.br
- 🌐 Website: https://grupojet.com.br

---

**Desenvolvido exclusivamente para o Grupo Jet**

*Versão GitHub Pages - Janeiro 2026*