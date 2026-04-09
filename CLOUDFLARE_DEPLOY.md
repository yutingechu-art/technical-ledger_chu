# Cloudflare Pages 部署指南

## Technical Ledger — Jiunn-Tyng's Technical Ledger

---

## 方法一：直接上傳（最快，推薦）

### 步驟 1：本地建置

```bash
# 安裝依賴
pnpm install

# 執行生產建置
pnpm build
```

建置完成後，靜態檔案會輸出至 `dist/public/` 目錄。

### 步驟 2：上傳至 Cloudflare Pages

1. 前往 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 點選左側 **Pages**
3. 點選 **Create a project** → **Upload assets**
4. 輸入專案名稱（例如：`technical-ledger`）
5. 將 `dist/public/` 目錄內的所有檔案拖曳上傳（或壓縮成 zip 上傳）
6. 點選 **Deploy site**

> **重要：** 上傳的是 `dist/public/` 目錄的**內容**，不是目錄本身。確認上傳後根目錄包含 `index.html` 和 `_redirects`。

---

## 方法二：GitHub 連接（推薦用於持續更新）

### 步驟 1：推送至 GitHub

```bash
git init
git add .
git commit -m "Initial commit: Technical Ledger v1.0"
git remote add origin https://github.com/YOUR_USERNAME/technical-ledger.git
git push -u origin main
```

### 步驟 2：連接 Cloudflare Pages

1. 前往 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Pages**
2. 點選 **Create a project** → **Connect to Git**
3. 選擇您的 GitHub repository
4. 設定建置配置：

| 設定項目 | 值 |
|---------|-----|
| Framework preset | `Vite` |
| Build command | `pnpm install && pnpm build` |
| Build output directory | `dist/public` |
| Root directory | `/`（留空） |
| Node.js version | `20` |

5. 點選 **Save and Deploy**

---

## SPA 路由說明

本站使用 `client-side routing`（Wouter），所有路由（`/technical`, `/field`, `/tools`, `/about`）都需要回退到 `index.html`。

`_redirects` 文件已包含在 `client/public/` 中，建置後會自動複製到 `dist/public/`：

```
/* /index.html 200
```

這確保 Cloudflare Pages 對所有路徑都返回 `index.html`，讓前端路由正常運作。

---

## 新增文章

所有文章內容儲存在 `client/src/lib/articles.ts`。

### 新增一篇文章：

```typescript
// 在 articles.ts 中新增：

const article_01_03: Article = {
  id: '01-your-article-id',          // 唯一 ID（用於 URL）
  section: '01',                      // '01' | '02' | '03'
  sectionLabel: '技術解構',
  sectionPath: '/technical',
  title: '您的文章標題',
  subtitle: 'Your Article Subtitle',  // 可選
  tags: ['TAG1', 'TAG2'],
  excerpt: '文章摘要（顯示在卡片上）',
  lastUpdated: '2025 Q3',
  content: `
## 文章內容（Markdown 格式）

支援所有 GFM 語法：
- **粗體**、*斜體*
- 表格
- 程式碼區塊
- 引用區塊

...
`
};

// 加入 ALL_ARTICLES 陣列：
export const ALL_ARTICLES: Article[] = [
  article_01_01,
  article_01_02,
  article_01_03,  // 新增這行
  // ...
];
```

---

## 自訂 LinkedIn 連結

在以下文件中更新您的 LinkedIn URL：

1. `client/src/pages/Home.tsx` — 頁腳的 LinkedIn 連結
2. `client/src/pages/About.tsx` — 關於頁面的兩個 LinkedIn 連結

將 `https://www.linkedin.com/in/` 替換為您的完整 LinkedIn URL。

---

## 技術棧

| 項目 | 技術 |
|------|------|
| 框架 | React 19 + TypeScript |
| 建置工具 | Vite 7 |
| 樣式 | Tailwind CSS 4 + 自訂 CSS |
| 路由 | Wouter |
| Markdown | react-markdown + remark-gfm |
| 字體 | Inter + Noto Sans TC + JetBrains Mono |
| 部署 | Cloudflare Pages（靜態） |

---

## 本地開發

```bash
# 安裝依賴
pnpm install

# 啟動開發伺服器（http://localhost:3000）
pnpm dev

# 生產建置
pnpm build

# 預覽生產建置
pnpm preview
```
