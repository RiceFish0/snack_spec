# Snake Game — Specification

## 1. 專案概述
- 名稱：簡易貪食蛇 (Snake Game)
- 主要檔案：[index.html](index.html), [main.js](main.js), [style.css](style.css)
- 運行方式：在瀏覽器中開啟 `index.html`。

## 2. 目標與範圍
- 實作一個可操作的貪食蛇遊戲，具備啟動、暫停、計分與自動增速功能。
- 使用純前端技術（HTML/CSS/JavaScript），無伺服器需求。

## 3. 使用者界面 (UI)
- 主畫面元素：
  - 遊戲格子區：`#gameBoard`，使用 CSS Grid 30x30，固定 600×600 px。  
  - 控制區 (`#controls`)：`Start` 與 `Pause` 按鈕，以及 `#score` 顯示分數。
- 格子表示：每個格子為一個 `div.cell`，透過 `snake` 與 `food` 類別變更顏色。

## 4. 操作與控制
- 鍵盤方向鍵：`ArrowUp`、`ArrowDown`、`ArrowLeft`、`ArrowRight` 控制蛇的移動方向。
- 按鈕：
  - `Start`：呼叫 `startGame()`，初始化並開始遊戲循環。  
  - `Pause`：呼叫 `togglePause()`，暫停/恢復遊戲（僅在遊戲開始後有效）。

## 5. 遊戲規則與行為
- 棋盤為 30×30 的格子（以 `GRID_SIZE = 30` 定義）。
- 蛇以陣列 `snake` 儲存，每個元素為 `{x, y}`。
- 初始蛇身：`[{ x:2,y:0 }, { x:1,y:0 }, { x:0,y:0 }]`，初始方向 `{ x:1, y:0 }`。
- 每次遊戲循環：
  1. 計算新蛇頭位置（使用 `nextDirection`，並透過 `wrapPosition` 處理邊界對應傳送）。
  2. 若新蛇頭與身體任一段位置重疊 → 遊戲結束（停止 interval 並 alert『Game Over』）。
  3. 若吃到食物（新蛇頭座標等於 `food`）→ 分數增加、重生食物、速度減少（加快遊戲）。
  4. 若未吃到食物，則在尾端移除最後一節（`snake.pop()`），保持長度。
- 邊界處理：使用環繞（wrap-around），蛇從一邊出去會從另一邊出現。

## 6. 數據結構與主要變數
- `GRID_SIZE` (number): 棋盤邊長 (30)。
- `snake` (Array<{x,y}>): 蛇身節點，index 0 為蛇頭。
- `direction` / `nextDirection` (object): 當前與下一步方向，格式 `{x: -1|0|1, y: -1|0|1}`。
- `food` (object): 食物位置 `{x,y}`。
- `score` (number): 當前分數。
- `speed` (number): Interval 毫秒間隔，初始 200，吃到食物時以 `Math.max(10, speed - 2)` 加速。
- `gameInterval` (Interval id): 控制主迴圈的 `setInterval`。
- `isRunning` (boolean): 表示遊戲是否已處於運行狀態。

## 7. 主要演算法與流程
- 隨機食物：`randomFood()` 回傳 [0, GRID_SIZE) 範圍內隨機 `x,y`。
- 移動：`moveSnake()` 用 `nextDirection` 計算新頭，並套用 `wrapPosition()`。
- 碰撞檢查：`isCollision({x,y})` 使用 `Array.some()` 與 `snake` 比對。
- 更新/繪製：`gameLoop()` → `update()` → `draw()`，`draw()` 清除所有 cell 類別再分別繪製 `food` 與 `snake`。

## 8. DOM 與 CSS 約定
- `#gameBoard`：600×600 px，使用 `grid-template-columns/rows: repeat(30, 1fr)`。  
- 每格是一個 `.cell` 元素（總共 900 個 div），位置由 `data-x` & `data-y` 屬性標記。
- 視覺：`.snake` 背景為白色，`.food` 背景為紅色，格子間 `gap: 1px` 顯示棋盤格線。

## 9. 初始化與生命週期
- 初次載入頁面時呼叫 `initBoard()` 建立格子 DOM。  
- 點擊 `Start`：重新初始化棋盤、蛇、食物、分數與速度，並啟動 `setInterval(gameLoop, speed)`。
- `togglePause()`：當 `isRunning` 為真時可暫停/恢復（透過清除或重設 `gameInterval`）。

## 10. 已知限制與問題
- 食物生成可能出現在蛇身上：`randomFood()` 不檢查是否與 `snake` 衝突，會導致瞬間被吃或重疊。  
- `togglePause()` 的行為：若 `isRunning` 為 `false`（遊戲結束或尚未開始），`togglePause()` 不會工作；但在暫停時 `isRunning` 仍為 `true`（遊戲尚在運行狀態），此實作可接受但語意上可改進（用 `isPaused` 標誌更清晰）。
- 無高分儲存、無行動裝置觸控支援、無音效或關卡選項。

## 11. 安全性與相容性
- 只使用瀏覽器標準 API，應支援現代桌面瀏覽器。  
- 使用 `alert()` 顯示 Game Over，可能影響使用者體驗（可替換為自訂 modal）。

## 12. 建議改進項目（短期 / 中期）
- 食物生成避開蛇身：在 `randomFood()` 加入檢查，若生成位置與蛇重複則重新取樣。  
- 儲存高分：使用 `localStorage` 保存最高分。  
- 改善暫停狀態：加入 `isPaused`，並讓 `Pause` 按鈕在未開始時為 disabled。  
- 支援觸控：為行動裝置實作虛擬按鍵或滑動控制。  
- 更優雅的遊戲結束介面：取代 `alert()` 為畫面內覆蓋面板，顯示分數與重新開始按鈕。

## 13. 檔案說明
- [index.html](index.html)：HTML scaffold，註冊 `start` 與 `pause` 按鈕，載入 `main.js`。  
- [main.js](main.js)：遊戲主要邏輯（初始化、主迴圈、輸入處理、繪製）。  
- [style.css](style.css)：介面樣式（棋盤、按鈕、顏色變數）。

## 14. 運行說明
- 以靜態方式開啟 `index.html`（雙擊或在編輯器內右鍵用瀏覽器開啟）。
- 建議在桌面瀏覽器上使用鍵盤控制以獲得完整體驗。

---

如需我把上述規格轉成繁簡切換、CSV 檔或直接在 `index.html` 中加入註解，我可以繼續處理。

## 15. 已加入的改善功能（實作摘要）
以下為本次實作時加入或改善、且對學習有幫助的功能摘要：

- **食物不會生成在蛇身上**：`randomFood()` 會重採樣直到位置不與 `snake` 衝突，避免瞬間重疊。
- **暫停/繼續（明確狀態）**：增加 `isPaused` 與 `togglePause()` 行為，Pause 按鈕會在遊戲中可用。
- **重新開始按鈕**：`Restart` 會呼叫 `startGame()` 重新初始化遊戲狀態。
- **視覺與配置優化**：棋盤置中、格線間距 (`gap`) 與按鈕樣式改進；加入響應式寬度以支援小螢幕。
- **速度隨吃到食物加快**：吃到食物後以 `Math.max(10, speed - 2)` 減少間隔，造成遊戲加速感。

## 16. 程式碼導覽（學習用說明）
下面以檔案與主要函式做說明，方便你在程式碼中對應閱讀與理解，並說明每個核心變數的用途。

- 檔案： [index.html](index.html)
  - HTML 骨架，包含 `#gameBoard` 與控制按鈕 (`Start` / `Restart` / `Pause`)。

- 檔案： [style.css](style.css)
  - 棋盤與按鈕樣式。重點樣式：`#gameBoard` 為 600×600 px 的 CSS Grid，`.cell` 為每個格子，使用 `.snake` 與 `.food` 類別上色。

- 檔案： [main.js](main.js)
  - 主要變數：
    - `GRID_SIZE`：格子長（30）。
    - `snake`：陣列，儲存每節 `{x,y}`，index 0 為蛇頭。
    - `direction` / `nextDirection`：當前與下一步方向（格式 `{x,y}`）。
    - `food`：食物位置 `{x,y}`。
    - `score`、`speed`、`isRunning`、`isPaused`、`gameInterval`：分數、速度 (ms)、執行狀態、暫停旗標與 interval id。

  - 主要函式（建議閱讀順序）：
    1. `initBoard()`：建立 30×30 的 `.cell` DOM，並設定 `data-x`/`data-y`，初學者可觀察 DOM 與 CSS Grid 的對應關係。
    2. `startGame()`：重置 `snake`、`direction`、`speed` 與 `score`，產生第一個 `food`，並啟動主迴圈 (`setInterval(gameLoop, speed)`)。
    3. `togglePause()`：切換 `isPaused` 並清除或重設 interval；可觀察 `isPaused` 如何影響 `gameLoop()` 的執行。
    4. `gameLoop()` → `update()` → `draw()`：主循環流程。`update()` 計算新蛇頭、處理包裹邊界（`wrapPosition()`）、檢查碰撞（`isCollision()`）與是否吃到食物；`draw()` 會清除所有 cell 的狀態並重繪 `snake` 與 `food`。
    5. `randomFood()`：隨機產生食物座標並避開 `snake`。
    6. `isCollision(pos)`：用 `Array.some()` 檢查新頭是否與既有蛇節位置相同。

  - 學習重點提示：
    - 追蹤 `snake` 的變化：在 `update()` 中使用 `snake.unshift(newHead)` 與 `snake.pop()` 看出如何「移動」而不每次重新建陣列。
    - 方向防反轉邏輯：`keydown` 事件中，比對 `nextDirection` 與 `direction`，避免直接反向造成瞬間自撞。
    - 加速機制：吃到食物後重設 interval，以較小的 `speed` 值增加頻率，觀察 `clearInterval` 與 `setInterval` 的搭配使用。

## 17. 建議的學習任務（逐步練習）
- 嘗試在 `main.js` 中加入 `console.log()` 於 `update()` 的開頭輸出 `newHead`，觀察每次移動的座標變化。
- 把 `draw()` 修改為只更新改變過的 cell（進階最佳化），觀察效能差異。
- 將 `alert('Game Over')` 改為畫面內的 modal（可以練習 DOM 操作與 CSS 覆蓋）。
- 實作 `localStorage` 儲存最高分，並在畫面上顯示最高分。

如果你想，我可以直接在 `SPEC.md` 中加入逐步的「練習任務清單」或把 `main.js` 的每個函式加上內聯註解，協助你逐行閱讀。