// ── PROJECT DATA ──
const projects = {
  'graduation': {
    category: { en: 'Graduation Project · NCCU Digital Content & Technology Program, 17th Graduation Exhibition 《s:ync》', zh: '畢業專題 · 政大數位內容與科技學士學位學程第十七屆畢業展《s:ync》' },
    title: { en: 'Pathways in Bloom', zh: '阡陌．盛放' },
    time: { en: 'May 23–24, 2026 · C-LAB, Taiwan Contemporary Culture Lab', zh: '2026 年 5 月 23–24 日 · 臺灣當代文化實驗場 C-LAB' },
    desc: { en: 'Re-imagining traditional Taiwanese window grilles through light, projection and interaction — an exhibition that lets visitors step into the alleys and watch the city\'s memory bloom.', zh: '以光影、投影與互動重新詮釋台灣傳統鐵窗花，帶觀眾走進阡陌，看見城市的記憶靜靜盛放。' },
    overview: {
      en: `
        <h2>My Role</h2>
        <p>Project Manager (finance &amp; logistics), UX researcher, and <strong>content curator of the static display wall</strong>. I planned and wrote everything shown on the wall, and I built the <strong>NFC audio technology</strong> that lets visitors tap the wall and listen to the sounds of past decades.</p>
        <p>I was also the <strong>PR &amp; marketing team lead</strong> of the whole graduation exhibition, in charge of public relations and coordinating sponsorship outreach.</p>

        <h2>Concept</h2>
        <p>Iron window grilles are the most ordinary yet most resilient scenery of Taiwan's streets. With a cold body, they have long guarded warm everyday life — every window and shadow is a brushstroke of living. Through light, projection and interaction, the exhibition leads visitors into the alleys (<em>qian-mo</em>, 阡陌) to see the city's memory quietly bloom.</p>

        <h2>User Journey Map</h2>
        <p>The exhibit is a six-stage flow, from understanding, to making, to seeing your own work in the streetscape.</p>
        <div class="jm-wrap"><div class="jm"><div class="jm-c jm-corner"></div><div class="jm-c jm-h">Stage 1</div><div class="jm-c jm-h">Stage 2</div><div class="jm-c jm-h">Stage 3</div><div class="jm-c jm-h">Stage 4</div><div class="jm-c jm-h">Stage 5</div><div class="jm-c jm-h">Stage 6</div><div class="jm-c jm-l">Action</div><div class="jm-c">Enter the exhibition</div><div class="jm-c">Read the static wall, scan the NFC tag</div><div class="jm-c">Play with the physical grille puzzle</div><div class="jm-c">Grille design station</div><div class="jm-c">Grille mapping wall</div><div class="jm-c">Streetscape wall</div><div class="jm-c jm-l">Experience</div><div class="jm-c">Read the introduction on the static wall</div><div class="jm-c">Watch / listen on the phone</div><div class="jm-c">Assemble real grille pieces</div><div class="jm-c">Design a grille pattern</div><div class="jm-c">Watch your own grille in an immersive projection</div><div class="jm-c">Your creation becomes part of the scene</div><div class="jm-c jm-l">Gain</div><div class="jm-c">A first understanding of the work</div><div class="jm-c">A link to the media on the phone</div><div class="jm-c">Sense of achievement &amp; participation</div><div class="jm-c">Sense of achievement &amp; participation</div><div class="jm-c">Visual impact</div><div class="jm-c">Sense of presence</div><div class="jm-c jm-l">Feeling</div><div class="jm-c jm-curve"><svg viewBox="0 0 600 70" preserveAspectRatio="none"><polyline points="50.0,40 150.0,40 250.0,52 350.0,16 450.0,16 550.0,16" vector-effect="non-scaling-stroke"/><circle cx="50.0" cy="40" r="5"/><circle cx="150.0" cy="40" r="5"/><circle cx="250.0" cy="52" r="5"/><circle cx="350.0" cy="16" r="5"/><circle cx="450.0" cy="16" r="5"/><circle cx="550.0" cy="16" r="5"/></svg></div></div></div><p class="proto-cap">User journey map from the proposal stage. The line is the expected emotional curve: calm while reading and listening, a small dip at the puzzle, then rising as visitors design and see their own work.</p>

        <h2>Static Display Wall — Content Curation</h2>
        <p>The static wall is the visitors' first stop and the narrative spine of the exhibition. I curated its content as a timeline of Taiwan's window grilles, written in a short, calm voice so that anyone can grasp the story in a few minutes before moving on to the interactive stations:</p>
        <ul>
          <li><strong>Origins (1920s)</strong> — grilles arrive with Western modern architecture; Art-Deco-influenced, geometric and simple.</li>
          <li><strong>Setback (WWII)</strong> — metal shortages and the wartime metal-recycling order remove many grilles, railings and ornaments.</li>
          <li><strong>Postwar peak</strong> — grilles enter ordinary homes and the craft flourishes in countless patterns.</li>
          <li><strong>Today</strong> — the craft persists in new forms; many community gates still borrow the grille language to look good and last.</li>
        </ul>
        <img src="wall-1.jpg" alt="Static display wall, part 1: introduction, origins and setback">
        <p class="proto-cap">Static wall, left half — introduction, origins, and the wartime setback.</p>
        <img src="wall-2.jpg" alt="Static display wall, part 2: postwar peak and the present">
        <p class="proto-cap">Static wall, right half — postwar peak and the present.</p>

        <h2>NFC Audio Layer</h2>
        <p>Two points on the wall carry NFC tags. A tap opens a real historical recording on the visitor\'s phone, so history is not only read but heard. I set up the tag-to-link flow and chose the recordings:</p>
        <ul>
          <li><strong>1930s</strong> — <a href="https://www.youtube.com/watch?v=UgqIFMEMDHE" target="_blank" rel="noopener">street sounds in front of the Xiahai City God Temple, Dadaocheng, Taipei, 1930</a>: hawking, ballad singing and vegetable selling.</li>
          <li><strong>1940s</strong> — <a href="https://audio.nmth.gov.tw/audio/%e5%88%a5%e3%82%8c%e3%81%ae%e6%9c%88%e7%90%b4/" target="_blank" rel="noopener">&ldquo;Wakare no Gekkin&rdquo; (Farewell Moon Lute), 1940</a>, a Japanese-language popular song with a Taiwanese flavor, from the National Museum of Taiwan History collection.</li>
        </ul>

        <h2>Interactive Stations</h2>
        <p>Beyond the wall, visitors draw grille patterns at the design station, see them mapped onto a semi-3D projected house, and finally place them into a dynamic streetscape wall. The aim is to turn visitors from observers into participants in reviving a fading craft.</p>

        <h2>Outcome</h2>
        <p>Through digital media, the project re-translated Taiwan's grille aesthetic for a new generation — bridging the memory gap between old and new eras, and letting a fading craft bloom again in people's hearts.</p>

        <h2>Exhibition Video</h2>
        <video controls preload="metadata" poster="ironwindow-poster.jpg" playsinline>
          <source src="ironwindow.mp4" type="video/mp4">
        </video>
        <p><a href="https://1drv.ms/v/c/a417d2bb2f0f9558/IQDnVTAQMUD7T7FxAc1nFnyHAelT4DTi6_vI83DJxFFf8Ts?e=ZYF5Cz" target="_blank" rel="noopener">Watch on OneDrive</a></p>

        <h2>Wireframe</h2>
        <img src="1-1.png" alt="Wireframe">
        <img src="1-2.png" alt="Wireframe">
        <img src="1-3.png" alt="Wireframe">

        <h2>Exhibition Photos</h2>
        <img src="1-4.jpg" alt="Exhibition Photos">
        <img src="1-5.jpg" alt="Exhibition Photos">
        <img src="1-6.jpg" alt="Exhibition Photos">
      `,
      zh: `
        <h2>我的角色</h2>
        <p>專案負責人（PM，含總務）、UX 研究員，以及<strong>靜態展示牆的內容策劃</strong>。牆面上所有的展示內容由我規劃與撰寫，並負責製作<strong>NFC 技術</strong>——讓觀眾輕觸牆面，就能聽見過去年代的聲音。</p>
        <p>同時擔任整場畢業展的<strong>公關行銷組長</strong>，負責公關工作並統籌拉贊助。</p>

        <h2>理念</h2>
        <p>鐵窗花，是台灣街景裡最平凡卻最堅韌的風景。它們以冷冽之身，守護溫熱的人情；一窗一影，都是生活的筆觸。我們以鐵窗花為題，透過光影、投影與互動，帶觀眾走進阡陌之中，看見城市的記憶靜靜盛放。</p>

        <h2>使用者旅程圖</h2>
        <p>整個展場是六個階段的流程：從了解、到創作，最後在街景中看見自己的作品。</p>
        <div class="jm-wrap"><div class="jm"><div class="jm-c jm-corner"></div><div class="jm-c jm-h">STAGE 1</div><div class="jm-c jm-h">STAGE 2</div><div class="jm-c jm-h">STAGE 3</div><div class="jm-c jm-h">STAGE 4</div><div class="jm-c jm-h">STAGE 5</div><div class="jm-c jm-h">STAGE 6</div><div class="jm-c jm-l">行為</div><div class="jm-c">進入展場</div><div class="jm-c">觀看靜態牆介紹、掃描 NFC 貼片</div><div class="jm-c">操作實體窗花拼圖</div><div class="jm-c">窗花體驗設計區</div><div class="jm-c">窗花 Mapping 牆</div><div class="jm-c">街景牆面</div><div class="jm-c jm-l">體驗</div><div class="jm-c">在靜態展示牆閱讀本作品介紹</div><div class="jm-c">用手機觀看影片／聆聽音檔</div><div class="jm-c">實體窗花拼圖</div><div class="jm-c">窗花紋樣設計</div><div class="jm-c">沉浸式觀看自己設計的窗花</div><div class="jm-c">創作成為實際成果</div><div class="jm-c jm-l">獲得</div><div class="jm-c">初步了解本展區作品</div><div class="jm-c">手機端的影音網址</div><div class="jm-c">成就感＆參與感</div><div class="jm-c">成就感＆參與感</div><div class="jm-c">視覺</div><div class="jm-c">臨場感</div><div class="jm-c jm-l">感受</div><div class="jm-c jm-curve"><svg viewBox="0 0 600 70" preserveAspectRatio="none"><polyline points="50.0,40 150.0,40 250.0,52 350.0,16 450.0,16 550.0,16" vector-effect="non-scaling-stroke"/><circle cx="50.0" cy="40" r="5"/><circle cx="150.0" cy="40" r="5"/><circle cx="250.0" cy="52" r="5"/><circle cx="350.0" cy="16" r="5"/><circle cx="450.0" cy="16" r="5"/><circle cx="550.0" cy="16" r="5"/></svg></div></div></div><p class="proto-cap">期初規劃階段的使用者旅程圖。曲線是預期的情緒起伏：閱讀與聆聽時平穩，拼圖時略有起伏，進入設計並看見自己的作品後逐步升高。</p>

        <h2>靜態展示牆：內容策劃</h2>
        <p>靜態牆是觀眾的第一站，也是整個展覽的敘事主軸。我把它策劃成一條台灣鐵窗花的時間軸，用簡短、平靜的語氣寫成，讓人在幾分鐘內就能理解來龍去脈，再走向互動區：</p>
        <ul>
          <li><strong>起源（1920 年代）</strong>：鐵窗隨西洋現代建築傳入台灣，受裝飾藝術影響，多為幾何直線、外觀簡約。</li>
          <li><strong>發展受阻（二戰時期）</strong>：物資短缺，加上「戰時金屬類回收令」，許多鐵窗、欄杆與裝飾被拆除。</li>
          <li><strong>戰後極盛期</strong>：鐵窗花真正走入庶民生活，工藝百花盛開。</li>
          <li><strong>鐵窗花的現在</strong>：工藝依然存續，只是換了些許形式；許多社區大門仍以鐵窗花設計，既美觀又堅固耐用。</li>
        </ul>
        <img src="wall-1.jpg" alt="靜態展示牆左半：展覽介紹、起源與發展受阻">
        <p class="proto-cap">靜態展示牆（左）：展覽介紹、鐵窗花起源、戰時受阻。</p>
        <img src="wall-2.jpg" alt="靜態展示牆右半：戰後極盛期與現在">
        <p class="proto-cap">靜態展示牆（右）：戰後極盛期與鐵窗花的現在。</p>

        <h2>NFC 聲音層</h2>
        <p>牆面上有兩處 NFC 觸發點，觀眾輕觸後，手機會開啟一段真實的歷史錄音，讓歷史不只是被閱讀，也能被聽見。NFC 到連結的流程與音源的挑選由我負責：</p>
        <ul>
          <li><strong>1930 年代</strong>：<a href="https://www.youtube.com/watch?v=UgqIFMEMDHE" target="_blank" rel="noopener">1930 年台北大稻埕霞海城隍廟前的街頭實況</a>，有叫賣、唸歌與賣菜的聲音。</li>
          <li><strong>1940 年代</strong>：<a href="https://audio.nmth.gov.tw/audio/%e5%88%a5%e3%82%8c%e3%81%ae%e6%9c%88%e7%90%b4/" target="_blank" rel="noopener">〈別れの月琴〉（1940）</a>，帶有台灣風味的日語流行歌，出自國立台灣歷史博物館典藏。</li>
        </ul>

        <h2>互動體驗區</h2>
        <p>離開牆面後，觀眾在設計區繪製窗花紋樣、看它被投影到半立體的老屋上，最後放進動態街景牆。目標是讓觀眾從旁觀者變成參與者，一起讓逐漸淡去的工藝再次盛放。</p>

        <h2>成果</h2>
        <p>透過數位媒體，把台灣鐵窗花的美學重新轉譯給新一代，銜接新舊世代之間的記憶落差，讓一項逐漸被遺忘的工藝，再次在人們心中盛放。</p>

        <h2>展覽影片</h2>
        <video controls preload="metadata" poster="ironwindow-poster.jpg" playsinline>
          <source src="ironwindow.mp4" type="video/mp4">
        </video>
        <p><a href="https://1drv.ms/v/c/a417d2bb2f0f9558/IQDnVTAQMUD7T7FxAc1nFnyHAelT4DTi6_vI83DJxFFf8Ts?e=ZYF5Cz" target="_blank" rel="noopener">在 OneDrive 觀看</a></p>

        <h2>線框圖</h2>
        <img src="1-1.png" alt="Wireframe">
        <img src="1-2.png" alt="Wireframe">
        <img src="1-3.png" alt="Wireframe">

        <h2>現場照片</h2>
        <img src="1-4.jpg" alt="現場照片">
        <img src="1-5.jpg" alt="現場照片">
        <img src="1-6.jpg" alt="現場照片">
      `,
    },
    role: { en: 'Project Manager (Finance & Logistics), UX Researcher, Static Wall Content Curator, NFC Technology; PR & Marketing Team Lead of the exhibition', zh: '專案管理、總務、UX 研究員、靜態展示牆內容策劃、NFC 技術；畢業展公關行銷組長' },
    tags: ['PM','Exhibition Curation','NFC','UX Research','Figma'],
    link: 'https://nccudct17th.com/',
    images: [],
  },
  'uiux-01': {
    category: { en: 'Internship', zh: '實習經歷' },
    title: { en: 'Hua Nan Bank — Banking Tutorial Website', zh: '華南銀行 行動銀行・網路銀行操作教學網站' },
    time: { en: 'July 2025 - August 2025', zh: '2025 年 7 月 - 2025 年 8 月' },
    desc: {
      en: 'A step-by-step tutorial website guiding customers through three core functions of Hua Nan Bank\'s mobile and online banking.',
      zh: '一個操作教學網站，帶領使用者逐步完成華南銀行行動銀行與網路銀行的三項核心功能。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>FinTech Department, UI Project Intern · July – August 2025 · Figma, Weba</p>

        <h2>Background</h2>
        <p>During my internship at Hua Nan Bank's FinTech department, customers kept asking support how to do basic tasks in the mobile banking app. There was no self-serve guide that walked them through these flows step by step. My project was a set of tutorial pages on the bank's website for three of those tasks.</p>

        <h2>Three Tutorial Pages</h2>
        <div class="dp-cards">
          <div class="dp-card"><div class="dp-title">Check Branch Wait Numbers</div><ul><li>Mobile app</li><li>Logged-in and logged-out paths</li></ul></div>
          <div class="dp-card"><div class="dp-title">Online Queue Number</div><ul><li>Mobile app</li><li>LINE official account</li><li>Bank website</li></ul></div>
          <div class="dp-card"><div class="dp-title">Online Pre-filled Form</div><ul><li>Mobile app</li><li>Logged-in and logged-out paths</li></ul></div>
        </div>

        <h2>My Role</h2>
        <p>Mapped out the existing banking flows in the mobile app, LINE and the website, and found the steps where customers needed guidance.</p>
        <p>Designed the page structure and the step-by-step UI in Figma: a hero, a three-step summary, detailed steps with annotated screenshots, a call-to-action and a notice box.</p>
        <p>Built and published the tutorial pages on the bank's website with Weba.</p>

        <h2>Design Decisions</h2>
        <h3 class="dsn-h3">One page per task, same structure</h3>
        <p>Each task has its own page, and every page follows the same order: hero, three-step summary, detailed steps, button to the real service, notice. Once a customer has read one page, the others are familiar.</p>
        <h3 class="dsn-h3">Logged-in and logged-out paths are separate</h3>
        <p>The first tap differs depending on whether the customer has logged in, so each path has its own steps and its own screenshots, instead of one flow with "if you are logged in…" branches.</p>
        <h3 class="dsn-h3">Numbered steps with highlighted screenshots</h3>
        <p>Every step is a phone screenshot with the tap target circled and a one-line instruction under it. Longer flows continue in a carousel so the page stays short.</p>
        <h3 class="dsn-h3">Rules shown where they matter</h3>
        <p>At the bottom of the queue-number and form pages, a notice box states the conditions that affect the customer, such as showing the queue record at the counter, how long a pre-filled form is kept, and the limit on forms per visit.</p>

        <h2>Prototype — Check Branch Wait Numbers</h2>
        <div class="proto-scroll"><img src="hn-wait.jpg" alt="Wait number page, full"></div>
        <p class="proto-cap">Full page prototype (scroll inside the frame): hero, three-step summary, logged-in and logged-out steps, then the button to the app.</p>

        <h2>Prototype — Online Queue Number</h2>
        <div class="proto-scroll"><img src="hn-queue.jpg" alt="Queue number page, full"></div>
        <p class="proto-cap">Full page prototype (scroll inside the frame). The three channels, app, LINE and website, each have their own steps.</p>
        <div class="proto-scroll"><img src="hn-queue-2.jpg" alt="Queue number page, carousel page 2"></div>
        <p class="proto-cap">The same page with the carousels moved to the next slide.</p>

        <h2>Prototype — Online Pre-filled Form</h2>
        <div class="proto-scroll"><img src="hn-reserve.jpg" alt="Pre-filled form page, full"></div>
        <p class="proto-cap">Full page prototype (scroll inside the frame).</p>
        <div class="proto-scroll"><img src="hn-reserve-2.jpg" alt="Pre-filled form page, carousel page 2"></div>
        <p class="proto-cap">Carousel moved to the next slide, showing the form-filling steps.</p>

        <h2>Outcome</h2>
        <p>Delivered three self-serve tutorial pages that are live on the Hua Nan Bank website, so customers can follow the steps on their own without contacting support.</p>

        <h2>Live Page</h2>
        <p><a href="https://camp.hncb.com.tw/weba073-0005/%E9%A0%81%E9%9D%A2?deviceModeForBot=desktop&slideIndex=0" target="_blank" rel="noopener">Open the published tutorial page on the Hua Nan Bank website</a></p>
      `,
      zh: `
        <h2>角色</h2>
        <p>金融科技部 UI 專案實習人員 · 2025 年 7–8 月 · Figma、Weba</p>

        <h2>專案背景</h2>
        <p>在華南銀行金融科技部實習期間，客戶常常為了行動銀行裡的基本操作詢問客服，但沒有一份自助式的教學，可以一步一步帶著他們操作。我的專案是在銀行官網上，針對其中三項服務製作操作教學頁面。</p>

        <h2>三個教學頁面</h2>
        <div class="dp-cards">
          <div class="dp-card"><div class="dp-title">查詢分行等待人數</div><ul><li>行動銀行 APP</li><li>已登入、未登入兩條路徑</li></ul></div>
          <div class="dp-card"><div class="dp-title">線上取號</div><ul><li>行動銀行 APP</li><li>LINE 官方帳號</li><li>官方網站</li></ul></div>
          <div class="dp-card"><div class="dp-title">線上預約填單</div><ul><li>行動銀行 APP</li><li>已登入、未登入兩條路徑</li></ul></div>
        </div>

        <h2>我的角色</h2>
        <p>梳理行動銀行 APP、LINE 與官網上既有的操作流程，找出客戶需要引導的步驟。</p>
        <p>在 Figma 規劃頁面結構與步驟式 UI：主視覺、三步驟摘要、附標註截圖的詳細步驟、前往按鈕與注意事項。</p>
        <p>使用 Weba 建置頁面，並發布在銀行官網上。</p>

        <h2>設計決策</h2>
        <h3 class="dsn-h3">一個任務一頁，結構一致</h3>
        <p>每項服務各自一個頁面，而且每頁順序相同：主視覺、三步驟摘要、詳細步驟、前往實際服務的按鈕、注意事項。客戶看過一頁後，另外兩頁就已經熟悉。</p>
        <h3 class="dsn-h3">已登入與未登入分成兩條路徑</h3>
        <p>登入與否，第一個要點的位置就不一樣，所以兩條路徑各自有步驟和截圖，不用在同一個流程裡寫「如果你已登入…」。</p>
        <h3 class="dsn-h3">編號步驟加上標註的截圖</h3>
        <p>每一步都是手機截圖，把要點的位置圈起來，下面再配一行說明。比較長的流程用輪播接續，頁面不會太長。</p>
        <h3 class="dsn-h3">規則放在需要的地方</h3>
        <p>線上取號和預約填單頁面的最下方有注意事項框，說明會影響客戶的條件，例如臨櫃時要出示取號紀錄、預填資料的保留天數，以及每次可預填的筆數上限。</p>

        <h2>Prototype — 查詢分行等待人數</h2>
        <div class="proto-scroll"><img src="hn-wait.jpg" alt="查詢分行等待人數頁面全頁"></div>
        <p class="proto-cap">完整頁面 prototype（可在框內捲動）：主視覺、三步驟摘要、已登入與未登入的步驟，最後是前往 APP 的按鈕。</p>

        <h2>Prototype — 線上取號</h2>
        <div class="proto-scroll"><img src="hn-queue.jpg" alt="線上取號頁面全頁"></div>
        <p class="proto-cap">完整頁面 prototype（可在框內捲動）。APP、LINE、官網三個管道各有自己的步驟。</p>
        <div class="proto-scroll"><img src="hn-queue-2.jpg" alt="線上取號頁面 輪播第二頁"></div>
        <p class="proto-cap">同一頁面，輪播切換到下一張。</p>

        <h2>Prototype — 線上預約填單</h2>
        <div class="proto-scroll"><img src="hn-reserve.jpg" alt="線上預約填單頁面全頁"></div>
        <p class="proto-cap">完整頁面 prototype（可在框內捲動）。</p>
        <div class="proto-scroll"><img src="hn-reserve-2.jpg" alt="線上預約填單頁面 輪播第二頁"></div>
        <p class="proto-cap">輪播切換到下一張，顯示填寫預約資料的步驟。</p>

        <h2>成果</h2>
        <p>完成三個自助式操作教學頁面，已上線在華南銀行官網，客戶可以自己依照步驟操作，不需要另外聯繫客服。</p>

        <h2>實際上線頁面</h2>
        <p><a href="https://camp.hncb.com.tw/weba073-0005/%E9%A0%81%E9%9D%A2?deviceModeForBot=desktop&slideIndex=0" target="_blank" rel="noopener">開啟華南銀行官網上的教學頁面</a></p>
      `,
    },
    role: { en: 'UI/UX Designer, Content Designer', zh: 'UI/UX 設計師、內容設計' },
    tags: ['FinTech', 'Internship', 'Figma', 'Weba'],
    link: 'https://camp.hncb.com.tw/weba073-0005/%E9%A0%81%E9%9D%A2?deviceModeForBot=desktop&slideIndex=0',
    images: [],
  },
  'uiux-02': {
    category: { en: 'UI/UX Concept', zh: 'UI/UX 概念' },
    title: { en: 'Undiscovered Taipei — App Redesign', zh: '「現在玩台北」App Redesign' },
    desc: {
      en: 'A comprehensive travel guide app redesign that helps tourists discover, filter, and plan itineraries around Taipei on the go.',
      zh: '一款台北旅遊指南 App 的重新設計，幫助旅客隨時隨地探索景點、篩選條件並規劃行程。',
    },
    overview: {
      en: `
        <h2>Introduction Video</h2>
        <div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/8vPXO-G2SJU" title="Undiscovered Taipei" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        <p><a href="https://youtu.be/8vPXO-G2SJU" target="_blank" rel="noopener">Watch on YouTube</a></p>

        <h2>Background</h2>
        <p>Undiscovered Taipei (現在玩台北) is a comprehensive travel guide app designed for tourists exploring Taipei. Our team conducted a redesign to address usability issues surfaced through testing, and to strengthen the app's visual identity and brand character.</p>

        <h2>Service Concept</h2>
        <div class="dp-cards"><div class="dp-card"><div class="dp-title">One-stop convenience</div><ul><li>Rich, trustworthy Taipei travel information in one place, so travelers spend less time searching while planning.</li></ul></div><div class="dp-card"><div class="dp-title">Localized travel information</div><ul><li>Cultural background for attractions and events, so travelers who want to explore deeply can connect with local life more easily.</li></ul></div><div class="dp-card"><div class="dp-title">Personalized, location-aware service</div><ul><li>Uses real-time location to recommend nearby attractions, food and lodging, which can be added to a personal itinerary.</li></ul></div></div>

        <h2>Target Audience</h2>
        <p>Deep-exploration tourists — seek unique cultural and culinary experiences</p>
        <p>Efficiency-focused users — want fast, easy access to travel info</p>
        <p>Itinerary planners — value comprehensive and detailed travel information</p>

        <h2>User Needs & Expectations</h2>
        <div class="dsn-needs"><div class="dsn-col"><div class="dp-title">Emotion</div><div class="dsn-need"><span class="dsn-n">Relax while traveling</span><span class="dsn-arrow">→</span><span class="dsn-s">Cheat-sheet style, visual charts to reduce reading load</span></div><div class="dsn-need"><span class="dsn-n">Experience local culture more deeply</span><span class="dsn-arrow">→</span><span class="dsn-s">Distinctive visual elements</span></div><div class="dsn-need"><span class="dsn-n">Avoid unfriendly encounters with locals</span><span class="dsn-arrow">→</span><span class="dsn-s">Online customer service</span></div><div class="dsn-need"><span class="dsn-n">Stay focused on the trip itself</span><span class="dsn-arrow">→</span><span class="dsn-s">Audio guide</span></div></div><div class="dsn-col"><div class="dp-title">Behavior</div><div class="dsn-need"><span class="dsn-n">Find information quickly and accurately</span><span class="dsn-arrow">→</span><span class="dsn-s">Tab categories</span></div><div class="dsn-need"><span class="dsn-n">A smooth experience</span><span class="dsn-arrow">→</span><span class="dsn-s">Simple, clear pages; feature names that match what they do</span></div><div class="dsn-need"><span class="dsn-n">Get integrated information in one app</span><span class="dsn-arrow">→</span><span class="dsn-s">Many kinds of Taipei travel info, one-stop service</span></div></div><div class="dsn-col"><div class="dp-title">Reflection</div><div class="dsn-need"><span class="dsn-n">Keep memories of the trip</span><span class="dsn-arrow">→</span><span class="dsn-s">Travel article posting feature</span></div></div></div>

        <h2>Testing Results & Solutions</h2>
        <p><strong>Barrier 1:</strong> Users couldn't link the "Tourism" tab to the attractions page. <strong>Solution:</strong> Surfaced tourism features on the homepage and renamed the tab to "Sightseeing," then validated with A/B testing.</p>
        <p><strong>Barrier 2:</strong> Users assumed all filters had to be filled in before viewing results. <strong>Solution:</strong> Changed "expand options" to "view more" and added expand/collapse icons to reduce mental load.</p>
        <p><strong>Barrier 3:</strong> Users wanted a map of nearby attractions to plan itineraries more easily. <strong>Solution:</strong> Added a "Nearby Attractions Map" on the Select Locations page and an "Itinerary Map" on the Plan Itinerary page.</p>
        <p><strong>Barrier 4:</strong> Users feared losing their selected attractions when choosing food. <strong>Solution:</strong> Displayed the number of selected locations on the "Add to Itinerary" button to build user confidence.</p>

        <h2>Brand Traits</h2>
        <div class="dsn-chips"><span class="dsn-chip">Smart</span><span class="dsn-chip">Diverse</span><span class="dsn-chip">Reliable</span><span class="dsn-chip">Friendly</span><span class="dsn-chip">Local</span><span class="dsn-chip">Considerate</span></div>

        <h2>Brand Character: Li Zhang Bo (里長伯)</h2>
        <p>In Taiwan, a <em>lizhang</em> (里長) is the elected head of a <em>li</em>, the smallest neighborhood unit, and people affectionately call them <em>Li Zhang Bo</em>, "Uncle Li Zhang." Almost everyone knows who theirs is. He knows the neighborhood inside out, turns up whenever something local needs sorting out, and is famously a little nosy — always keen to get involved in other people's business.</p>
        <p>That is the personality we wanted for the app. A travel guide who is "nosy" in a caring way asks where you are headed, offers local tips before you ask, and makes visitors feel looked after. Li Zhang Bo became the final brand character because this trait fits the brand's reliable and caring personality, and gives the app a warm, local voice.</p>
        <div class="dsn-chips"><span class="dsn-chip">Considerate &amp; understanding</span><span class="dsn-chip">Reliable &amp; up-to-date</span><span class="dsn-chip">Friendly &amp; emotionally connected</span></div>

        <h2>Brand Voice</h2>
        <p>To match the reliable and caring personality, the tone of voice is kind and approachable across greetings, success and error feedback.</p>
        <div class="dsn-voices"><div class="dsn-voice"><div class="dsn-voice-label">Login greeting</div><div class="dsn-voice-box"><div class="dsn-voice-title">Good morning!</div><div>Want to take a walk around here?</div><div class="dsn-voice-btn"></div></div></div><div class="dsn-voice"><div class="dsn-voice-label">Success feedback</div><div class="dsn-voice-box"><div class="dsn-voice-title">Notice</div><div>Your review has been posted!</div><div class="dsn-voice-btn">OK</div></div></div><div class="dsn-voice"><div class="dsn-voice-label">Error feedback</div><div class="dsn-voice-box"><div class="dsn-voice-title">Notice</div><div>Oops! Please try again!</div><div class="dsn-voice-btn">OK</div></div></div></div>

        <h2>Visual Design</h2>
        <p>Defined a primary and secondary color scheme, selected Taipei Sans TC as the typeface, and adopted an illustrated visual style throughout the app.</p>

        <h3 class="dsn-h3">Visual Language</h3>
        <p><strong>Visual style</strong></p><div class="dsn-chips"><span class="dsn-chip">Minimal</span><span class="dsn-chip">Rounded</span><span class="dsn-chip">Illustrated</span></div>
        <p><strong>Primary colors</strong></p><div class="dsn-swatches"><div class="dsn-sw"><span class="dsn-dot" style="background:#02AFB6"></span><span>Teal<br><code>#02AFB6</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#FFFFFF"></span><span>White<br><code>#FFFFFF</code></span></div></div><p><strong>Secondary colors</strong></p><div class="dsn-swatches"><div class="dsn-sw"><span class="dsn-dot" style="background:#F04F25"></span><span>Orange<br><code>#F04F25</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#1E1D19"></span><span>Black<br><code>#1E1D19</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#757575"></span><span>Gray<br><code>#757575</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#DBDDD0"></span><span>Light gray<br><code>#DBDDD0</code></span></div></div>
        <p><strong>Typography</strong></p>
        <div class="dsn-type"><div class="dsn-t1">Taipei Sans TC Bold — Title, 20pt, <code>#1E1D19</code></div><div class="dsn-t2">Taipei Sans TC Regular — Body, 14pt, <code>#757575</code></div><div class="dsn-t3">Taipei Sans TC Regular / Bold — Icon labels and buttons, 12pt, color adjusted to the icon and interface position</div></div>
        <p><strong>Photo guidelines</strong> — all images use a corner radius of 25.</p>
        <div class="dsn-ratios"><div class="dsn-r" style="width:80px;height:100px">4:5</div><div class="dsn-r" style="width:120px;height:80px">3:2</div><div class="dsn-r" style="width:90px;height:90px">1:1</div><div class="dsn-r" style="width:90px;height:90px;border-radius:50%">1:1</div></div>
        <p>Portrait 4:5 · Landscape 3:2 · Square 1:1 · Circle 1:1</p>
        <p><strong>Graphic sources</strong> — icons: Lucide Icons; illustration assets: Vectorshelf.</p>
        <p>The brand and visual language were developed as a five-member team project.</p>

        <h3 class="dsn-h3">Main Visual &amp; Interface</h3>
        <img src="taipei-visual-1.jpg" alt="Main visual">
        <img src="taipei-visual-2.jpg" alt="Interface">

        <h2>Outcome</h2>
        <p>Delivered a redesigned information architecture, an improved prototype addressing four key usability barriers, and a cohesive visual identity across the Find & Filter Attractions, Collect Attractions, and Plan a Trip flows.</p>
        
        <img src="6-1.png" alt="Poster">
        `,
      zh: `
        <h2>介紹影片</h2>
        <div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/8vPXO-G2SJU" title="Undiscovered Taipei" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        <p><a href="https://youtu.be/8vPXO-G2SJU" target="_blank" rel="noopener">在 YouTube 觀看</a></p>

        <h2>專案背景</h2>
        <p>「現在玩台北」是一款為來台旅客打造的綜合性旅遊指南 App。我們團隊針對測試中發現的可用性問題進行重新設計，並強化 App 的視覺識別與品牌角色。</p>

        <h2>服務概念</h2>
        <div class="dp-cards"><div class="dp-card"><div class="dp-title">便利的一站式服務</div><ul><li>提供豐富且值得信賴的台北旅遊資訊，讓旅客規劃行程時減少查找的繁瑣，提升效率與便捷性。</li></ul></div><div class="dp-card"><div class="dp-title">在地化的旅遊資訊</div><ul><li>提供景點與活動的文化背景知識，讓渴望深度探索台北的旅客更容易與當地產生交流與連結。</li></ul></div><div class="dp-card"><div class="dp-title">個人化適地性服務</div><ul><li>透過即時定位推薦周邊景點、美食、住宿，並可加入行程，規劃屬於自己的旅遊行程。</li></ul></div></div>

        <h2>目標受眾</h2>
        <p>深度探索型旅客：追求獨特的文化與美食體驗</p>
        <p>效率導向使用者：希望快速、輕鬆取得旅遊資訊</p>
        <p>行程規劃者：重視完整且詳細的旅遊資訊</p>

        <h2>使用者需求與期待</h2>
        <div class="dsn-needs"><div class="dsn-col"><div class="dp-title">情感</div><div class="dsn-need"><span class="dsn-n">旅遊時能放鬆身心</span><span class="dsn-arrow">→</span><span class="dsn-s">懶人包、視覺化圖表，減低閱讀文字的負擔</span></div><div class="dsn-need"><span class="dsn-n">更深入體驗在地文化</span><span class="dsn-arrow">→</span><span class="dsn-s">具有特色的視覺元素</span></div><div class="dsn-need"><span class="dsn-n">不想遇到不友善的當地人</span><span class="dsn-arrow">→</span><span class="dsn-s">線上客服</span></div><div class="dsn-need"><span class="dsn-n">專注於旅遊當下的體驗</span><span class="dsn-arrow">→</span><span class="dsn-s">語音導覽</span></div></div><div class="dsn-col"><div class="dp-title">行為</div><div class="dsn-need"><span class="dsn-n">快速精準的查找資訊</span><span class="dsn-arrow">→</span><span class="dsn-s">Tabs 分類</span></div><div class="dsn-need"><span class="dsn-n">流暢的使用體驗</span><span class="dsn-arrow">→</span><span class="dsn-s">頁面簡單清晰，功能名稱和實際操作內容相符</span></div><div class="dsn-need"><span class="dsn-n">在 APP 中獲取整合性的資訊</span><span class="dsn-arrow">→</span><span class="dsn-s">包含台北多種旅遊資訊，一站式服務</span></div></div><div class="dsn-col"><div class="dp-title">反思</div><div class="dsn-need"><span class="dsn-n">可以記錄旅遊回憶</span><span class="dsn-arrow">→</span><span class="dsn-s">發布旅遊文章功能</span></div></div></div>

        <h2>測試結果與解法</h2>
        <p><strong>障礙一：</strong>使用者無法將「旅遊」分頁與景點頁面聯想在一起。<strong>解法：</strong>在首頁呈現旅遊功能，並將分頁改名為「觀光」，再透過 A/B 測試驗證。</p>
        <p><strong>障礙二：</strong>使用者誤以為所有篩選條件都必須填寫才能查看結果。<strong>解法：</strong>將「展開選項」改為「查看更多」，並加上展開/收合圖示以降低認知負擔。</p>
        <p><strong>障礙三：</strong>使用者希望能看到鄰近景點地圖，方便規劃行程。<strong>解法：</strong>在「選擇地點」頁面加上「鄰近景點地圖」、在「規劃行程」頁面加上「行程地圖」。</p>
        <p><strong>障礙四：</strong>使用者擔心在選擇美食時會遺失已選的景點。<strong>解法：</strong>在「加入行程」按鈕上顯示已選地點數量，增加使用者信心。</p>

        <h2>品牌特質</h2>
        <div class="dsn-chips"><span class="dsn-chip">聰明的</span><span class="dsn-chip">多元的</span><span class="dsn-chip">可靠的</span><span class="dsn-chip">親切的</span><span class="dsn-chip">在地的</span><span class="dsn-chip">貼心的</span></div>

        <h2>品牌角色：里長伯</h2>
        <p>對台灣人來說，里長是民選的「里」（最小的地方行政單位）的負責人，大家習慣親切地稱他「里長伯」。幾乎每個人都知道自己社區的里長伯是誰：他對街坊瞭若指掌，地方上有什麼事都會出面處理，而且最有名的特徵是有點愛管閒事，總是熱心關心別人的事。</p>
        <p>這正是我們想賦予 App 的個性。一位「愛管閒事」的旅遊嚮導，會主動問你要去哪裡、不等你開口就先分享在地小提醒，讓旅客感覺被照顧。里長伯最後成為定案的品牌角色，是因為這項特質貼合品牌可靠又貼心的個性，也讓 App 擁有溫暖而在地的語氣。</p>
        <div class="dsn-chips"><span class="dsn-chip">貼心、善解人意</span><span class="dsn-chip">可靠、即時</span><span class="dsn-chip">親切的情感連結</span></div>

        <h2>品牌聲音</h2>
        <p>配合可靠貼心的品牌個性，在登入問候、成功與錯誤回饋中，都以親切的語氣說話。</p>
        <div class="dsn-voices"><div class="dsn-voice"><div class="dsn-voice-label">登入問候語</div><div class="dsn-voice-box"><div class="dsn-voice-title">早安！</div><div>想去這邊走走嗎？</div><div class="dsn-voice-btn"></div></div></div><div class="dsn-voice"><div class="dsn-voice-label">成功回饋</div><div class="dsn-voice-box"><div class="dsn-voice-title">提示</div><div>評論發佈成功囉！</div><div class="dsn-voice-btn">確定</div></div></div><div class="dsn-voice"><div class="dsn-voice-label">錯誤回饋</div><div class="dsn-voice-box"><div class="dsn-voice-title">提示</div><div>噢喔！請再試一次！</div><div class="dsn-voice-btn">確定</div></div></div></div>

        <h2>視覺設計</h2>
        <p>制定主色與輔色配色方案，選用台北黑體（Taipei Sans TC）作為字體，並採用插畫風格貫穿整體視覺。</p>

        <h3 class="dsn-h3">視覺語彙</h3>
        <p><strong>視覺風格</strong></p><div class="dsn-chips"><span class="dsn-chip">簡約</span><span class="dsn-chip">圓潤</span><span class="dsn-chip">插畫風</span></div>
        <p><strong>主色</strong></p><div class="dsn-swatches"><div class="dsn-sw"><span class="dsn-dot" style="background:#02AFB6"></span><span>主色 青綠<br><code>#02AFB6</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#FFFFFF"></span><span>白<br><code>#FFFFFF</code></span></div></div><p><strong>輔色</strong></p><div class="dsn-swatches"><div class="dsn-sw"><span class="dsn-dot" style="background:#F04F25"></span><span>橘紅<br><code>#F04F25</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#1E1D19"></span><span>黑<br><code>#1E1D19</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#757575"></span><span>灰<br><code>#757575</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#DBDDD0"></span><span>淺灰<br><code>#DBDDD0</code></span></div></div>
        <p><strong>字體與字級規範</strong></p>
        <div class="dsn-type"><div class="dsn-t1">台北黑體 Taipei Sans TC Bold — 標題 20pt，<code>#1E1D19</code></div><div class="dsn-t2">台北黑體 Taipei Sans TC Regular — 內文 14pt，<code>#757575</code></div><div class="dsn-t3">台北黑體 Taipei Sans TC Regular / Bold — icon 文字與按鈕 12pt，依 icon、介面位置調整配色</div></div>
        <p><strong>照片使用規範</strong>：所有圖片使用圓角 25。</p>
        <div class="dsn-ratios"><div class="dsn-r" style="width:80px;height:100px">4:5</div><div class="dsn-r" style="width:120px;height:80px">3:2</div><div class="dsn-r" style="width:90px;height:90px">1:1</div><div class="dsn-r" style="width:90px;height:90px;border-radius:50%">1:1</div></div>
        <p>直式 4:5 · 橫式 3:2 · 方形 1:1 · 圓形 1:1</p>
        <p><strong>圖形素材來源</strong>：icon 來自 Lucide Icons；插畫素材來自 Vectorshelf。</p>
        <p>品牌與視覺語彙為五人小組共同完成。</p>

        <h3 class="dsn-h3">主視覺與介面</h3>
        <img src="taipei-visual-1.jpg" alt="Main visual">
        <img src="taipei-visual-2.jpg" alt="Interface">

        <h2>成果</h2>
        <p>完成重新規劃的資訊架構、針對四大可用性障礙優化的原型，以及貫穿「找景點與篩選」、「收藏景點」、「規劃行程」三大流程的一致視覺識別。</p>

        <img src="6-1.png" alt="Poster">
      `,
    },
    role: { en: 'UX Researcher, Wireframing, Information Architecture', zh: 'UX 研究員、線框圖繪製、資訊架構規劃' },
    tags: ['Travel', 'Usability Testing', 'Design System'],
    link: 'https://www.figma.com/proto/52CwQJUOuSwyIgXK0CRUlD/113-1%E4%BA%BA%E6%A9%9F%E4%BB%8B%E9%9D%A2%E7%AC%AC%E5%8D%81%E4%BA%8C%E7%B5%84?page-id=158:3625&node-id=490-10426&p=f&viewport=-19600,-6798,0.71&t=B0fQyMiuZCdV1Kgf-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=490:10426&show-proto-sidebar=1',
    images: [],
  },
  'uiux-03': {
    category: { en: 'UI/UX Concept', zh: 'UI/UX 概念' },
    title: { en: 'HomeMate — a rental & roommate-matching app design', zh: '「居然有你」租屋與找室友 App 服務設計' },
    desc: {
      en: 'A rental & roommate-matching app helping young renters find both their ideal home and the right roommate in one place.',
      zh: '一款租屋與找室友的服務型 App，幫助年輕租屋族一站解決找房與找室友的需求。',
    },
    overview: {
      en: `
        <h2>Project Context</h2>
        <p>This was a <strong>design hackathon</strong> (&ldquo;design-a-thon&rdquo;) run in Prof. 古健樺&rsquo;s Human-Computer Interface course (academic year 112, semester 2) as an in-class activity: the whole concept, from research to a clickable prototype, had to be finished in <strong>two days</strong>. There was no fixed division of labor. The team discussed everything together and worked on it side by side, so research, ideation, flows and UI were shaped collectively.</p>

        <h2>Background</h2>
        <p>&ldquo;Your ideal home and best roommate, all in one place.&rdquo; For many young renters, sharing a flat is the balance between rent and quality of life. Yet finding a home and finding a roommate happen on separate platforms. We designed a service app that handles both in one connected experience.</p>

        <h2>Pain Points &amp; Needs</h2>
        <div class="hm-grid">
          <div class="hm-card"><span class="hm-n">01</span><h4>Exaggerated listings</h4><p>What landlords say does not match the real living experience.</p><p class="hm-need">Need: hear real tenants&rsquo; experiences.</p></div>
          <div class="hm-card"><span class="hm-n">02</span><h4>Finding flatmates is hard</h4><p>It takes the right time, place and people to come together.</p><p class="hm-need">Need: roommate matching.</p></div>
          <div class="hm-card"><span class="hm-n">03</span><h4>Two separate platforms</h4><p>Looking for a flat and a roommate means juggling two sites.</p><p class="hm-need">Need: one integrated platform.</p></div>
        </div>

        <h2>User Interviews</h2>
        <p>We interviewed three people with shared-housing experience. All of them chose to share a flat to save money, and each pointed to a different friction:</p>
        <ul>
          <li><strong>Teaching assistant 1 (3 years renting)</strong> — clashing living habits with roommates. Considers location, price, floor (is there an elevator) and daily convenience.</li>
          <li><strong>Teaching assistant 2 (2 years renting)</strong> — rental sites reveal nothing about a potential roommate&rsquo;s background. Considers location, price and quality of life, since sharing can get a good flat at a low price.</li>
          <li><strong>Long-time renter (15 years)</strong> — many things are only clear after visiting in person, and a suitable roommate matters most. Considers location (commute time) and price.</li>
        </ul>
        <p><strong>Insight:</strong> sharing is a balance between rent and quality of life, yet no platform serves both finding a home and matching a roommate.</p>

        <h2>Target Users</h2>
        <p><strong>About the roommate</strong></p>
        <ul><li>Want a roommate they can feel at ease with, and to understand their basic background</li><li>Want to lower the cost of having to find a new roommate again</li><li>Look for potential long-term flatmates</li></ul>
        <p><strong>About the home</strong></p>
        <ul><li>Want to save money, with &ldquo;some&rdquo; requirements on quality</li><li>Want to see honest reviews from previous tenants</li><li>Hope to get a high-quality place for little money</li></ul>

        <h2>Solution</h2>
        <p><strong>Finding a Rental</strong></p>
        <ul><li>Map-based property search</li><li>Filtering by conditions</li><li>Reviews and communication system</li></ul>
        <p><strong>Finding a Roommate</strong></p>
        <ul><li>Personality-test-based matching results</li><li>Custom filtering by preferences</li><li>Reviews and communication system</li></ul>

        <h3 class="dsn-h3">Visual language</h3>
        <p>The mood is steady yet a little lively, expressed through a green and yellow palette.</p>
        <div class="dsn-swatches"><div class="dsn-sw"><span class="dsn-dot" style="background:#00916E"></span><span>Green<br><code>#00916E</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#FBC400"></span><span>Yellow<br><code>#FBC400</code></span></div></div>

        <h2>User Flows</h2>
        <h3 class="dsn-h3">Flow 1 — Log in</h3>
        <img src="hm-flow-1.jpg" alt="Flow 1: log in">
        <p class="proto-cap">Log in or register, fill in a profile, then reach the home page and choose to find a home or a roommate.</p>
        <h3 class="dsn-h3">Flow 2 — Roommate filtering</h3>
        <img src="hm-flow-2.jpg" alt="Flow 2: roommate filtering">
        <p class="proto-cap">From the roommate list, search either through a personality test or through self-set filters.</p>
        <h3 class="dsn-h3">Flow 3 — Chat with a roommate</h3>
        <img src="hm-flow-3.jpg" alt="Flow 3: chat with a roommate">
        <p class="proto-cap">From a roommate&rsquo;s profile, start a chat in a pop-up window or expand it to the full chat page.</p>
        <h3 class="dsn-h3">Flow 4 — End the chat &amp; review</h3>
        <img src="hm-flow-4.jpg" alt="Flow 4: end chat and review">
        <p class="proto-cap">After a chat, the app checks whether the two became roommates and, if so, invites an honest rating; a 24-hour reminder keeps conversations from going silent.</p>

        <h2>Prototype</h2>
        <div class="phone-shot"><img src="3-1.png" alt="HomeMate app launch screen"></div>
        <p class="proto-cap">App launch screen. The full interactive prototype is linked below.</p>

        <h2>Philosophy</h2>
        <p>Honesty and plain speaking are the core of the app. It tries to close the information gap between users so everyone can find a good roommate and a good home.</p>

        <h2>Tools</h2>
        <p>Figma</p>
      `,
      zh: `
        <h2>專案脈絡</h2>
        <p>這是古健樺老師「人機介面」課程（112-2 學期）舉辦的課堂<strong>設計松（設計黑客松，Design Hackathon）</strong>活動：從研究到可點擊的原型，必須在<strong>兩天</strong>內完成。團隊沒有明確的分工，所有人一邊討論、一邊動手，研究、發想、流程與介面都是共同打磨出來的。</p>

        <h2>專案背景</h2>
        <p>「你的理想家與最佳室友，一站搞定！」我們發現對年輕人來說，「合租」是租金與生活品質的平衡，但找房子與找室友卻分散在不同平台。所以我們嘗試設計一款服務 App，把兩件事放進同一個連貫的體驗裡。</p>

        <h2>痛點與需求</h2>
        <div class="hm-grid">
          <div class="hm-card"><span class="hm-n">01</span><h4>房東描述誇大</h4><p>房東說法與實際居住體驗不符。</p><p class="hm-need">需求：了解租客真實心得</p></div>
          <div class="hm-card"><span class="hm-n">02</span><h4>找合租的人很麻煩</h4><p>天時、地利、人和，缺一不可。</p><p class="hm-need">需求：室友媒合</p></div>
          <div class="hm-card"><span class="hm-n">03</span><h4>找房與找室友的平台分開</h4><p>兩個平台都要看，非常麻煩。</p><p class="hm-need">需求：平台整合</p></div>
        </div>

        <h2>使用者訪談</h2>
        <p>我們訪談了三位有合租經驗的人。三人選擇合租的原因都是「省錢」，但各自遇到不同的困擾：</p>
        <ul>
          <li><strong>助教 1（租屋資歷 3 年）</strong>：室友生活習慣不合。租屋考量為地點、價格、樓層（有無電梯）與生活機能。</li>
          <li><strong>助教 2（租屋資歷 2 年）</strong>：租房網站沒辦法了解潛在室友的背景。租屋考量為地點、價格與生活品質（分租容易以低價租到好房子）。</li>
          <li><strong>資深租屋者（租屋資歷 15 年）</strong>：很多事要實際看房才知道，而且合適的室友很重要。租屋考量為地點（上班通勤時間）與價格。</li>
        </ul>
        <p><strong>洞察：</strong>「合租」是租金與生活品質的平衡，但沒有一個平台可以同時滿足找房與媒合室友的需求。</p>

        <h2>目標客群</h2>
        <p><strong>對室友</strong></p>
        <ul><li>想找令人安心的室友，想了解對方的基本背景</li><li>減少重找室友的成本</li><li>尋找潛在的長期合租對象</li></ul>
        <p><strong>對房子</strong></p>
        <ul><li>想省錢，對品質「有點」要求</li><li>想看到過往租客的真實評價</li><li>想以小錢租到高品質的物件</li></ul>

        <h2>解決方案</h2>
        <p><strong>一、找租屋</strong></p>
        <ul><li>地圖找房</li><li>條件篩選</li><li>評價、交流系統</li></ul>
        <p><strong>二、找室友</strong></p>
        <ul><li>透過心理測驗推送結果</li><li>自行設定條件篩選</li><li>評價、交流系統</li></ul>

        <h3 class="dsn-h3">視覺語彙</h3>
        <p>情緒定調為「穩重又帶點活潑」，以綠色與黃色作為配色。</p>
        <div class="dsn-swatches"><div class="dsn-sw"><span class="dsn-dot" style="background:#00916E"></span><span>綠<br><code>#00916E</code></span></div><div class="dsn-sw"><span class="dsn-dot" style="background:#FBC400"></span><span>黃<br><code>#FBC400</code></span></div></div>

        <h2>使用者流程</h2>
        <h3 class="dsn-h3">Flow 1：登入 APP</h3>
        <img src="hm-flow-1.jpg" alt="Flow 1：登入 APP">
        <p class="proto-cap">登入或註冊、填寫個人資料，進入 App 首頁後選擇找房或找室友。</p>
        <h3 class="dsn-h3">Flow 2：室友篩選方式</h3>
        <img src="hm-flow-2.jpg" alt="Flow 2：室友篩選方式">
        <p class="proto-cap">從室友列表進入搜尋，可選擇心理測驗，或自行設定條件篩選。</p>
        <h3 class="dsn-h3">Flow 3：與室友聊聊</h3>
        <img src="hm-flow-3.jpg" alt="Flow 3：與室友聊聊">
        <p class="proto-cap">從室友評價頁開始聊聊，先以彈窗對話，也可放大成完整的聊聊頁面。</p>
        <h3 class="dsn-h3">Flow 4：結束聊聊與評價</h3>
        <img src="hm-flow-4.jpg" alt="Flow 4：結束聊聊與評價">
        <p class="proto-cap">聊聊結束後，系統確認雙方是否成為室友，若是便邀請給予真實評價；另有「超過 24 小時無互動」的通知，避免對話沉默。</p>

        <h2>Prototype</h2>
        <div class="phone-shot"><img src="3-1.png" alt="居然有你 App 啟動畫面"></div>
        <p class="proto-cap">App 啟動畫面。完整的可互動原型請見下方連結。</p>

        <h2>理念</h2>
        <p>真誠、實話實說是我們 App 的主要理念，盡力彌平用戶之間的資訊不對等，讓大家都能找到好室友、好房子！</p>

        <h2>使用工具</h2>
        <p>Figma</p>
      `,
    },
    time: { en: 'In-class design hackathon, 2 days', zh: '課堂設計松，兩天完成' },
    role: { en: 'UI/UX Designer (team collaboration)', zh: 'UI/UX 設計師（團隊共同協作）' },
    tags: ['Design Hackathon', 'Rental', 'Roommate Matching', 'Figma'],
    link: 'https://reurl.cc/46EmV3',
    images: [],
  },
  'uiux-04': {
    category: { en: 'UI/UX Concept', zh: 'UI/UX 概念' },
    title: { en: 'Cartie — a Shopping Assistant Robot for the Supermarket', zh: 'Cartie — 超市購物助理機器人' },
    desc: {
      en: 'A cart-mounted, friendly shopping assistant robot that helps shoppers find items, build a list, track the total and check out on the cart.',
      zh: '裝在購物車上的 Q 版購物助理機器人，協助找商品、整理清單、即時計算金額，並可直接在購物車上結帳。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>Function ideation, interface design and physical mockup making (team of 3)</p>

        <h2>Background</h2>
        <p>In large supermarkets, shoppers often feel overwhelmed and spend a lot of time looking for what they need. The idea started from everyday shopping experience, not from user interviews or observation.</p>

        <h2>Functions</h2>
        <p>Smart item navigation — guides users to products inside the store</p>
        <p>Voice command interaction — search for products or build a list hands-free</p>
        <p>Shopping list &amp; cost tracking — organizes items and calculates the running total</p>
        <p>On-cart checkout — pay directly on the cart and skip the checkout line</p>

        <h2>Design Process</h2>
        <p>My first idea was for the whole cart to be the robot, able to fetch items or lead shoppers to them. The team felt this was too costly and technically unrealistic, so we scaled it down to a cart-mounted assistant. After discussion we added on-cart checkout, which also removed the hassle of the checkout line.</p>
        <p>Flow: sketch → professor feedback (UI improvements, voice support, self-checkout) → interface UI → voice interaction prototype with a custom Gemini Gem → scenario photos → physical mockup → poster.</p>

        <h2>Sketch</h2>
        <img src="cartie-1.jpg" alt="Sketch">

        <h2>Interface</h2>
        <img src="cartie-2.jpg" alt="Interface">
        <img src="cartie-3.jpg" alt="Interface">

        <h2>Scenarios</h2>
        <img src="cartie-4.jpg" alt="Scenario photos">

        <h2>Scenario Video</h2>
        <video controls preload="metadata" poster="cartie-scenario-poster.jpg" playsinline>
          <source src="cartie-scenario-web.mp4" type="video/mp4">
        </video>
        <p>An AI-generated video simulating a shopping scenario with Cartie, made by a teammate.</p>


        <h2>Prototype &amp; Poster</h2>
        <img src="cartie-5.jpg" alt="Prototype">
        <img src="cartie-7.jpg" alt="Physical mockup">
        <img src="cartie-6.jpg" alt="Poster">
      `,
      zh: `
        <h2>Role</h2>
        <p>功能發想、介面設計、實體模型製作（三人小組）</p>

        <h2>專案背景</h2>
        <p>在大型超市裡，顧客常因商品太多而不知所措，也花很多時間找東西。這個題目來自日常購物經驗，未做使用者訪談或觀察。</p>

        <h2>功能</h2>
        <p>智慧尋找商品：引導使用者在店內找到商品</p>
        <p>語音指令互動：用說的搜尋商品、建立清單</p>
        <p>購物清單與即時金額：自動整理品項並計算總價</p>
        <p>購物車上直接結帳：不用排隊結帳</p>

        <h2>設計過程</h2>
        <p>我一開始的想法是整台購物車就是機器人，可以幫忙拿東西或帶人去找商品。組內討論後認為建置成本與技術都不可行，因此改為裝在購物車上的助理。討論後我們加入購物車上直接結帳的功能，順便解決結帳的麻煩。</p>
        <p>流程：草圖 → 教授回饋（介面改善、語音支援、自助結帳）→ 介面 UI → 用 Gemini 自訂 Gem 做語音互動原型 → 情境照片 → 實體模型 → 海報。</p>

        <h2>草圖</h2>
        <img src="cartie-1.jpg" alt="Sketch">

        <h2>介面</h2>
        <img src="cartie-2.jpg" alt="Interface">
        <img src="cartie-3.jpg" alt="Interface">

        <h2>情境</h2>
        <img src="cartie-4.jpg" alt="Scenario photos">

        <h2>情境影片</h2>
        <video controls preload="metadata" poster="cartie-scenario-poster.jpg" playsinline>
          <source src="cartie-scenario-web.mp4" type="video/mp4">
        </video>
        <p>由組員以 AI 生成的 Cartie 購物情境模擬影片。</p>


        <h2>原型與海報</h2>
        <img src="cartie-5.jpg" alt="Prototype">
        <img src="cartie-7.jpg" alt="Physical mockup">
        <img src="cartie-6.jpg" alt="Poster">
      `,
    },
    role: { en: 'Function Ideation, Interface Design, Physical Mockup', zh: '功能發想、介面設計、實體模型製作' },
    tags: ['HAII', 'Robot Design', 'Voice Interaction', 'Prototype'],
    link: '',
    images: [],
  },

  'uiux-05': {
    category: { en: 'UI/UX Concept', zh: 'UI/UX 概念' },
    title: { en: 'Culture Coin App — Redesign', zh: '文化幣 APP Redesign' },
    desc: {
      en: 'A redesign of the Culture Coin app, rebuilding the payment flow and the information architecture of the merchant map.',
      zh: '重新設計文化幣 APP，改善付款流程與可使用文化幣商家地圖的資訊架構。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>Questionnaire design, payment flow and merchant-map filter redesign, final presentation (group project, Group 2)</p>

        <h2>Background</h2>
        <p>Culture Coin is a government-issued credit for 16&ndash;22 year-olds: 1,200 points (1 point = NT$1) valid for one year, spent on arts and culture. The companion app is where users claim the credit, pay at partner shops, look up where it can be used and browse cultural events.</p>
        <p>I often use Culture Coin to buy tickets and found the payment flow frustrating. After a questionnaire and interviews, we found the problem was bigger than payment: the app&rsquo;s information architecture made it hard to find shops that accept Culture Coin and events worth going to.</p>

        <h2>Pain Points &amp; Needs</h2>
        <ul>
          <li><strong>Paying at the counter is slow and awkward.</strong> The payment barcode sits in the last tab, &ldquo;My Account&rdquo;, so unfamiliar users fumble for it at checkout. Our early research showed in-store payment is far more common than online. <em>Need: barcode on the home page, a simpler payment flow.</em></li>
          <li><strong>Not knowing where Culture Coin can be used.</strong> The map is hard to search, its icons are hard to tell apart and shop names are not shown. <em>Need: stronger search, clearer icons, shop names on the map.</em></li>
          <li><strong>Event information is hard to find.</strong> Listings are scattered, and the app&rsquo;s own listing is hard to search with illogical push notifications. <em>Need: location-based recommendations and better search.</em></li>
        </ul>

        <h2>What I Did</h2>
        <p>Designed the questionnaire.</p>
        <p>Based on the questionnaire results organized by teammates, redesigned the payment flow.</p>
        <p>Redesigned the information architecture of the filter for the Culture Coin merchant map.</p>
        <p>Prepared the slides and presented the project.</p>

        <h2>Usability Test &amp; Fixes</h2>
        <p>We tested three tasks on the redesigned prototype: pay a shop by scanning its QR code, find a shop that accepts Culture Coin on the map, and find and save an event.</p>
        <ul>
          <li><strong>Payment</strong> was easy to understand. For security the barcode is now blurred and unlocks with a password or face recognition.</li>
          <li><strong>Map</strong>: testers found the category icons and shop names helpful, and the Google Maps link practical. We added an always-visible search bar with filters, and moved and enlarged the &ldquo;my location&rdquo; button.</li>
          <li><strong>Events</strong>: testers found the list cluttered and the colour tags unclear. We removed the colour tags and added sorting by distance, newest, popularity and cost.</li>
        </ul>
        <img src="cc-fix-pay.jpg" alt="Payment barcode before and after: blurred with a prompt">
        <img src="cc-fix-map.jpg" alt="Map before and after: search bar always visible, my-location button moved">
        <img src="cc-fix-act.jpg" alt="Event list before and after: sorting options">

        <h2>Before &amp; After</h2>
        <img src="cc-recap-1.jpg" alt="Before and after: payment moved to the home page">
        <img src="cc-recap-2.jpg" alt="Before and after: map with shop names and category icons">
        <img src="cc-recap-3.jpg" alt="Before and after: merged event tabs with sorting and filters">

        <h2>Takeaway</h2>
        <p>Most users treat the app as a payment tool, so putting payment first was the biggest change. The project taught me that the problem I first assumed was only a small part of the real one.</p>
      `,
      zh: `
        <h2>Role</h2>
        <p>問卷設計、付款流程與商家地圖 filter 重新設計、簡報與 present（小組作業，第 2 組）</p>

        <h2>專案背景</h2>
        <p>文化幣是政府發給 16 到 22 歲青少年的藝文消費點數：每人 1,200 點（1 點 = 新台幣 1 元），使用期限一年。配套的文化幣 APP 可以領取點數、向合作商家付款、查詢可使用的商家，並瀏覽藝文活動。</p>
        <p>我自己常用文化幣買票，覺得付款流程不好用。進行問卷與訪談後發現，問題不只是付款：APP 的資訊架構也讓人很難找到能用文化幣的店家與值得去的活動。</p>

        <h2>痛點與需求</h2>
        <ul>
          <li><strong>臨櫃結帳卡很久很尷尬。</strong>付款條碼放在最後一個頁籤「我的帳戶」，不熟悉的使用者結帳時會手忙腳亂；前期研究也發現臨櫃結帳比例遠高於線上。<em>需求：付款條碼放首頁、簡化付款流程。</em></li>
          <li><strong>不知道文化幣可以用在哪。</strong>地圖不方便查找、icon 不易識別，也沒有顯示商店名稱。<em>需求：加強搜尋、調整 icon、標註店名。</em></li>
          <li><strong>查找藝文活動資訊苦無門。</strong>活動資訊散落各地，APP 雖有統整，但查找不便、推播內容也沒有邏輯。<em>需求：依所在地點推播活動，並加強搜尋。</em></li>
        </ul>

        <h2>我的工作</h2>
        <p>設計問卷。</p>
        <p>根據組員整理的問卷成果，重新設計付款流程。</p>
        <p>重新設計文化幣適用商家地圖的 filter 資訊架構。</p>
        <p>製作簡報並負責 present。</p>

        <h2>易用性測試與修正</h2>
        <p>我們用修改後的原型測試三個任務：掃店家 QR code 付款、在地圖上查找可用文化幣的商家、查找並收藏活動。</p>
        <ul>
          <li><strong>付款</strong>：流程容易理解。基於安全考量，付款條碼改為模糊呈現，需驗證（密碼或臉部辨識）後才能使用。</li>
          <li><strong>地圖</strong>：測試者覺得分類圖標與店名很方便，可連到 Google Map 也很實用。我們讓搜尋欄常駐畫面上方並加入篩選，同時把「我的位置」圖標移到下方並放大。</li>
          <li><strong>活動</strong>：測試者覺得圖示過多、資訊雜亂，顏色標籤定義也不明確。我們移除顏色標籤，並加入依距離、最新、熱門、費用排序的功能。</li>
        </ul>
        <img src="cc-fix-pay.jpg" alt="付款條碼修改前後：模糊並加上提示">
        <img src="cc-fix-map.jpg" alt="地圖修改前後：搜尋欄常駐、我的位置圖標移到下方">
        <img src="cc-fix-act.jpg" alt="活動列表修改前後：加入排序功能">

        <h2>前後對照</h2>
        <img src="cc-recap-1.jpg" alt="前後對照：付款功能移到首頁">
        <img src="cc-recap-2.jpg" alt="前後對照：地圖加上店名與分類圖示">
        <img src="cc-recap-3.jpg" alt="前後對照：整合活動頁籤並加入排序與篩選">

        <h2>心得</h2>
        <p>多數人把 APP 視作付款工具，所以把付款放到最前面是最大的改動。這個專案讓我體會到，自己原本以為的問題，其實只是整體問題的一小部分。</p>
      `,
    },
    role: { en: 'Survey Design, Information Architecture, Presenter', zh: '問卷設計、資訊架構、簡報與 present' },
    tags: ['Redesign', 'Survey', 'Information Architecture', 'Figma'],
    link: '',
    images: [],
  },

  'research-01': {
    category: { en: 'HCI Research', zh: 'HCI 研究' },
    title: { en: 'Spatial Intent Grounding — Sketch + Speech for Clarifying Spatial Intent', zh: 'Spatial Intent Grounding — 草圖加語音釐清空間意圖' },
    time: { en: 'Course project, June 2026', zh: '課堂專題，2026 年 6 月' },
    desc: {
      en: 'An interaction concept that combines sketching and speech to clarify vague spatial instructions given to AI, studied through a Wizard-of-Oz user study.',
      zh: '結合草圖與語音，釐清使用者對 AI 模糊空間指令的互動概念，並以 Wizard-of-Oz 方式進行使用者研究。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>Independent project: problem framing, prototype redrawing, user study design, interview analysis and paper writing (ACM format). The paper is a course deliverable, not a published work.</p>
        <p><a href="https://drive.google.com/file/d/1bSA-pkcyQffBk5OyZYNYKYLqy1b0DiBl/view?usp=drive_link" target="_blank" rel="noopener">Read the paper (PDF)</a></p>

        <h2>Problem</h2>
        <p>While using AI myself, I noticed that an instruction like &ldquo;a little to the left&rdquo; or &ldquo;put it somewhere around here&rdquo; cannot be understood. People gesture and approximate instead of giving coordinates, and today&rsquo;s LLM interfaces treat these vague expressions as precise instructions, which leads to wrong placements, repeated corrections and frustration.</p>
        <p>The problem comes from two sides at once: <strong>users</strong> approximate rather than specify exact locations, and <strong>models</strong> often misread positional language even when the instruction seems clear. Most existing work tackles only one side. No current method handles the case where vague intent and unreliable spatial reasoning meet in the same workflow.</p>

        <h2>Related Work</h2>
        <ul>
          <li><strong>Sketch &amp; gesture input</strong> (SketchGPT, SketchFlex): sketches drive generation, but the intent is not verified before committing.</li>
          <li><strong>Spatial reasoning in models</strong> (Visual Sketchpad, InstructPix2Pix): they assume the instruction is already well formed.</li>
          <li><strong>Prompt-based refinement</strong> (PromptPaint, GenTune, Promptify): reactive, you generate first and fix afterwards.</li>
        </ul>
        <p>My approach is the opposite: the sketch is an <em>anchor</em> that is confirmed with the user first, and previews surface the system&rsquo;s interpretation before full generation, so corrections happen early and cheaply.</p>

        <h2>Concept: Sketch to Anchor, Voice to Specify, Preview to Confirm</h2>
        <p>A sketch-and-speech interface for tablet and desktop image editing. Sketch handles the &ldquo;where&rdquo;, voice handles the &ldquo;what&rdquo;, so each channel does what it is best at.</p>
        <img src="sig-fig1.jpg" alt="Interaction flow: sketch, voice, preview, confirm, with a refinement loop">
        <p class="proto-cap">Interaction flow. If none of the previews match, the user re-sketches and re-specifies.</p>

        <h3 class="dsn-h3">1 · Spatial anchoring via sketch</h3>
        <p>The user switches to draw mode and circles the relevant area. It is not a precise selection, more like pointing at something. The sketch is a semi-transparent overlay so the image stays visible, which removes the need to describe a location in words.</p>
        <img src="sig-fig2.jpg" alt="A participant sketches a region on the canvas">
        <p class="proto-cap">A participant circles the lamp post on the canvas (Task 2).</p>

        <h3 class="dsn-h3">2 · Voice input and intent specification</h3>
        <p>Because the sketch already covers location, the voice only needs to cover the action: &ldquo;remove this&rdquo; instead of &ldquo;remove the large decorative lamp post in the center&rdquo;. The recognized speech is shown in a text field so the user can fix transcription errors before submitting.</p>
        <img src="sig-fig3.jpg" alt="A participant gives a voice command after circling the lamp post">
        <p class="proto-cap">The participant says &ldquo;Move this light&rdquo; after circling the lamp post.</p>

        <h3 class="dsn-h3">3 · Visual preview and intent confirmation</h3>
        <p>Instead of generating immediately, the system shows three low-fidelity previews, each a different interpretation of the sketch-and-speech input. This catches misunderstandings, such as grabbing the wrong object, before any heavy computation.</p>
        <img src="sig-fig4.jpg" alt="Three preview options with a Choose button">
        <p class="proto-cap">Three previews to choose from before full generation.</p>

        <h3 class="dsn-h3">4 · Progressive refinement</h3>
        <p>After confirming, the system generates the result. If it still needs adjustment, the user goes through the same loop again, gradually closing in on what they want without rewriting text prompts.</p>

        <h2>Method</h2>
        <p>I did not have the means to integrate a real AI model, so I redrew the interface pages as a prototype and ran a <strong>Wizard-of-Oz pilot study</strong>, where I simulated the system&rsquo;s responses by hand in real time.</p>
        <ul>
          <li><strong>Participants:</strong> 3 university students (all female; ages 22, 22 and 23) with experience using digital creative tools.</li>
          <li><strong>Tasks:</strong> add a manhole cover to an indicated area, and move a lamp post to a different location.</li>
          <li><strong>Measures:</strong> NASA-TLX (cognitive load, 0&ndash;100, lower is better), SUS (usability, 0&ndash;100, 68 or above is above average), and a semi-structured interview of 8 questions across 3 themes. I chose how to apply the scales after discussing them with my advisor.</li>
          <li><strong>Comparison:</strong> participants watched a GenTune demo for a rough, anticipated comparison; they did not operate it.</li>
        </ul>

        <h2>Results</h2>
        <div class="sig-stats">
          <div class="sig-stat"><b>28.3</b><span>NASA-TLX mean<br>low task load</span></div>
          <div class="sig-stat"><b>77.5</b><span>SUS mean<br>above average (68)</span></div>
        </div>
        <div class="sig-tables">
          <table class="sig-t"><caption>NASA-TLX per participant (lower is better)</caption>
            <tr><th></th><th>P1</th><th>P2</th><th>P3</th><th>Mean</th></tr>
            <tr><td>Mental demand</td><td>30.0</td><td>10.0</td><td>70.0</td><td>36.7</td></tr>
            <tr><td>Physical demand</td><td>50.0</td><td>10.0</td><td>30.0</td><td>30.0</td></tr>
            <tr><td>Temporal demand</td><td>0.0</td><td>10.0</td><td>60.0</td><td>23.3</td></tr>
            <tr><td>Performance</td><td>0.0</td><td>10.0</td><td>60.0</td><td>23.3</td></tr>
            <tr><td>Effort</td><td>20.0</td><td>60.0</td><td>30.0</td><td>36.7</td></tr>
            <tr><td>Frustration</td><td>0.0</td><td>10.0</td><td>50.0</td><td>20.0</td></tr>
            <tr class="sig-sum"><td>Overall</td><td>16.7</td><td>18.3</td><td>50.0</td><td>28.3</td></tr>
          </table>
          <table class="sig-t"><caption>SUS per participant (higher is better)</caption>
            <tr><th></th><th>P1</th><th>P2</th><th>P3</th><th>Mean</th></tr>
            <tr class="sig-sum"><td>SUS score</td><td>87.5</td><td>80.0</td><td>65.0</td><td>77.5</td></tr>
            <tr><td>Grade</td><td>Excellent</td><td>Good</td><td>Poor</td><td>Good</td></tr>
          </table>
        </div>
        <p class="proto-cap">With n = 3 the numbers are directional, not statistically conclusive.</p>

        <h2>Key Findings</h2>
        <ul>
          <li><strong>Sketch + voice felt natural.</strong> All three found circling a region and saying their intent intuitive. Typing makes people over-think their wording, while voice lets them say what they mean.</li>
          <li><strong>Previews worked like a rough draft.</strong> Low cost and quick to check, and especially useful for local edits such as moving a specific object. Three previews felt right; more would create too many choices.</li>
          <li><strong>More control than editing a text prompt.</strong> After the GenTune demo, participants felt that editing a long prompt would be fragile, since changing one word may affect other parts of the image. They also noted GenTune is stronger when you already know exactly what to change, and suggested combining both approaches.</li>
          <li><strong>Interface suggestions:</strong> show a transcript of the voice input before submission, add hover-to-zoom on previews, and use clearer labels such as &ldquo;Generate again&rdquo; instead of &ldquo;Regenerate&rdquo;.</li>
        </ul>

        <h2>Limitations &amp; Future Work</h2>
        <p>The sample was small (n = 3) and all participants were acquaintances of mine, so the results may be more positive than with a wider group. The system was simulated, so claims about saving computation are design intent, not measured performance, and the GenTune comparison was based on a demo only. Next steps are a full implementation with a real LLM backend, a larger controlled study with objective accuracy metrics, and a hybrid that combines sketch and voice anchoring with prompt-label editing, as participants themselves suggested.</p>
      `,
      zh: `
        <h2>我的角色</h2>
        <p>獨立完成：問題發想、重繪頁面原型、使用者研究設計、訪談分析，以及 ACM 格式的論文撰寫。論文是課程的期末產出，並非正式發表的作品。</p>
        <p><a href="https://drive.google.com/file/d/1bSA-pkcyQffBk5OyZYNYKYLqy1b0DiBl/view?usp=drive_link" target="_blank" rel="noopener">閱讀論文（PDF）</a></p>

        <h2>問題意識</h2>
        <p>我在使用 AI 時發現，「往左一點點」、「放在這附近」這類空間指令無法被理解。人習慣用手勢與大概的位置來表達，而現有的 LLM 介面卻把這些模糊的說法當成精確指令，結果就是放錯位置、反覆修正、令人挫折。</p>
        <p>問題同時來自兩端：<strong>使用者</strong>習慣用近似的方式表達，而不是給出精確位置；<strong>模型</strong>即使指令看似清楚，也常常誤解位置語言。多數既有研究只處理其中一端，沒有方法處理「模糊的意圖」與「不可靠的空間推理」同時出現的情況。</p>

        <h2>相關研究</h2>
        <ul>
          <li><strong>草圖與手勢輸入</strong>（SketchGPT、SketchFlex）：草圖用來驅動生成，但在送出前不會確認使用者的意圖。</li>
          <li><strong>模型的空間推理</strong>（Visual Sketchpad、InstructPix2Pix）：預設使用者的指令已經清楚完整。</li>
          <li><strong>提示詞修正</strong>（PromptPaint、GenTune、Promptify）：屬於被動式，先生成、再修正。</li>
        </ul>
        <p>我的做法相反：把草圖當成先與使用者確認的「錨點」，並在完整生成之前先用預覽呈現系統的理解，讓修正發生在更早、成本更低的時候。</p>

        <h2>概念：草圖定位、語音說明、預覽確認</h2>
        <p>這是一個適用於平板與桌面圖片編輯的草圖加語音介面。草圖負責「哪裡」，語音負責「做什麼」，讓每個管道做它最擅長的事。</p>
        <img src="sig-fig1.jpg" alt="互動流程：草圖、語音、預覽、確認，以及修正迴圈">
        <p class="proto-cap">互動流程。若沒有符合的預覽，使用者可以重新畫草圖、重新說明。</p>

        <h3 class="dsn-h3">1 · 以草圖做空間錨定</h3>
        <p>使用者切換到繪圖模式，圈出想處理的範圍。這不是精準的選取，更像是用手指向某個東西。草圖以半透明圖層呈現，底下的圖片依然可見，省去了用文字描述位置的麻煩。</p>
        <img src="sig-fig2.jpg" alt="參與者在畫布上圈出區域">
        <p class="proto-cap">參與者圈出路燈（任務 2）。</p>

        <h3 class="dsn-h3">2 · 語音輸入與意圖說明</h3>
        <p>位置已經由草圖處理，語音只需說明動作，例如說「移除這個」，而不是「移除畫面中央那根很大的裝飾路燈」。辨識出的文字會顯示在輸入框，讓使用者在送出前檢查並修正。</p>
        <img src="sig-fig3.jpg" alt="參與者圈出路燈後下達語音指令">
        <p class="proto-cap">參與者圈出路燈後說「Move this light」。</p>

        <h3 class="dsn-h3">3 · 視覺預覽與意圖確認</h3>
        <p>系統不會立刻生成，而是先給出三個低擬真的預覽，各自代表對草圖與語音的一種解讀。這樣能在耗費大量運算之前，先攔下誤解，例如選錯物件。</p>
        <img src="sig-fig4.jpg" alt="三個預覽選項與選擇按鈕">
        <p class="proto-cap">完整生成之前，先從三個預覽中選擇。</p>

        <h3 class="dsn-h3">4 · 漸進式修正</h3>
        <p>確認預覽後，系統才進行完整生成。若結果還需要調整，使用者可以再走一次同樣的流程，逐步接近想要的結果，不必反覆改寫文字提示詞。</p>

        <h2>研究方法</h2>
        <p>因為沒有能力串接真正的 AI，我重繪介面頁面做成原型，並進行 <strong>Wizard-of-Oz 前導研究</strong>，由我即時手動模擬系統的回應。</p>
        <ul>
          <li><strong>受試者：</strong>3 位大學生（皆為女性，年齡 22、22、23 歲），有使用數位創作工具的經驗。</li>
          <li><strong>任務：</strong>在指定位置加上一個孔蓋，以及把路燈移到另一個位置。</li>
          <li><strong>量測：</strong>NASA-TLX（認知負荷，0–100，越低越好）、SUS（可用性，0–100，68 分以上為高於平均），以及三個主題、共八題的半結構式訪談。量表的使用方式是與老師討論後決定的。</li>
          <li><strong>比較：</strong>受試者觀看 GenTune 的示範影片，作為預期中的比較，並非實際操作。</li>
        </ul>

        <h2>研究結果</h2>
        <div class="sig-stats">
          <div class="sig-stat"><b>28.3</b><span>NASA-TLX 平均<br>任務負荷低</span></div>
          <div class="sig-stat"><b>77.5</b><span>SUS 平均<br>高於平均（68）</span></div>
        </div>
        <div class="sig-tables">
          <table class="sig-t"><caption>NASA-TLX 各受試者分數（越低越好）</caption>
            <tr><th></th><th>P1</th><th>P2</th><th>P3</th><th>平均</th></tr>
            <tr><td>心智需求</td><td>30.0</td><td>10.0</td><td>70.0</td><td>36.7</td></tr>
            <tr><td>體能需求</td><td>50.0</td><td>10.0</td><td>30.0</td><td>30.0</td></tr>
            <tr><td>時間壓力</td><td>0.0</td><td>10.0</td><td>60.0</td><td>23.3</td></tr>
            <tr><td>表現</td><td>0.0</td><td>10.0</td><td>60.0</td><td>23.3</td></tr>
            <tr><td>努力程度</td><td>20.0</td><td>60.0</td><td>30.0</td><td>36.7</td></tr>
            <tr><td>挫折感</td><td>0.0</td><td>10.0</td><td>50.0</td><td>20.0</td></tr>
            <tr class="sig-sum"><td>整體</td><td>16.7</td><td>18.3</td><td>50.0</td><td>28.3</td></tr>
          </table>
          <table class="sig-t"><caption>SUS 各受試者分數（越高越好）</caption>
            <tr><th></th><th>P1</th><th>P2</th><th>P3</th><th>平均</th></tr>
            <tr class="sig-sum"><td>SUS 分數</td><td>87.5</td><td>80.0</td><td>65.0</td><td>77.5</td></tr>
            <tr><td>等級</td><td>Excellent</td><td>Good</td><td>Poor</td><td>Good</td></tr>
          </table>
        </div>
        <p class="proto-cap">樣本數只有 3 人，數字僅供方向參考，不具統計上的結論性。</p>

        <h2>主要發現</h2>
        <ul>
          <li><strong>草圖加語音很自然。</strong>三位受試者都覺得圈出範圍再開口說明非常直覺。打字會讓人過度斟酌措辭，語音則能直接說出想法。</li>
          <li><strong>預覽就像草稿。</strong>成本低、也能快速檢查，特別適合移動特定物件這類局部編輯。三個預覽剛剛好，再多就會讓選擇太多。</li>
          <li><strong>比編輯文字提示詞更有掌控感。</strong>看過 GenTune 示範後，受試者覺得直接修改一長串提示詞很脆弱，改一個字可能影響畫面的其他部分。他們也指出，在已經很清楚要改什麼、需要極度精準時，GenTune 更有優勢，並建議未來結合兩種做法。</li>
          <li><strong>介面建議：</strong>送出前顯示語音轉出的文字、預覽支援懸停放大，以及把「Regenerate」改成更清楚的「Generate again」。</li>
        </ul>

        <h2>限制與未來工作</h2>
        <p>樣本很小（n = 3），而且全都是我認識的人，結果可能比在更廣的族群中更正面。系統是人工模擬的，所以關於節省運算的說法只是設計意圖，並非實測效能；GenTune 的比較也只來自觀看示範。接下來的方向是：串接真正的 LLM 做完整實作、以更多受試者與客觀的準確度指標進行對照實驗，以及如受試者所建議的，把草圖與語音錨定結合提示詞標籤編輯，做成混合式系統。</p>
      `,
    },
    role: { en: 'Problem Framing, Prototype, User Study, Paper Writing', zh: '問題發想、原型、使用者研究、論文撰寫' },
    tags: ['HCI', 'Wizard-of-Oz', 'User Study', 'ACM-format Paper'],
    link: '',
    images: [],
  },

  'proto-01': {
    category: { en: 'UI/UX Concept', zh: 'UI/UX 概念' },
    title: { en: 'Dream Pulse — a Sleep-Aware Smart Lamp', zh: 'Dream Pulse — 睡眠感應智慧燈' },
    desc: {
      en: 'An Arduino smart-home prototype that reads bed presence and heart rate to dim, switch off and restore the bedroom light by itself.',
      zh: '用 Arduino 做的智慧居家原型，透過上下床與心率偵測，自動調暗、關閉與恢復臥室燈光。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>UX flow design, Arduino model assembly and software (Multimedia Networks final project, 3 members)</p>

        <h2>Background</h2>
        <div class="dp-cards"><div class="dp-card"><div class="dp-title">Ageing population</div><ul><li>Sub-healthy and elderly people living alone</li><li>Higher risk when moving around at night</li><li>High digital barrier to operating devices</li></ul></div><div class="dp-card"><div class="dp-title">Existing smart homes</div><ul><li>Mostly focus on device control and convenience</li><li>Little integration with personal health status</li></ul></div></div>
        <p class="dp-goal">→ A home system that integrates health data with the living environment</p>

        <h2>Concept</h2>
        <div class="dp-cards"><div class="dp-card"><div class="dp-title">Data integration</div><ul><li>Non-invasive sensing captures data</li><li>Environment sensors monitor the room</li><li>Builds a personal health and environment model</li></ul></div><div class="dp-card"><div class="dp-title">Proactive optimization</div><ul><li>Adjusts the environment to the user's physiological state</li><li>Learns user preferences</li></ul></div><div class="dp-card"><div class="dp-title">Visible health</div><ul><li>Visual charts</li><li>Alert system that notifies users of unusual health status</li></ul></div></div>

        <h2>Use Scenarios</h2>
        <div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38V12M6 30h36v8M42 30v-6a5 5 0 0 0-5-5H20v11"/><circle cx="13" cy="24" r="3.5"/></svg><span>Gets into bed at night</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>Bedroom light dims</span></div></div><div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 26h9l4-9 6 17 5-12 3 4h13"/><path d="M24 10c-2-4-9-3-9 2 0 4 5 7 9 10 4-3 9-6 9-10 0-5-7-6-9-2z" opacity=".0"/></svg><span>Heart rate drops into the normal sleeping range</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".3"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>Bedroom light turns off</span></div></div><div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38V12M6 30h36v8M42 30v-6a5 5 0 0 0-5-5H20v11"/><circle cx="13" cy="24" r="3.5"/></svg><span>Gets out of bed (night wake-up or morning)</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>Soft night light guides the way and prevents falls; bright light wakes the user in the morning</span></div></div><div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="17" y="6" width="14" height="22" rx="7"/><path d="M10 22a14 14 0 0 0 28 0M24 36v7M17 43h14"/></svg><span>Says open / close, or claps</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>All lights turn on or off</span></div></div>

        <h2>How It Works</h2>
        <p><strong>Bed presence (FSR pressure sensor)</strong> — when the user gets into bed, the light dims to a soft 10%; when the user leaves the bed, it returns to 100% for safe night-time lighting.</p>
        <p><strong>Sleep detection (heart-rate sensor)</strong> — the system counts heartbeats over 6 seconds; a clear drop (for example fewer than 10 beats in 6 seconds) is treated as falling asleep and the light is turned fully off.</p>
        <p><strong>Clap control (microphone)</strong> — the analog microphone input recognizes clapping to switch the light on or off.</p>
        <p><strong>Smooth dimming</strong> — all brightness changes fade gradually to avoid sudden bright or dark transitions.</p>
        <video controls preload="metadata" poster="dreampulse-demo-poster.jpg" playsinline style="max-width:340px;margin:1.5rem auto;"><source src="dreampulse-demo-en-web.mp4" type="video/mp4"></video>

        <h2>App Interface</h2>
        <p>I also built an App Inventor interface with a light control button and Bluetooth connect and disconnect buttons. Its block logic enables the light button after a successful connection, sends a signal (O or X) when the button is pressed or a clap is received, and disables the button when the connection drops. Linking the app with the Arduino was not completed within the project time.</p>
        <div class="dp-phone"><div class="dp-phone-top">BT List</div><div class="dp-btn dp-btn-main">Light control</div><div class="dp-btn">Connect Bluetooth</div><div class="dp-btn">Disconnect</div></div>
        <img src="dreampulse-blocks.jpg" alt="App Inventor blocks">

        <h2>Outcome</h2>
        <p>The prototype worked in a live demonstration (see the demo video above): the sensors drove the lamp as designed.</p>

        <h2>Next Steps</h2>
        <p>Link the appliance with the app through a Bluetooth HC-05 module, and build a personal health and environment model that learns user preferences from the collected data.</p>
      `,
      zh: `
        <h2>Role</h2>
        <p>UX 流程設計、Arduino 模型組裝與軟體建立（多媒體網路期末企劃專案，三人小組）</p>

        <h2>問題背景</h2>
        <div class="dp-cards"><div class="dp-card"><div class="dp-title">人口高齡化</div><ul><li>亞健康或獨居長者</li><li>夜間活動的高風險</li><li>操作的數位門檻高</li></ul></div><div class="dp-card"><div class="dp-title">現有智慧家居</div><ul><li>主要專注於設備控制與生活便利</li><li>較少與個人健康狀態整合</li></ul></div></div>
        <p class="dp-goal">→ 打造整合健康數據與居住環境的生活居家系統</p>

        <h2>企劃概念</h2>
        <div class="dp-cards"><div class="dp-card"><div class="dp-title">數據整合</div><ul><li>非侵入式感測捕捉數據</li><li>環境感測器監測環境</li><li>建立個人化的健康與環境模型</li></ul></div><div class="dp-card"><div class="dp-title">主動優化</div><ul><li>根據用戶的生理狀態調整環境</li><li>學習用戶偏好</li></ul></div><div class="dp-card"><div class="dp-title">可視化健康</div><ul><li>視覺化圖表</li><li>異常警示系統，及時提醒用戶注意健康狀況</li></ul></div></div>

        <h2>使用情景</h2>
        <div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38V12M6 30h36v8M42 30v-6a5 5 0 0 0-5-5H20v11"/><circle cx="13" cy="24" r="3.5"/></svg><span>使用者在夜間入睡時，系統偵測到上床</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>調暗臥室燈光</span></div></div><div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 26h9l4-9 6 17 5-12 3 4h13"/><path d="M24 10c-2-4-9-3-9 2 0 4 5 7 9 10 4-3 9-6 9-10 0-5-7-6-9-2z" opacity=".0"/></svg><span>心率下降至正常睡眠範圍</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".3"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>關閉臥室燈光</span></div></div><div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38V12M6 30h36v8M42 30v-6a5 5 0 0 0-5-5H20v11"/><circle cx="13" cy="24" r="3.5"/></svg><span>系統偵測到使用者下床（半夜醒來或早晨起床）</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>柔和夜燈引導、防止跌倒；早晨以明亮燈光喚醒使用者</span></div></div><div class="dp-flow"><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="17" y="6" width="14" height="22" rx="7"/><path d="M10 22a14 14 0 0 0 28 0M24 36v7M17 43h14"/></svg><span>使用者說 open / close 或拍手</span></div><div class="dp-arrow">→</div><div class="dp-node"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 34v-3c-4-2-7-6-7-11a13 13 0 0 1 26 0c0 5-3 9-7 11v3zM19 40h10M21 44h6"/></svg><span>開啟或關閉全部的燈光</span></div></div>

        <h2>技術執行</h2>
        <p><strong>上下床偵測（FSR 壓力感測）</strong>：偵測到上床時，燈光自動調暗至 10% 柔和亮度；離開床面後恢復至 100% 亮度，提供夜間安全照明。</p>
        <p><strong>心率判讀入睡（心率感測器）</strong>：持續統計 6 秒內的心跳次數，若顯著下降（例如 6 秒內少於 10 下）即視為入睡，自動完全關閉燈光。</p>
        <p><strong>聲控燈光（拍手偵測）</strong>：用麥克風類比輸入辨識拍手聲的跳動特徵，以拍手開關燈光。</p>
        <p><strong>平滑調光</strong>：所有亮度變化都以平滑方式過渡，避免突然變亮或變暗造成不適。</p>
        <video controls preload="metadata" poster="dreampulse-demo-poster.jpg" playsinline style="max-width:340px;margin:1.5rem auto;"><source src="dreampulse-demo-zh-web.mp4" type="video/mp4"></video>

        <h2>App 介面</h2>
        <p>我另外用 App Inventor 做了控制介面，包含燈光控制按鈕、藍牙連線與斷開連線按鈕。程式邏輯：連線成功後啟用燈光按鈕；按下按鈕或收到拍手聲時傳送訊號（O 或 X）；連線中斷時停用按鈕。App 與 Arduino 的串接在專案時間內未能完成。</p>
        <div class="dp-phone"><div class="dp-phone-top">BT List</div><div class="dp-btn dp-btn-main">燈光控制</div><div class="dp-btn">藍牙連線</div><div class="dp-btn">斷開連線</div></div>
        <img src="dreampulse-blocks.jpg" alt="App Inventor blocks">

        <h2>成果</h2>
        <p>原型在現場展示中成功運作（見上方示範影片）：感測器能依設計驅動燈光。</p>

        <h2>未來精進</h2>
        <p>使用藍牙 HC-05 讓智慧家電與 App 介面連動，並建立個人化的健康與環境模型，從數據中學習用戶偏好。</p>
      `,
    },
    role: { en: 'UX Flow, Arduino Assembly, Software', zh: 'UX 流程設計、Arduino 組裝、軟體' },
    tags: ['Arduino', 'FSR Sensor', 'Heart-rate Sensor', 'App Inventor'],
    link: '',
    images: [],
  },

  'exhibit-01': {
    category: { en: 'Exhibition', zh: '展覽創作' },
    title: { en: 'life in mind — a Four-Screen Video Installation', zh: 'life in mind — 四面螢幕影像裝置' },
    time: { en: 'December 2024', zh: '2024 年 12 月' },
    desc: {
      en: 'A wooden box with a screen on each of its four sides, playing four videos of everyday life, like the many facets of a human brain.',
      zh: '一個木箱，四面各有一個螢幕，播放四支生活情境的影片，像人類大腦呈現生活的多重面相。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>Co-creator with 郭謹瑚 (ITlab Vice President), as the group <em>PARENTS</em>. We co-created the shooting and the script for each video; the <strong>editing and color grading of all four videos were my own work</strong>. The work was shown at ITlab&rsquo;s 15th annual exhibition, which I led as ITlab President.</p>

        <h2>Concept</h2>
        <p>Everyone has many ways of pursuing life. We packed collected scenes of daily life into a wooden box, so that the space works like a human brain, showing the many sides of a person and a rich inner world.</p>
        <p>Four screens, four fragments:</p>
        <ul>
          <li><strong>Running at Full Speed</strong> (高速運轉): it is okay to stop.</li>
          <li><strong>Food Special</strong> (美食特輯): a source of happiness.</li>
          <li><strong>Memory of the Sea</strong> (海的記憶): a healing, fleeting moment.</li>
          <li><strong>Hedgehog Life</strong> (刺蝟人生): the me of right now is good too.</li>
        </ul>
        <p>Through them we wanted to say: even under the pressure of society, people still hold a warm longing for life and keep searching for the freedom and desire deep inside.</p>

        <h2>Installation</h2>
        <p>A wooden box serves as the space, with a screen on each of its four sides. It sits on a square table covered with a tablecloth, so the fragmented clips feel like looking into a small, private room.</p>
        <div class="lim-photo"><img src="lim-exhibit-photo.jpg" alt="The installation on display"></div>
        <p class="proto-cap">The work on display at the exhibition.</p>
        <div class="lim-photo"><iframe src="https://www.youtube-nocookie.com/embed/nfn-iqoPgL4" title="Life In Mind - exhibition" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
        <p class="proto-cap">Exhibition footage.</p>

        <h2>The Four Videos</h2>
        <div class="lim-grid">
          <figure><iframe src="https://www.youtube-nocookie.com/embed/xhUAXwI7xTs" title="Life In Mind - speed" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>Running at Full Speed</figcaption></figure>
          <figure><iframe src="https://www.youtube-nocookie.com/embed/zXvS7HYF_tw" title="Life In Mind - food" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>Food Special</figcaption></figure>
          <figure><iframe src="https://www.youtube-nocookie.com/embed/aNXgXGAHhvU" title="Life In Mind - sea" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>Memory of the Sea</figcaption></figure>
          <figure><iframe src="https://www.youtube-nocookie.com/embed/kTwCEDHstX0" title="Life In Mind - hedgehog" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>Hedgehog Life</figcaption></figure>
        </div>

        <h2>Audience Interaction</h2>
        <p>We added an audience platform on Padlet, with a signboard next to the box that guides visitors to the page, so viewers can leave their own responses after watching.</p>

        <h2>Process</h2>
        <ul>
          <li>Shot the four videos and wrote their scripts together; I edited and color-graded all of them</li>
          <li>Designed the title cards</li>
          <li>Built the wooden box</li>
          <li>Set up the Padlet page and its guide sign</li>
          <li>Tested the playback equipment</li>
        </ul>

        <h2>Exhibition</h2>
        <p>Shown at ITlab&rsquo;s 15th annual exhibition 《把自己塞進地球的方法》 (December 2024).</p>
      `,
      zh: `
        <h2>我的角色</h2>
        <p>與郭謹瑚（ITlab 副主席）共同創作（組別名稱 PARENTS）。每支影片的拍攝與內容腳本由我們共同創作，<strong>四支影片的剪輯與調色則是我個人完成</strong>。作品於 ITlab 第 15 屆年展展出，該屆年展由我擔任 ITlab 主席帶領。</p>

        <h2>概念</h2>
        <p>每個人都有多種追求生活的方式。我們把搜集到的各種生活情境塞進一個木箱，讓這個空間像人類的大腦，呈現人在生活中的多重面相與豐富的內在世界。</p>
        <p>四個螢幕，四段碎片：</p>
        <ul>
          <li><strong>《高速運轉》</strong>：停下來也很好。</li>
          <li><strong>《美食特輯》</strong>：快樂的來源。</li>
          <li><strong>《海的記憶》</strong>：療癒的瞬息。</li>
          <li><strong>《刺蝟人生》</strong>：現在的我也很好。</li>
        </ul>
        <p>我們想透過這些內容傳達：即使在社會的壓抑下，人們依然心懷對生活的熱切嚮往，不斷追尋內心深處的自由與渴望。</p>

        <h2>呈現方式</h2>
        <p>以一個木箱作為空間，四面都有螢幕。木箱放在鋪著桌巾的四方桌上，讓這些碎片化的影像，像是窺看一個小小的私人房間。</p>
        <div class="lim-photo"><img src="lim-exhibit-photo.jpg" alt="作品展出記錄"></div>
        <p class="proto-cap">作品在展場的展出情況。</p>
        <div class="lim-photo"><iframe src="https://www.youtube-nocookie.com/embed/nfn-iqoPgL4" title="Life In Mind - exhibition" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
        <p class="proto-cap">展場紀錄。</p>

        <h2>四支影片</h2>
        <div class="lim-grid">
          <figure><iframe src="https://www.youtube-nocookie.com/embed/xhUAXwI7xTs" title="Life In Mind - speed" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>《高速運轉》</figcaption></figure>
          <figure><iframe src="https://www.youtube-nocookie.com/embed/zXvS7HYF_tw" title="Life In Mind - food" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>《美食特輯》</figcaption></figure>
          <figure><iframe src="https://www.youtube-nocookie.com/embed/aNXgXGAHhvU" title="Life In Mind - sea" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>《海的記憶》</figcaption></figure>
          <figure><iframe src="https://www.youtube-nocookie.com/embed/kTwCEDHstX0" title="Life In Mind - hedgehog" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption>《刺蝟人生》</figcaption></figure>
        </div>

        <h2>觀眾互動</h2>
        <p>我們另外架設了 Padlet 觀眾互動平台，並在木箱旁放上介面指引牌，引導觀眾在看完之後留下自己的回應。</p>

        <h2>製作過程</h2>
        <ul>
          <li>共同拍攝四支影片、撰寫內容腳本；四支影片的剪輯與調色由我個人完成</li>
          <li>設計字卡</li>
          <li>製作木箱</li>
          <li>架設 Padlet 頁面與指引牌</li>
          <li>確認播放設備運作正常</li>
        </ul>

        <h2>展覽</h2>
        <p>於 ITlab 第 15 屆年展《把自己塞進地球的方法》（2024 年 12 月）展出。</p>
      `,
    },
    role: { en: 'Co-creator (shooting, scripts), Video Editing and Color Grading, Exhibition Lead', zh: '共同創作（拍攝、腳本）、影片剪輯與調色、年展主席' },
    tags: ['Installation', 'Video', 'Exhibition', 'Padlet'],
    link: '',
    images: [],
  },

};
