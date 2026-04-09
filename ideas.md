# Technical Ledger — 設計構思

## 三種設計方向

<response>
<text>
**方向 A：工程文檔主義 (Engineering Documentation)**

- **Design Movement**: Bauhaus Functionalism + Swiss International Typographic Style
- **Core Principles**:
  1. 資訊層級嚴格：每個元素只做一件事，無裝飾性元素
  2. 網格系統驅動：8px 基礎單位，嚴格對齊
  3. 字體即設計：排版本身就是視覺語言
  4. 冷靜工程感：如同 ISO 文件般精確
- **Color Philosophy**: 冷灰背景 #F5F5F7 作為紙張質感，Oxford Blue #1A2B3C 作為墨水，Safety Orange #FF5733 作為工程標記（如危險標示），Graphite #1D1D1F 作為內文
- **Layout Paradigm**: 左側固定導航欄（窄，僅顯示編號+標題），右側主內容區，無居中佈局，採用非對稱分割
- **Signature Elements**:
  1. 文章編號前綴（01, 02...）以大號 Oxford Blue 顯示，作為視覺錨點
  2. 橘色底線/邊框作為重點標記，而非全面使用
  3. 等寬字體區塊用於技術數據，有輕微背景色區分
- **Interaction Philosophy**: 懸停時邊框顏色從灰色變為橘色，無多餘動畫，點擊即反應
- **Animation**: 頁面切換時內容區淡入（200ms），卡片懸停時輕微上移（translateY -2px），無彈跳效果
- **Typography System**: Inter ExtraBold (標題) + 台北黑體/Noto Sans TC Regular (內文，行距1.75) + JetBrains Mono (技術數據)
</text>
<probability>0.08</probability>
</response>

<response>
<text>
**方向 B：技術期刊 (Technical Journal)**

- **Design Movement**: Academic Publication + Monochromatic Minimalism
- **Core Principles**:
  1. 閱讀優先：所有設計服務於長文閱讀體驗
  2. 欄位系統：仿學術期刊的雙欄或單欄佈局
  3. 數據視覺化整合：圖表與文字無縫融合
  4. 永恆感：設計不隨潮流，10年後仍不過時
- **Color Philosophy**: 幾乎全黑白，僅用橘色作為唯一彩色元素，強調「技術標記」的功能性
- **Layout Paradigm**: 頂部簡約導航，內容區採用雜誌式不規則網格，首頁大卡片佔據不同比例
- **Signature Elements**:
  1. 文章開頭的大號引言區塊（橘色左邊框）
  2. 技術對比表格（深色表頭，交替行色）
  3. 章節分隔線（細線，帶有章節編號）
- **Interaction Philosophy**: 滾動時導航欄收縮，閱讀進度條（橘色）在頂部顯示
- **Animation**: 滾動觸發的內容淡入，閱讀進度條動畫，無其他動畫
- **Typography System**: Playfair Display (大標題) + Noto Sans TC (內文) + Roboto Mono (代碼)
</text>
<probability>0.07</probability>
</response>

<response>
<text>
**方向 C：精密儀器面板 (Precision Instrument Dashboard)**

- **Design Movement**: Industrial Design + Data Visualization Aesthetic
- **Core Principles**:
  1. 資訊密度：每個像素都承載意義
  2. 系統感：整個網站像一個精密儀器的介面
  3. 對比驅動：深色側邊欄 vs 淺色主區域
  4. 技術可信度：讓訪客感覺在閱讀工程報告
- **Color Philosophy**: 側邊欄使用深色 #1A2B3C（Oxford Blue），主區域使用冷灰 #F5F5F7，橘色僅作為「警示/重點」標記
- **Layout Paradigm**: 固定左側深色導航（寬度約240px），右側淺色內容區，頂部有細線分隔的麵包屑導航
- **Signature Elements**:
  1. 側邊欄中的橘色活躍指示器（小圓點或左邊框）
  2. 卡片右上角的技術標籤（如「RAMAN」「BIOVET」）
  3. 文章頂部的「技術摘要框」（等寬字體，淺灰背景）
- **Interaction Philosophy**: 側邊欄項目懸停時橘色左邊框出現，卡片懸停時陰影加深
- **Animation**: 側邊欄導航項目懸停時橘色邊框從左側滑入（150ms），頁面內容淡入
- **Typography System**: Inter ExtraBold (標題) + Noto Sans TC (內文) + JetBrains Mono (技術數據)
</text>
<probability>0.09</probability>
</response>

---

## 選定方向：方向 C — 精密儀器面板

採用深色左側導航欄 + 淺色主區域的非對稱佈局，完全符合「工程文檔」的定位。
橘色作為唯一彩色點綴，在深色側邊欄中作為活躍指示器，在淺色主區域中作為關鍵字強調。
