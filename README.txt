全台美食地圖 FoodMap v0.5.0 | 資料維護與上線版

【部署】
1. 已建立獨立公開 repository https://github.com/CHIH-YONG/Food-Map （不修改 Bolu）。
2. 本版部署套件位於 Food-Map 的 main 根目錄。
3. Settings > Pages > Build and deployment > Deploy from a branch > main / (root) > Save。使用 GitHub 顯示的實際 HTTPS 網址，不猜測網址。
4. iPhone Safari 開啟網站，分享 > 加入主畫面。無金鑰可看介面及外部 Google Maps 搜尋；外部搜尋不保證四星。

【Google API 啟用】
1. https://console.cloud.google.com/ 建立獨立 FoodMap 專案，確認使用方案與帳單。若不接受可能產生費用，不要啟用 API。
2. 啟用 Maps JavaScript API 及 Places API (New)。建立專用瀏覽器 API key，Application restrictions 選 Websites，填入實際 Pages 網站來源，例如 https://YOUR-USERNAME.github.io/*（範例，需換成實際帳號；同來源的其他頁面也可能使用）。API restrictions 只允許必要的兩項 API。不要使用伺服器金鑰、不要將任何金鑰提交 GitHub 或貼入對話。
3. Cloud Console 核對所有共用帳單的其他專案用量、設定可用的 API 配額限制、預算與警示。預算警示不會自動阻止費用；配額選項依 API 而異。確認後，在 FoodMap 右上角設定輸入瀏覽器金鑰，勾選確認後按啟用。金鑰預設只在當次網頁記憶體，可自願勾選工作階段保存；重新載入仍須確認費用啟用；瀏覽器金鑰不是秘密，網站及 API 限制是必要防護。
4. 以桃園市龜山區、最低4星、評論50則搜尋一次，驗證店家及導航，檢查 Cloud 用量。再測試4.2星、價位、地圖、收藏重新查驗。

【費用防護】
2026-12-15 核對官方價目：Text Search Enterprise 及 Place Details Enterprise 各1,000次/月免費，超出後首級距每千次各US$35及US$20；Dynamic Maps 10,000次/月免費，超出首級距US$7/千次。依實際計費方案及SKU，Google可能調整。新版預設本機每月搜尋800、詳細800、地圖建立1000，僅輔助計數，不是Google全帳單硬上限。舊版無分類請求保守同時計入兩種Places額度。金鑰未啟用不會請求，計數寫入失敗阻止後續請求。清除瀏覽資料、多裝置或同時多頁可能使本機計數不完整，Google實際計費優先。

【品質與資料】
只顯示Google即時評價>=4.0、已確認營業狀態及餐飲類型店家。預設評論50則可調整。API minRating向下取到最近0.5（最低4），回傳再精確篩選選定星級。每次搜尋最多20筆，非完整區域名單；補充搜尋以不同關鍵字手動新增一次請求並去重，不是 Google 分頁。國別/種類有可用Google類型時交叉驗證；消費形式仍是關鍵字，需核對菜單。價位依Google價格範圍，未知不冒充已知。只長期保存收藏、吃過的Place ID及個人設定；不得永久儲存受限Google內容。每月自動新增任務需獨立合法資料、專案存取及寫入權限；本包尚無正式資料或實際金鑰。Google結果一鍵Google導航，其他地圖用獨立確認地址。未增加高計費等級評論全文、照片、停車等欄位。

【測試】
JavaScript語法檢查通過；Chromium使用模擬Google回傳及模擬本機儲存，驗證22縣市368區、未授權阻止搜尋、4.2精確篩選、低於門檻/歇業/非餐飲排除、分開計數、收藏重新查驗與搜尋額度阻止。環境不允許網頁網路導覽，未測試真實Google API、GitHub Pages、iPhone實機或實際導航。上述測試為部署前測試。

官方文件：
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
https://developers.google.com/maps/api-security-best-practices
https://developers.google.com/maps/documentation/javascript/place-search
https://developers.google.com/maps/documentation/javascript/reference/place
https://developers.google.com/maps/billing-and-pricing/pricing
https://developers.google.com/maps/documentation/places/web-service/policies

【V0.4.0 月更接口】
上傳 data/ 目錄（包含 candidates.json）及 DATA_FORMAT.md。右上角「資料」可讀取網站候選 JSON 或本機匯入。候選獨立顯示，不代表達到四星；只有手動按搜尋才發出請求。詳見 DATA_FORMAT.md。
遠端正式儲存庫為 CHIH-YONG/Food-Map，已取得寫入授權。網站發布須在 GitHub Settings > Pages 確認 main / (root)。

【V0.4.0 測試結果】
Node JavaScript 語法通過。Chromium 以本機 HTML 注入與模擬儲存測試 22/368、候選格式、日期、重複、拒絕 rating 欄位、無 API 帶入條件、四星與營業狀態門檻。環境阻擋實際網頁導覽，未驗證網站 fetch、真實 API 或 iPhone。

【V0.5.0】行政區採地址前綴嚴格辨識、篩選偏好本機保存、同一工作階段可自願保存受限制金鑰、手動補充搜尋、價格排序、四色地圖標記。Google 結果一鍵仍使用 Google Maps；Apple / 高德支援獨立輸入目的地，避免混用資料。已完成 JavaScript 語法與七項品質判定測試，未執行真實 Google API 或 iPhone 操作測試。

【V0.5.1 額度防護】首頁顯示搜尋、詳細查驗及地圖載入用量。安全上限 800/800/1000，80% 黃色、90% 紅色，任一達上限鎖住全部新增 API 請求，跨頁讀取用量，Web Locks 協調寫入，無法驗證紀錄時停止。跨月時保守合計台灣與美國太平洋月份。不能取代 Google Cloud 實際帳單限制。未確認硬性配額不得啟用。詳見 ZERO_COST.md。

【V0.5.2 金鑰記憶】首次使用在設定輸入受限瀏覽器金鑰並確認費用，預設勾選本機記住。其後自動恢復金鑰與確認狀態，只有手動搜尋才載入 API；所有原有額度鎖定仍有效。金鑰存於瀏覽器 localStorage，不提交 GitHub；同 github.io 來源下其他頁面亦可能讀取，勿用於共用裝置。停用可清除金鑰；清除瀏覽器網站資料或切換裝置需重新設定。雲端配額仍須自行確認，並非零費用保證。
