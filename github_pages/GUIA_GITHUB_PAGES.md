# 📘 Guia Completo: Deploy no GitHub Pages

## 🎯 Objetivo

Hospedar a Plataforma Grupo Jet gratuitamente no GitHub Pages em **5 minutos**.

---

## 🚀 Passo a Passo Visual

### ETAPA 1: Criar Repositório no GitHub

1. **Acessar GitHub**
   ```
   https://github.com/new
   ```

2. **Preencher Informações**
   - **Repository name:** `grupo-jet-credit`
   - **Description:** `Plataforma de Análise e Negociação de Crédito`
   - **Tipo:** ✅ Public (para GitHub Pages gratuito)
   - **Initialize:** ❌ Não marcar "Add a README file"

3. **Criar**
   - Click no botão verde "Create repository"

---

### ETAPA 2: Upload dos Arquivos

#### Opção A: Upload via Interface Web (Mais Fácil)

1. **Na página do repositório criado:**
   - Click em "uploading an existing file"

2. **Arrastar Arquivos:**
   - `index.html` (arquivo principal)
   - `app.js` (JavaScript)
   - `README.md` (documentação)

3. **Commit:**
   - Mensagem: `Initial commit: Plataforma Grupo Jet`
   - Click "Commit changes"

#### Opção B: Upload via Git (Terminal)

```bash
# 1. Navegar até a pasta com os arquivos
cd /caminho/para/github_pages

# 2. Inicializar repositório Git
git init

# 3. Adicionar remote
git remote add origin https://github.com/SEU-USUARIO/grupo-jet-credit.git

# 4. Adicionar arquivos
git add index.html app.js README.md

# 5. Commit
git commit -m "Initial commit: Plataforma Grupo Jet"

# 6. Push
git branch -M main
git push -u origin main
```

---

### ETAPA 3: Ativar GitHub Pages

1. **Acessar Configurações**
   - No repositório, click em **"Settings"** (⚙️)

2. **Navegar até Pages**
   - Menu lateral esquerdo
   - Click em **"Pages"**

3. **Configurar Source**
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
   - Click **"Save"**

4. **Aguardar Deploy**
   - GitHub começará a publicar seu site
   - ⏰ Tempo: 2-5 minutos
   - Aparecerá mensagem: "Your site is live at..."

---

### ETAPA 4: Acessar Seu Site

**URL gerada automaticamente:**
```
https://SEU-USUARIO.github.io/grupo-jet-credit
```

**Exemplo:**
- Se seu usuário é `joaosilva`
- URL será: `https://joaosilva.github.io/grupo-jet-credit`

---

## ✅ Checklist de Verificação

Após o deploy, teste:

- [ ] Site carrega em menos de 3 segundos
- [ ] Logo do Grupo Jet aparece
- [ ] Badge "Hospedado no GitHub Pages" visível
- [ ] Upload de arquivo funciona
- [ ] Template Excel pode ser baixado
- [ ] Dashboard exibe após upload
- [ ] Gráficos renderizam corretamente
- [ ] Propostas abrem em modal
- [ ] PDF é gerado e baixado
- [ ] Busca filtra em tempo real
- [ ] Responsivo em mobile
- [ ] HTTPS ativo (cadeado 🔒)
- [ ] Sem erros no console (F12)

---

## 🔄 Atualizar o Site

### Via Interface Web:

1. Vá até o arquivo no GitHub
2. Click no ícone de lápis (✏️ Edit)
3. Faça as alterações
4. Click "Commit changes"
5. ⏰ Aguarde 1-2 minutos
6. Site atualizado!

### Via Git:

```bash
# 1. Fazer alterações nos arquivos localmente

# 2. Adicionar mudanças
git add .

# 3. Commit
git commit -m "Atualização: [descrição]"

# 4. Push
git push origin main

# 5. Aguardar rebuild automático
```

---

## 🎨 Personalizar URL (Opcional)

### Com Domínio Personalizado:

1. **No repositório, vá em Settings > Pages**

2. **Custom domain:**
   - Digite: `credito.grupojet.com.br`
   - Click "Save"

3. **Configurar DNS no provedor:**
   ```
   Type: CNAME
   Name: credito
   Value: SEU-USUARIO.github.io
   TTL: 3600
   ```

4. **Aguardar propagação:**
   - 15 minutos a 48 horas
   - HTTPS automático após validação

---

## 📊 Estatísticas e Monitoramento

### GitHub Insights:

No repositório:
- **Insights** > **Traffic**
  - Views únicos
  - Clones
  - Visitantes
  - Referrers

### Google Analytics (Opcional):

Adicione no `index.html` antes de `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🐛 Troubleshooting

### Problema: "404 - Site não encontrado"

**Soluções:**
1. Aguardar 5 minutos após ativar Pages
2. Verificar se branch é `main` (não `master`)
3. Confirmar que `index.html` está na raiz
4. Limpar cache do navegador (Ctrl+Shift+R)

### Problema: "Site carrega mas está quebrado"

**Soluções:**
1. Verificar se `app.js` está no mesmo diretório
2. Abrir Console (F12) e verificar erros
3. Confirmar que CDNs estão carregando
4. Testar em modo anônimo

### Problema: "Upload de arquivo não funciona"

**Soluções:**
1. Verificar se SheetJS carregou (console)
2. Testar com arquivo de template
3. Verificar formato da planilha
4. Usar navegador atualizado

### Problema: "PDF não baixa"

**Soluções:**
1. Permitir pop-ups no site
2. Verificar se jsPDF carregou
3. Testar em outro navegador
4. Desabilitar bloqueadores de anúncios

---

## 🚀 Otimizações Avançadas

### 1. Habilitar HTTPS Forçado

Em Settings > Pages:
- ✅ Marcar "Enforce HTTPS"

### 2. Adicionar _config.yml (Opcional)

Crie arquivo `_config.yml` na raiz:

```yaml
title: Grupo Jet - Análise de Crédito
description: Plataforma profissional de análise e negociação de crédito
theme: jekyll-theme-minimal
```

### 3. Criar .nojekyll

Para desabilitar processamento Jekyll:

```bash
touch .nojekyll
git add .nojekyll
git commit -m "Disable Jekyll processing"
git push
```

---

## 📱 Testar Responsividade

### Ferramentas Online:

- https://responsivedesignchecker.com
- https://www.browserstack.com
- Chrome DevTools (F12 > Device Toolbar)

### Testar em Dispositivos Reais:

- 📱 iPhone / iPad
- 🤖 Android phones / tablets
- 💻 Desktop (Windows / Mac)
- 🖥️ Monitores grandes (1920x1080+)

---

## 🔐 Segurança GitHub Pages

### Já Incluído:

- ✅ HTTPS automático (Let's Encrypt)
- ✅ DDoS protection básico
- ✅ CDN global do GitHub
- ✅ Subresource Integrity (SRI)

### Boas Práticas:

- ❌ Não commitar dados sensíveis
- ❌ Não incluir API keys
- ✅ Processar dados no cliente
- ✅ Usar HTTPS para todos recursos

---

## 💰 Limites GitHub Pages

### Plano Free:

- ✅ **Bandwidth:** 100 GB/mês
- ✅ **Build time:** 10 builds/hora
- ✅ **Tamanho repo:** 1 GB (soft limit)
- ✅ **Tamanho site:** 1 GB (publicado)
- ✅ **Sites:** Ilimitados (1 por repo)

**Para este projeto:**
- Tamanho total: ~50 KB
- Uso esperado: < 1 GB/mês
- ✅ Bem dentro dos limites!

---

## 🎓 Recursos Adicionais

### Documentação Oficial:

- https://docs.github.com/pages
- https://docs.github.com/pages/quickstart

### Tutoriais:

- https://pages.github.com (oficial)
- https://github.com/skills/github-pages

### Comunidade:

- https://github.community
- Stack Overflow (tag: github-pages)

---

## 📞 Precisa de Ajuda?

### Verificar Status:

- https://www.githubstatus.com

### GitHub Support:

- https://support.github.com

### Documentação Projeto:

- README.md (neste repositório)

---

## 🎉 Parabéns!

Seu site está online no GitHub Pages!

**Compartilhe com a equipe:**

```
🚀 Plataforma Grupo Jet está no ar!

🔗 Acesse: https://SEU-USUARIO.github.io/grupo-jet-credit

✅ Funcionalidades:
• Upload de planilhas Excel/CSV
• Análise automática de credores
• Cálculo de parcelamento ideal
• Geração de propostas em PDF
• Dashboard interativo

📱 Funciona em qualquer dispositivo!
🔒 Hospedado no GitHub Pages (seguro e rápido)

👉 Teste agora e envie seu feedback!
```

---

**✨ Deploy concluído com sucesso!**

*Guia criado para o Grupo Jet - Janeiro 2026*