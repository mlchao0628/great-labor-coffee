# Great Labor 咖啡：設計規範

本檔是全站介面的檢查依據，依現有網站（`index.html`、`menu.html`、`about.html`）與 `design/` 裡的 Prism 設計系統整理而成。

- **數值來源**：[`design/tokens.css`](design/tokens.css)。本檔與它不一致時，以本檔的規則為準，並回報差異。
- **元件細節**：[`design/components.md`](design/components.md)、[`design/components.css`](design/components.css)。
- **網站樣式**：[`assets/site.css`](assets/site.css)。
- **沒有使用 Tailwind**：樣式全部是原生 CSS 加 CSS 變數，載入順序是 tokens → components → site → chat → chat-theme。

---

## 1. 風格

溫暖的社區咖啡店。照片是主角；白與淺灰為底，深焦糖色作品牌深色帶，奶油色作菜單紙張，藍色只給互動元素。

用留白與底色區分區段。卡片不加框線，平時也沒有陰影。

---

## 2. 顏色

### 2.1 語意色

元件一律使用變數，不寫死色碼。

| 變數 | 亮色 | 暗色 | 用途 |
|---|---|---|---|
| `--bg` | `#ffffff` | `#000000` | 頁面底色 |
| `--bg-alt` | `#f5f5f7` | `#161617` | 交錯區段、頁尾 |
| `--surface` | `#ffffff` | `#1d1d1f` | 卡片、對話框 |
| `--surface-muted` | `#e8e8ed` | `#333336` | 圓形控制鍵、分頁標籤 hover |
| `--ink` | `#1d1d1f` | `#f5f5f7` | 主要文字 |
| `--ink-secondary` | `#6e6e73` | `#a1a1a6` | 說明文字、註腳 |
| `--ink-tertiary` | `#86868b` | `#86868b` | 停用、裝飾；亮色對比不足，不用於說明文字 |
| `--border` | `#d2d2d7` | `#424245` | 分頁標籤外框等裝飾性框線 |
| `--border-control` | `#86868b` | `#86868b` | 輸入框、下拉選單外框（對比至少 3:1） |
| `--divider` | `#e8e8ed` | `#333336` | 分隔線 |
| `--action` | `#0071e3` | 同左 | 主要按鈕、次要按鈕 hover |
| `--action-hover` | `#006edb` | 同左 | 主要按鈕 hover |
| `--action-press` | `#0066cc` | 同左 | 主要按鈕 pressed |
| `--action-text` | `#0071e3` | `#2997ff` | 次要按鈕的框與字 |
| `--on-action` | `#ffffff` | 同左 | 主要按鈕文字 |
| `--link` | `#0066cc` | `#2997ff` | 文字連結 |
| `--badge-new` | `#b64400` | `#ff791b` | 標記、下一場活動 |
| `--focus` | `#0071e3` | `#2997ff` | 鍵盤焦點框 |
| `--error` | `#d70015` | `#ff6961` | 表單錯誤文字 |
| `--brand-mark` | `#7c2410` | `#c9875f` | 品牌圖示 |

### 2.2 品牌色塊

| 變數 | 色碼 | 用途 | 搭配文字 |
|---|---|---|---|
| `--field-mahogany` | `#7c2410` | 訂位呼籲深色帶 | 白字 |
| `--field-cream` | `#fff6dc` | 菜單紙張 | 深色字 |

其他 `--field-*` 是設計系統的備用色塊，目前網站沒有使用。色塊只鋪大面積背景，不當文字色。

### 2.3 允許寫死的色碼

下列情況不算違規，其他寫死的色碼都要回報：

- **不隨暗色模式改變的底**（照片、深色帶、菜單紙張）上的文字：`#fff`、`#f5f5f7`、`#d2d2d7`、`#1d1d1f`、`#424245`、`#6e6e73`。
- **菜單紙張的線條**：`#c9b9a4`（點線）、`#e6d6bd`（頁尾線）。
- **表單錯誤框線**：`#e30000`。
- **深色底的焦點框**：`#fff`。
- **品牌標誌的蒸氣線條**：`#c9875f`。
- **黑色半透明遮罩**：`rgb(0 0 0 / …)`。

---

## 3. 字體

`--font-sans`：系統字 → Inter → Noto Sans TC → PingFang TC → Microsoft JhengHei。

- 全站只用這組字體。
- 字重用 400、600、700。網頁字型沒有載入 500，不要使用。
- 中文不加負字距。`--ls-display` 只給純拉丁字的標題。
- 價格、時間、日期、年份用 `font-variant-numeric: tabular-nums`。

---

## 4. 字級

使用 `font: var(--type-*)`，不要另外指定 `font-size`。

| 變數 | 大小 / 行高 / 字重 | 最小值 | 用在 |
|---|---|---|---|
| `--type-display-xl` | 80px / 1.05 / 600 | 48px | 首頁主標 |
| `--type-display` | 56px / 1.07 / 600 | 40px | 內頁主標 |
| `--type-headline` | 40px / 1.1 / 700 | 32px | 區段標題、菜單分類 |
| `--type-title` | 28px / 1.14 / 600 | 固定 | 卡片、活動、對話框標題、引言 |
| `--type-title-sm` | 21px / 1.19 / 600 | 固定 | 菜單品項與價格、理念小標 |
| `--type-body-lg` | 21px / 1.38 / 400 | 固定 | 主視覺副標 |
| `--type-body` | 17px / 1.47 / 400 | 固定 | 內文、輸入框 |
| `--type-callout` | 14px / 1.43 / 400 | 固定 | 導覽、說明、頁尾 |
| `--type-caption` | 12px / 1.33 / 400 | 固定 | 標記、註腳、錯誤訊息 |

- 全站最小字級 12px。
- 已核可的例外：按鈕 17px（小型 14px）、`.link-more` 17px、手機版菜單品項與價格 19px。

---

## 5. 圓角

| 變數 | 值 | 用在 |
|---|---|---|
| `--radius-sm` | 8px | 輸入框、菜單縮圖、菜單紙張左側 |
| `--radius-md` | 12px | 小型圖示底 |
| `--radius-lg` | 18px | 照片、活動卡、營業時間卡、年表卡 |
| `--radius-xl` | 28px | 飲品卡、對話框、菜單紙張右側 |
| `--radius-pill` | 980px | 所有文字按鈕、分頁標籤 |
| — | 50% | 圓形圖示按鈕（關閉、翻頁） |

---

## 6. 間距與版面

- **間距**：`--space-1` 到 `--space-30`，也就是 `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 120px`。`margin`、`padding`、`gap` 都用變數。
- **區段上下內距**：`--section-pad`（48–120px）。
- **左右留白**：`--gutter`（16–22px）。
- **內容寬度**：一般區段 `--wide-max` 1440px；置中文字 `--content-max` 980px；長文 `.story` 680px。
- **卡片間隙**：`--tile-gap` 12px。
- **允許的固定值**：元件尺寸（按鈕高度、圖片尺寸、導覽列高度）、1–3px 線條、用來擴大點擊範圍的負 `inset`、`components.css` 既有的按鈕內距。

---

## 7. 陰影

- 只有一種：`--shadow-card-hover`（`0 4px 24px rgb(0 0 0 / 0.1)`），只在**可點擊**的卡片 hover 時出現。
- 不可點擊的卡片（例如 `.drink-card`）不給陰影或放大效果。
- 導覽列、對話框與營業時間卡用背景模糊或遮罩區分層次，不加陰影。

---

## 8. 互動狀態

### 8.1 滑過與按下

| 元件 | 平時 | hover | pressed |
|---|---|---|---|
| `.btn--primary` | `--action` 底、白字 | `--action-hover` | `--action-press` |
| `.btn--secondary` | 透明底、`--action-text` 字與框 | `--action` 底、白字 | 同 hover |
| `.btn--on-dark` | 65% 黑底、`--c-blue-400` 字與框 | `--c-blue-400` 底、黑字 | 同 hover |
| `.link-more` | `--link`，結尾 `›` | 加底線 | — |
| `.site-nav__links a` | `--ink-secondary` | `--ink` | — |
| `.site-footer a` | `--ink-secondary` | `--link` 加底線 | — |
| `.menu-tabs button` | `--surface` 底、`--border` 框 | `--surface-muted` | 選取中：`--ink` 底、`--bg` 字 |
| `.page-turn button` | 6% 黑底 | 12% 黑底 | — |

- 每個可點擊元件都要有 hover 狀態。
- 停用狀態：透明度 0.4、`cursor: not-allowed`。
- 每個區塊最多一顆主要按鈕，兩顆並排時間距 `--space-3`。

### 8.2 鍵盤焦點

- 全站統一：`:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }`
- 例外：照片與深色帶上用白色；菜單紙張固定用 `--c-blue-600`；聊天開關用白色並畫在按鈕內側。
- 不可用 `outline: none` 或 `outline: 0` 移除，除非同時提供同等清楚的替代樣式。
- 焦點框與相鄰背景的對比至少 3:1。

### 8.3 動態

- 顏色 `--dur-fast` 150ms、卡片與對話框 `--dur-base` 240ms、翻頁 `--dur-slow` 500ms。
- 所有動畫都要支援 `prefers-reduced-motion: reduce`。

---

## 9. 文字對比

| 項目 | 最低對比 |
|---|---|
| 一般文字 | 4.5:1 |
| 大字（24px 以上，或 18.66px 以上粗體 700） | 3:1 |
| 焦點框、有意義的圖示、辨識元件所需的邊界 | 3:1 |

- 亮色與暗色模式都要符合。停用中的元件與純裝飾不受此限。
- 照片上的文字必須有深色漸層遮罩或半透明深色底。

---

## 10. 手機寬度

| 範圍 | 斷點 | 版面 |
|---|---|---|
| 手機 | `max-width: 734px` | 活動、照片、理念、年表、訂位表單都改單欄 |
| 平板 | `max-width: 1068px` | 菜單、活動、關於主視覺改單欄；年表與頁尾改 2 欄 |
| 桌機 | 1069px 以上 | 完整多欄 |

- 只用這兩個斷點。
- 以 375px 寬檢查，320px 也不可破版。頁面不可橫向捲動，只有 `.card-rail` 這類卡片列可以。
- 點擊範圍至少 44×44px。視覺尺寸較小時，用 `::before` 搭配負 `inset` 補足。
- 輸入框字級不可小於 16px，避免 iOS 自動放大。
- 手機導覽列隱藏品牌文字、只留圖示時，連結仍要有無障礙名稱。

---

## 11. 現況與規範的落差

尚未修正的既有問題。規範不因此放寬，檢查時仍要回報。原本的 A–F、H、I 已修正，編號不再使用。

| 編號 | 位置 | 現況 | 規範 |
|---|---|---|---|
| G | `.btn`、`.link-more`、`.site-nav .btn--sm`、`.menu-tabs button` | `.btn` 高 40px、`.link-more` 約 24px，都沒有補點擊範圍；導覽列小按鈕與分頁標籤的負 `inset` 從框線內側起算，實際只有 42px（`.media-control` 已有 44px） | 44px |

`assets/chat.js` 與 `assets/chat.css` 是打包產物，不可直接修改，也不逐行檢查；只檢查 `--chat--*` 變數最後套用的外觀。覆寫集中寫在 `assets/chat-theme.css`，必須排在 `chat.css` 後面載入；優先用 `--chat--*` 變數，沒有變數才用選擇器。聊天視窗固定使用亮色配色。

### 與舊文件不同之處

`design/style-guide.md` 寫手機版的 `title` 是 24px、`title-sm` 與 `body-lg` 是 19px，但 `tokens.css` 是固定值，網站只有菜單品項縮到 19px。本檔依網站實際狀況記錄為固定值。
