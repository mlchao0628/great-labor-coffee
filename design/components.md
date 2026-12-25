# Prism 設計系統：元件規格

每個元件的樣式寫在 [`components.css`](components.css)，所有數值都取自 [`tokens.css`](tokens.css)。實際外觀請打開 [`index.html`](index.html)。

---

## 1. 按鈕 `.btn`

| 變體 | class | 底色 | 文字 / 框 | 用途 |
|---|---|---|---|---|
| 主要 | `.btn--primary` | `--action` | 白字 | 每個區塊最主要的行動，只放一顆 |
| 次要 | `.btn--secondary` | 透明 | `--action-text` 字與 1px 框 | 放在主要按鈕右邊 |
| 文字連結 | `.link-more` | — | `--link`，結尾加 `›` | 區段標題右側、卡片底部 |

| 尺寸 | 高 | 左右內距 | 字級 |
|---|---|---|---|
| `.btn--sm` | 32px | 15px | callout 14px |
| 預設 | 40px | 20px | 17px |
| `.btn--lg` | 48px | 28px | 17px |

**狀態**

| 狀態 | 主要 | 次要 |
|---|---|---|
| hover | 底色改 `--action-hover` | 底色變藍、字變白 |
| pressed | 底色改 `--action-press` | 同 hover |
| focus-visible | 2px `--focus` 外框，往外 3px | 同左 |
| disabled | 透明度 0.4，`cursor: not-allowed` | 同左 |

**規則**：圓角一律 `--radius-pill`。兩顆按鈕的間距是 12px，平時置中排列，空間不夠時換行。

---

## 2. 主視覺 `.hero`

```
┌──────────────── bg-alt 或 gradient-sky ────────────────┐
│                     標題（display）                      │
│                    副標（body-lg）                       │
│              [ 主要按鈕 ]  [ 次要按鈕 ]                  │
│                                                        │
│                      產品圖片                           │
└────────────────────────────────────────────────────────┘
```

- 變體：`.hero--gray`（底色 `--bg-alt`）、`.hero--sky`（底色 `--gradient-sky`，標題可改用深藍 `#0b3d6b`）。
- 上方內距 `--space-12`。產品圖片與按鈕列相距 24–40px，貼齊區塊底緣，不留下方內距。
- 可以在標題上方加一行 `caption` 大小的產品副名稱（參考 `information.png`）。
- 可以在按鈕下方加一行 `caption` 價格註腳，顏色用 `--ink-secondary`。

---

## 3. 色塊拼貼 `.mosaic`

- 用 CSS Grid 排成不規則格子（桌機 12 欄），格與格之間是 6px 白縫。
- 每一格 `.mosaic__tile` 只放一個色塊和一張置中的產品圖，**不放文字**。
- 只有一格 `.mosaic__tile--message` 放訊息：`title` 標題、`callout` 說明、小型主要按鈕；底色用深色塊（例如 `--field-mahogany`）配白字。
- 拼貼右上角放一顆暫停鍵（`.media-control`），控制裡面的動畫。
- 手機版：改成 2 欄，訊息格橫跨 2 欄並排在最前面。

---

## 4. 產品子導覽 `.subnav`

- 橫向排列「圖示 + 名稱」，項目間距 32px。空間不夠時可以左右捲動（`overflow-x: auto`，並隱藏捲軸）。
- 圖示區高 60px，圖片底部對齊。名稱用 `callout` 字級、`--ink`，置中。
- 新項目在名稱下方加 `.badge`（「全新」）。
- hover 時名稱改成 `--link` 顏色。目前所在頁面加 `aria-current="page"`，名稱加底線。

## 5. 標記 `.badge`

- `caption` 字級，`--badge-new` 顏色，沒有底色也沒有外框。
- 常用文字：「全新」「限時」。一個項目最多一個標記。

---

## 6. 區段標題 `.section-head`

- 左邊是 `headline` 標題，右邊是 `.link-more`，兩者底部對齊。
- 寬度小於 734px 時，連結改排到標題下方。
- 與下方內容相距 `--space-8`。

---

## 7. 產品卡 `.product-card`

| 屬性 | 值 |
|---|---|
| 尺寸 | 寬 `clamp(280px, 26vw, 372px)`，長寬比 372:500 |
| 圓角 | `--radius-xl`（28px） |
| 內距 | 32px，標題放在上方 |
| 底色 | `--carbon`（黑漸層，白字）、`--ice`（淺藍）、`--silver`（淺灰漸層） |
| 內容 | 產品名稱（`title`）、一句賣點（`body`）、價格（`callout`）、兩顆小按鈕 |
| 圖片 | 放在下半部，可以超出卡片被裁掉 |
| hover | `scale(1.01)` 加上 `--shadow-card-hover`，時間 `--dur-base` |

- 多張卡片放在 `.card-rail` 裡橫向排列，可以捲動並對齊每張卡片（`scroll-snap-type: x mandatory`），卡片間距 12px。

---

## 8. 媒體輪播 `.gallery`

- 由小標（`title-sm`）、一列卡片和控制列組成。
- 每張卡片 `.gallery__card`：圓角 `--radius-lg`，桌機高度 340px，寬度依內容固定（例如 2:1 或 1:1）。
- 卡片底色用白色或照片。卡片左上角可放一段 `caption` 說明文字。
- **控制列**位於卡片下方 24px、置中：
  - 圓點分頁 `.dots`：每個點 8px，目前頁面的點拉長成 24px 的膠囊，顏色 `--ink`，其他點用 `--ink-tertiary`。
  - 播放／暫停鍵 `.media-control`：36px 圓形，底色 `--surface-muted`，裡面放圖示。
- 自動每 5 秒換一頁；滑鼠移入或取得焦點時暫停。

---

## 9. 播放控制 `.media-control`

- 36×36px 圓形按鈕，外圍用透明 padding 補足 44px 點擊範圍。
- 放在深色色塊上時底色改成 `rgb(0 0 0 / .4)`，圖示改白色。
- 一定要有 `aria-label`（「暫停」或「播放」），並用 `aria-pressed` 表示目前狀態。

---

## 10. 頁尾說明 `.footnote`

- `caption` 字級，`--ink-secondary` 顏色，放在主視覺按鈕下方或頁面最底部，用來放價格條件與法律說明。

---

## 命名慣例

- 採用 BEM：`.block__element--modifier`。
- 元件裡不寫死色碼，只用語意權杖（`--ink`、`--action`…）。只有色塊類 modifier 可以用 `--field-*`。
