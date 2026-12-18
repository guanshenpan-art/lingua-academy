LINGUA Ultimate 3.0 — Phase 1 Foundation
=========================================

本版本以你提供的 lingua-academy-main(1).zip 為基礎製作。

本階段已完成的程式調整：
1. 更新網站版本識別為 LINGUA 3.0。
2. 保留原本 localStorage 資料鍵：lingua_allinone_v2。
3. 保留既有 state 欄位與原有教材資料。
4. 每次儲存時，除舊版 localStorage 外，另建立 IndexedDB 快照鏡像。
5. 更新 Service Worker，快取網站核心檔案以支援離線開啟。
6. 移除側邊導覽中的 AI Tutor 入口（依照使用者已取消 AI Tutor 的決定）。
7. 更新 PWA manifest 與版本標示。

重要限制：
- localStorage 仍是目前相容舊版的主要資料來源；IndexedDB 是額外鏡像，不是已完成的完整資料庫遷移。
- 尚未實作雲端帳號、跨裝置同步、衝突解決、排程式內容更新。
- GitHub Pages 上的舊網站不會因下載本 ZIP 而自動改變。
- 上傳前請先從目前線上網站匯出 JSON 備份。
- 本 ZIP 是 Phase 1 程式底座，不代表所有三語課程內容已經完成。

部署：
1. 解壓縮 ZIP。
2. 進入 lingua-academy 資料夾。
3. 將其中檔案上傳至 GitHub repo 的網站根目錄，並覆蓋同名檔案。
4. 等待 GitHub Pages 部署完成後重新整理網站。
5. 首次測試請確認原本單字、筆記、作文與完成紀錄仍在。

回復方式：
若新版本有問題，可將原始 ZIP 中的檔案重新上傳；請勿刪除瀏覽器網站資料。
