# Hermon Ind Limited — 單頁式官網

**For your design only.** React + Tailwind CSS 單頁網站：產品開發及生產一站式服務介紹。

> 🔗 **線上預覽**：<https://williamlau1505-bit.github.io/mywebpage/>（透過 GitHub Actions 自動部署）

## 技術棧

- React 18（Functional Components + Hooks）
- Tailwind CSS 3（全工具類，無自訂 CSS 樣式；`src/index.css` 僅含 Tailwind 指令）
- Vite 5
- 零 UI 套件依賴（圖示為內嵌 SVG）

## 開始使用

```bash
npm install
npm run dev      # 開發模式 → http://localhost:5173
npm run build    # 生產建置 → dist/
npm run preview  # 預覽生產建置
```

> 需要 Node.js 18 以上版本。

## 專案結構

```
index.html                 # SEO meta、Google Fonts（Inter / Manrope / JetBrains Mono）、主題預載腳本
src/
  main.jsx                 # 進入點
  App.jsx                  # 區塊組裝 + 無障礙跳轉連結
  index.css                # 僅 @tailwind 指令
  hooks/
    useCounter.js          # 進場數字動畫
  ui/
    kit.jsx                # 共用工具類預設（container / glassCard / inputBase…）
    icons.jsx              # 內嵌 SVG 圖示庫 + 品牌山形 Logo
    Reveal.jsx             # 捲動進場動畫（支援 prefers-reduced-motion）
    SectionHeading.jsx     # 統一區塊標題
    GlowButton.jsx         # CTA 按鈕（實體按壓質感）
    ThemeToggle.jsx        # 深 / 淺色切換（系統偏好偵測 + localStorage）
  components/
    Navbar.jsx             # 固定導覽（捲動濃縮 + 行動裝置全螢幕選單）
    Hero.jsx               # 主視覺（終端機打字動畫 + 數字計數）
    About.jsx              # 品牌故事 + Bento Grid
    Services.jsx           # 產品開發及生產服務 + 流程
    Portfolio.jsx          # 作品集（分類篩選 + 懶加載圖片）
    Testimonials.jsx       # 客戶見證
    Pricing.jsx            # 合作方案
    Team.jsx               # 團隊介紹
    Blog.jsx               # 設計洞察預覽
    FAQ.jsx                # 常見問題手風琴
    MidCTA.jsx             # 中段轉換 CTA
    Contact.jsx            # 聯絡表單 + Google Maps 嵌入
    Newsletter.jsx         # 電子報訂閱
    Footer.jsx             # 頁尾（CTA 重複 + 網站地圖）
```

## 待補項目

- Instagram 連結（目前為 `#` 佔位，出現於 Hero、聯絡區、頁尾）
- 表單目前為前端示範（無後端），接線時將 `handleSubmit` 改為 API 呼叫即可
