# globalmba
Information for SU's GlobalMBA Students

A static website (plain HTML / CSS / JavaScript, no build step) for GlobalMBA students at the School of Business, Soochow University. Open `index.html` in a browser to view it locally.

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 首頁 |
| `before.html`、`arrival.html`、`daily-life.html`、`map.html`、`help.html` | 導覽列上的 5 個分頁（內容待補） |
| `quiz.html` | 小測驗頁（只從首頁「Start the Quiz」按鈕進入，內容待補） |
| `styles.css` | 全站共用樣式 |
| `main.js` | 全站共用程式：EN / 中文切換、頁首頁尾文字 |
| `home.js` | 首頁專用：首頁中英文案、待辦事項、機場路線連結 |
| `assets/` | Logo 與首頁插畫 |

- 頁尾的「最後更新」日期目前留空。要填日期時，在每一頁找到 `<b id="last-updated"></b>`，把日期打在兩個標籤中間。
- 分頁的中英文標題寫在各頁最下方的 `window.PAGE_I18N` 裡。

## 發布到 GitHub Pages

這個網站不需要任何建置步驟，GitHub 會直接把資料夾裡的檔案當成網頁發布。

1. 用瀏覽器打開這個 repository：<https://github.com/SoB-SU/globalmba>，並確認已登入有管理權限的 GitHub 帳號。
2. 點上方的 **Settings**（齒輪圖示）。
3. 左側選單點 **Pages**。
4. 在 **Build and deployment** 底下：
   - **Source** 選 **Deploy from a branch**。
   - **Branch** 選 **main**，資料夾選 **/ (root)**，按 **Save**。
5. 等 1～3 分鐘後重新整理同一頁，上方會出現 “Your site is live at …” 和網址，通常是 <https://sob-su.github.io/globalmba/>。
6. 之後只要把修改推送（push）到 `main` 分支，GitHub Pages 就會自動更新，一樣等 1～3 分鐘。

> 若網址打開是 404，請等幾分鐘再試，或回到 **Settings → Pages** 確認 Branch 設定是 `main` 和 `/ (root)`。
