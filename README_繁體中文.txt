LINGUA ULTIMATE 3.0｜全新重建版
=================================

【這是什麼】
這是一個全新、可在瀏覽器開啟的前端學習網站。此版本已建立主要導覽、四大學院、單字庫、文法頁、作文模板、練習測驗、Magazine 示範文章、個人筆記與 JSON 備份功能。

【如何在 iPad 上部署到 GitHub Pages】
1. 將本 ZIP 解壓縮。
2. 開啟 GitHub，建立一個新的 repository，例如 lingua-ultimate-3。
3. 將 index.html、styles.css、app.js、manifest.webmanifest、sw.js 和 README 檔案上傳到 repository 根目錄。
4. 進入 repository 的 Settings → Pages。
5. 在 Build and deployment 選擇 Deploy from a branch。
6. Branch 選 main，資料夾選 /(root)，按 Save。
7. 等待 GitHub Pages 部署完成，再開啟顯示的網站網址。

【已實作】
- 響應式介面：桌機、平板、手機。
- Dashboard 與英／日／韓／商業四大學院課程目錄。
- 四個示範教學單元。
- 單字庫：搜尋、手動新增、預置英文進階單字。
- 文法 Lab：英文、日本語、한국어示範。
- Writing Studio：雙圖比較、圖表分析、觀點整合、問題解決模板與草稿保存。
- Exam Center：三題英文示範測驗、答案解析、錯題本。
- Magazine：亞洲娛樂產業示範專題。
- Personal Desk：日誌、JSON 匯出／匯入。
- 深色模式。
- localStorage 本機保存。
- Service Worker 快取基礎，需透過 HTTPS（例如 GitHub Pages）才能啟用。

【重要限制：請勿把示範功能誤認為完整平台】
- 目前每個學院只有課程架構與少量示範教材，並非完整 JLPT N5–N1、TOPIK I–II 或學測題庫。
- 目前沒有完整聽力音檔、錄音評分、口說辨音或人工智慧家教。
- Magazine 是示範文章，不是即時新聞，也沒有排程自動抓取。
- 本機資料只保存在目前瀏覽器／裝置，不會自動雲端同步。
- PWA 離線快取是基礎版本；第一次須連網開啟，且瀏覽器可能依儲存空間政策清除快取。
- Google Fonts 若未快取，離線時會使用系統字型。

【資料】
本版使用新的 localStorage key：lingua_ultimate_3。
不會讀取或覆寫舊版 lingua_allinone_v2 資料。請保留舊網站與舊備份，直到確認新版本正常。
