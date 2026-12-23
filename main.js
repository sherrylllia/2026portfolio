// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── PROJECT DATA ──
const projects = {
  'graduation': {
    category: { en: 'Graduation Project', zh: '畢業專題' },
    title: { en: 'Pathways in Bloom', zh: '阡陌．盛放' },
    desc: { en: 'Re-imagining traditional Taiwanese ironwork through tech-art to revitalize urban collective memories.', zh: '以科技藝術重新詮釋台灣傳統鐵窗花，在光影與互動間重塑城市歷史記憶。' },
    overview: {
      en: `
        <h2>Role </h2> 
        <p>Project Manager</p>
    
        <h2>Concept</h2>
        <p>Iron window grilles (鐵窗花) are one of Taiwan's most ordinary yet resilient urban features — cold metal that has quietly guarded warm domestic life for decades. Each window and its shadow carries a trace of everyday living. Our team reimagined this vernacular craft through light, projection, and interaction, inviting visitors into the alleys ("阤陌") to witness the city's memory quietly bloom again.</p>
    
        <h2>Experience Highlights</h2>
        <p>Window Grille Drawing Station — visitors sketch their own grille pattern, turning passive viewing into hands-on making</p>
        <p>Dynamic Streetscape Wall — a projected, responsive wall that reconstructs an old-town alley atmosphere</p>
        <p>Semi-3D Projection House — a physical house structure layered with projection mapping, blending built form and digital image</p>

        <h2>Approach</h2>
        <p>The exhibition begins with a static timeline tracing the grilles' history, layered with text narration and NFC-triggered audio, then moves into interactive stations where visitors draw grille patterns and co-build the streetscape — shifting them from observers to participants in reviving this traditional craft.</p>
        
        <h2>Outcome</h2>
        <p>Through digital media, the project sought to re-translate Taiwan's iron-grille aesthetic for a new generation — bridging the memory gap between old and new eras, and letting a fading craft bloom again in people's hearts.</p>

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
        <h2>Role </h2> 
        <p>專案負責人 PM</p>
    
        <h2>Concept</h2>
        <p>鐵窗花,是台灣街景裡最平凡卻最堅韌的風景。它們以冷冽之身,守護著幾十年來溫熱的人情與日常。一窗一影,都是生活的筆觸。我們團隊以鐵窗花為題,透過光影、投影與互動的手法重新詮釋這項傳統工藝,帶領觀眾走進阤陌之中,看見城市的記憶靜靜盛放。</p>
    
        <h2>體驗特色</h2>
        <p>窗花繪製體驗：觀者可在電腦上透過畫筆與鏡射等繪畫功能，隨心所欲打造對稱又具個人特色的窗花圖騰。</p>
        <p>動態街景牆：繪製好的窗花將投射在老屋窗框上，觀者將在道地的台灣街景上看到自己獨一無二的創作。</p>
        <p>半立體投影房屋：透過凸出的投影設計，觀者可近距離欣賞自己的窗花創作並拍照留念。</p>

        <h2>執行方式</h2>
        <p>展覽從靜態展區的時間軸出發,結合文字敘事與 NFC 聲音互動,帶領觀眾一窺鐵窗花在各個年代角落的足跡;接著透過繪製窗花、共築街景等互動體驗,讓觀眾從單純的參觀者,轉變為讓這份傳統之美重新綻放的參與者。</p>

        <h2>成果與期許</h2>
        <p>我們期待《阤陌・盛放》能透過數位媒介,將台灣傳統鐵窗花美學重新轉譯,承接起新舊時代的記憶斷層,並交融現代數位技術與傳統人文情懷,讓鐵窗花之美跨越時空的限制,再次於新時代與大眾的心底盛放。</p>

        <h2>展覽影片</h2>
        <video controls preload="metadata" poster="ironwindow-poster.jpg" playsinline>
          <source src="ironwindow.mp4" type="video/mp4">
        </video>
        <p><a href="https://1drv.ms/v/c/a417d2bb2f0f9558/IQDnVTAQMUD7T7FxAc1nFnyHAelT4DTi6_vI83DJxFFf8Ts?e=ZYF5Cz" target="_blank" rel="noopener">在 OneDrive 觀看</a></p>

        <h2>Wireframe</h2>
        <img src="1-1.png" alt="Wireframe">
        <img src="1-2.png" alt="Wireframe">
        <img src="1-3.png" alt="Wireframe">

        <h2>現場照片</h2>
        <img src="1-4.jpg" alt="Exhibition Photos">
        <img src="1-5.jpg" alt="Exhibition Photos">
        <img src="1-6.jpg" alt="Exhibition Photos">
      `,
      
    
    },
    role: { en: 'Project Manager (Finance & Logistics), UX Researcher, Storytelling Designer ', zh: '專案管理、總務、UX 研究員、故事牆設計' },
    tags: ['PM','GA','UX Research', 'UI Design', 'Figma'],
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
        <p>FinTech Department, UI Project Intern</p>

        <h2>Background</h2>
        <p>During my internship at Hua Nan Bank's FinTech department, I noticed customers frequently contacted support with basic how-to questions about mobile and online banking — account opening, loan applications, and digital account services. There was no self-serve resource walking them through these flows.</p>

        <h2>My Role</h2>
        <p>Mapped out the existing banking flows across the mobile app and online banking platform, identifying the steps where users commonly got stuck.</p>
        <p>Designed the step-by-step UI and page structure in Figma, breaking each flow into clear, numbered instructions.</p>
        <p>Built and deployed the interactive tutorial website using Weba.</p>

        <h2>Outcome</h2>
        <p>Delivered a self-serve tutorial site covering all three core banking functions, giving both new and existing customers a clear reference for completing common banking tasks without contacting customer service.</p>

        <h2>Link</h2>
        <a href="https://www.hncb.com.tw/wps/portal/HNCB/">https://www.hncb.com.tw/wps/portal/HNCB/</a>

        <h2>Wireframe</h2>
        <img src="2-1.png" alt="Wireframe">
        <img src="2-2.png" alt="Wireframe">
        
        `,
      zh: `
        <h2>角色</h2>
        <p>金融科技部 UI 專案實習人員</p>

        <h2>專案背景</h2>
        <p>在華南銀行金融科技部實習期間，我發現客戶經常因為不熟悉行動銀行與網路銀行的操作流程（線上開戶、貸款申請、數位帳戶服務等）而聯繫客服，但當時並沒有一個自助式的教學資源可以引導使用者。</p>

        <h2>我的角色</h2>
        <p>梳理行動銀行與網路銀行既有的操作流程，找出使用者最容易卡關的步驟。</p>
        <p>在 Figma 上規劃步驟式 UI 介面與頁面結構，將每個流程拆解成清楚、編號的操作說明。</p>
        <p>使用 Weba 建置並上線這個互動式教學網站。</p>

        <h2>成果</h2>
        <p>完成一個涵蓋三項核心銀行功能的自助教學網站，讓新舊客戶都能清楚參考、自行完成常見的銀行業務，不需另外聯繫客服。</p>

        <h2>Link</h2>
        <a href="https://www.hncb.com.tw/wps/portal/HNCB/">https://www.hncb.com.tw/wps/portal/HNCB/</a>

        <h2>Wireframe</h2>
        <img src="2-1.png" alt="Wireframe">
        <img src="2-2.png" alt="Wireframe">
      `,
    },
    role: { en: 'UI/UX Designer, Content Designer', zh: 'UI/UX 設計師、內容設計' },
    tags: ['FinTech', 'Internship', 'Figma', 'Weba'],
    link: 'https://www.huana.com.tw/tw/index.html',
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
        <h2>Background</h2>
        <p>For young renters, co-living is often the balance between rent and quality of life. We designed this app to address the pain points of both finding a rental and finding a compatible roommate in one connected experience.</p>

        <h2>Design Focus</h2>
        <p><strong>Finding a Rental</strong></p>
        <p>Map-based property search</p>
        <p>Filtering by conditions</p>
        <p>Reviews and communication system</p>
        <p><strong>Finding a Roommate</strong></p>
        <p>Roommate-matching design</p>
        <p>Personality-test-based matching results</p>
        <p>Custom filtering by preferences</p>
        <p>Reviews and communication system</p>

        <h2>Tools</h2>
        <p>Figma</p>
      `,
      zh: `
        <h2>專案背景</h2>
        <p>「你的理想家與最佳室友，一站搞定！」我們發現對於年輕人來說，「合租」是租金與生活品質的平衡，所以嘗試設計出這類型的服務 App 來解決現有的問題。</p>

        <h2>設計重點</h2>
        <p><strong>一、找租屋</strong></p>
        <p>地圖找房功能設計</p>
        <p>條件篩選功能</p>
        <p>評價、交流系統</p>
        <p><strong>二、找室友</strong></p>
        <p>篩選室友方式設計</p>
        <p>透過心理測驗推送結果</p>
        <p>自行設定條件篩選</p>
        <p>評價、交流系統</p>

        <h2>使用工具</h2>
        <p>Figma</p>
      `,
    },
    role: { en: 'UI/UX Designer', zh: 'UI/UX 設計師' },
    tags: ['Rental', 'Roommate Matching', 'Design System'],
    link: 'https://reurl.cc/46EmV3',
    images: ['3-1.png'],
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
        <p>My first idea was for the whole cart to be the robot, able to fetch items or lead shoppers to them. The team felt this was too costly and technically unrealistic, so we scaled it down to a cart-mounted assistant. Reaching items on high shelves remained unsolved. After discussion we added on-cart checkout, which also removed the hassle of the checkout line.</p>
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
        <p>我一開始的想法是整台購物車就是機器人，可以幫忙拿東西或帶人去找商品。組內討論後認為建置成本與技術都不可行，因此改為裝在購物車上的助理。「拿不到貨架上的東西」這個問題仍沒有解決；討論後我們加入購物車上直接結帳的功能，順便解決結帳的麻煩。</p>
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
        <p>Questionnaire design, payment flow and merchant-map filter redesign, final presentation (group project)</p>

        <h2>Background</h2>
        <p>I often use Culture Coin to buy tickets and found the payment flow frustrating. After running a questionnaire and interviews, we found the problem was bigger than payment: the app's information architecture made it hard to discover interested shops that accept Culture Coin, since the map could only show nearby stores.</p>

        <h2>What I Did</h2>
        <p>Designed the questionnaire.</p>
        <p>Based on the questionnaire results organized by teammates, redesigned the payment flow.</p>
        <p>Redesigned the information architecture of the filter for the Culture Coin merchant map.</p>
        <p>Prepared the slides and presented the project.</p>

        <h2>Outcome</h2>
        <p>Survey responses suggested that adding the filter noticeably improved user satisfaction. It taught me that the problem I first assumed was only a small part of the real one.</p>
      `,
      zh: `
        <h2>Role</h2>
        <p>問卷設計、付款流程與商家地圖 filter 重新設計、簡報與 present（小組作業）</p>

        <h2>專案背景</h2>
        <p>我自己常用文化幣買票，覺得付款流程不好用。進行問卷與訪談後發現，問題不只是付款：APP 的資訊架構也不好，地圖只能查附近店家，很難找到有興趣又能使用文化幣的店家。</p>

        <h2>我的工作</h2>
        <p>設計問卷。</p>
        <p>根據組員整理的問卷成果，重新設計付款流程。</p>
        <p>重新設計文化幣適用商家地圖的 filter 資訊架構。</p>
        <p>製作簡報並負責 present。</p>

        <h2>成果</h2>
        <p>問卷回覆顯示，加上 filter 功能後使用者滿意度提升不少。這個專案讓我體會到，自己原本以為的問題，其實只是整體問題的一小部分。</p>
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
    desc: {
      en: 'An interaction concept that combines sketching and speech to clarify vague spatial instructions given to AI, studied through a Wizard-of-Oz user study.',
      zh: '結合草圖與語音，釐清使用者對 AI 模糊空間指令的互動概念，並以 Wizard-of-Oz 方式進行使用者研究。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>Independent project: problem framing, prototype redrawing, user study design, interview analysis and paper writing</p>

        <h2>Problem</h2>
        <p>While using AI myself, I noticed that an instruction like "a little to the left" cannot be understood. This gap between what people mean spatially and what AI can interpret became the starting point.</p>

        <h2>Concept</h2>
        <p><strong>Spatial Anchoring</strong></p>
        <p><strong>Intent Probing</strong></p>
        <p><strong>Progressive Refinement</strong></p>
        <p>Users sketch and speak together, and the system narrows down what they mean step by step.</p>

        <h2>Method</h2>
        <p>I did not have the means to integrate a real AI model, so I redrew interface pages as a prototype and ran a Wizard-of-Oz user study. I analyzed pilot interviews, used the NASA-TLX scale after discussing how to apply it with my advisor, and wrote a short paper in ACM format. This is an interaction concept tested with a prototype, not a built AI system.</p>
      `,
      zh: `
        <h2>Role</h2>
        <p>獨立完成：問題發想、重繪頁面原型、使用者研究設計、訪談分析、論文撰寫</p>

        <h2>問題意識</h2>
        <p>我在使用 AI 時發現，「往左一點點」這類空間指令無法被理解。人想表達的空間意圖和 AI 能理解的內容之間存在落差，這就是這個專案的起點。</p>

        <h2>概念</h2>
        <p><strong>Spatial Anchoring</strong></p>
        <p><strong>Intent Probing</strong></p>
        <p><strong>Progressive Refinement</strong></p>
        <p>使用者同時用草圖與語音表達，系統再逐步釐清他想表達的意思。</p>

        <h2>研究方法</h2>
        <p>因為沒有能力串接真正的 AI，我重繪介面頁面做成原型，以 Wizard-of-Oz 方式進行使用者研究，分析前導訪談，並在與老師討論量表用法後使用 NASA 量表，最後以 ACM 格式撰寫短篇論文。這是以原型驗證的互動概念，並非實際串接 AI 的完整系統。</p>
      `,
    },
    role: { en: 'Problem Framing, Prototype, User Study, Paper Writing', zh: '問題發想、原型、使用者研究、論文撰寫' },
    tags: ['HCI', 'Wizard-of-Oz', 'User Study', 'ACM Paper'],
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
    desc: {
      en: 'A box with a screen on each of its four sides, each playing a video that shows one side of my mind.',
      zh: '一個箱子，四面各有一個螢幕，播放四支影片，呈現我大腦的四個面向。',
    },
    overview: {
      en: `
        <h2>Role</h2>
        <p>Co-creator (made with a friend); also President of ITlab, leading the exhibition</p>

        <h2>Concept</h2>
        <p>A box with a screen on each side plays four videos. Each video stands for one part of me, together showing four facets of my mind.</p>

        <h2>Exhibition</h2>
        <p>Shown at ITlab's 15th annual exhibition 《把自己塞進地球的方法》 (December 2024), which I led as ITlab President.</p>
      `,
      zh: `
        <h2>Role</h2>
        <p>共同創作（與一位朋友合作）；同時為 ITlab 主席，帶領本屆年展</p>

        <h2>概念</h2>
        <p>一個箱子，四面各有一個螢幕，播放四支影片。每支影片代表我的一個部分，合起來呈現我大腦的四個面向。</p>

        <h2>展覽</h2>
        <p>於 ITlab 第 15 屆年展《把自己塞進地球的方法》（2024 年 12 月）展出，該屆年展由我擔任主席帶領。</p>
      `,
    },
    role: { en: 'Co-creator, Exhibition Lead', zh: '共同創作、年展主席' },
    tags: ['Installation', 'Video', 'Exhibition'],
    link: '',
    images: [],
  },

};

// ── OVERLAY ──
const overlay = document.getElementById('projectOverlay');
const overlayBackdrop = document.getElementById('overlayBackdrop');
const overlayClose = document.getElementById('overlayClose');

function openOverlay(projectId) {
  const p = projects[projectId];
  if (!p) return;
  const lang = currentLang;

  document.getElementById('overlayCategory').textContent = p.category[lang] || p.category.en;
  document.getElementById('overlayTitle').textContent = p.title[lang] || p.title.en;
  document.getElementById('overlayDesc').textContent = p.desc[lang] || p.desc.en;
  document.getElementById('overlayOverview').innerHTML = p.overview[lang] || p.overview.en;
  document.getElementById('overlayRole').textContent = p.role[lang] || p.role.en;

  const overviewLabel = { en: 'Overview', zh: '專案概述' };
  const roleLabel = { en: 'My Role', zh: '我的角色' };
  const linkLabel = { en: 'View Full Project', zh: '查看完整專案' };
  document.getElementById('overlayOverviewLabel').textContent = overviewLabel[lang];
  document.getElementById('overlayRoleLabel').textContent = roleLabel[lang];
  document.getElementById('overlayLinkText').textContent = linkLabel[lang];

  const tagsEl = document.getElementById('overlayTags');
  tagsEl.innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');

  const imagesEl = document.getElementById('overlayImages');
  imagesEl.innerHTML = p.images.length
    ? p.images.map(src => `<img src="${src}" alt="">`).join('')
    : '';

  const linkEl = document.getElementById('overlayLink');
  linkEl.href = p.link || '#';
  linkEl.style.display = p.link ? '' : 'none';

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOverlay() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

overlayClose.addEventListener('click', closeOverlay);
overlayBackdrop.addEventListener('click', closeOverlay);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });

// ── ATTACH OVERLAY TO PROJECT ITEMS ──
document.querySelectorAll('.project-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const id = item.getAttribute('data-project');
    if (id) openOverlay(id);
  });
});

// ── i18n TRANSLATIONS ──
const translations = {
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'UI/UX Designer — Based in Taipei',
    'hero.sub': 'Transforming complex problems into intuitive and beautiful user experiences.',
    'hero.status.label': 'Status',
    'hero.status.value': 'Open to opportunities',
    'hero.expertise.label': 'Expertise',
    'hero.exp.label': 'Experience',
    'hero.exp.value': '2+ years internship',
    'about.label': 'About me',
    'about.headline': 'About me',
    'about.p1': 'Hi, I\'m <strong>Sherry</strong>, a UI/UX designer who loves solving problems. I believe great design is not just about visual aesthetics — it\'s about making users feel intuitive, seamless, and delightful.',
    'about.p2': 'During my internship at Hua Nan Bank as a UI Design intern, I was responsible for interface design and icon creation across multiple projects. I excel at finding the right balance between business goals and user needs.',
    'about.p3': 'Outside of work, I enjoy photography 📷 music 🎵 stargazing 🔭 and traveling 🧳.',
    'about.edu.label': 'Education',
    'about.edu.major': 'Department of Advertising',
    'about.edu.double': 'Double Major｜Digital Content & Technology',
    'about.edu.minor': 'Former Minor｜Korean Language & Literature (TOPIK I Level 2)',
    'about.stat1': 'Projects',
    'about.stat2': 'Years of internship',
    'projects.label': 'Selected Works',
    'projects.title': 'My Design Cases',
    'projects.featured.badge': 'Graduation Project',
    'projects.featured.title': 'Graduation Project: Pathways in Bloom',
    'projects.featured.desc': 'Resilient frames, warm memories. An interactive journey through Taiwan’s flourishing ironwork heritage.',
    'projects.uiux.01.title': 'Hua Nan Bank — Banking Tutorial Website',
    'projects.uiux.02.title': 'Undiscovered Taipei — App Redesign',
    'projects.uiux.03.title': 'HomeMate — a rental & roommate-matching app design',
    'projects.uiux.04.title': 'Cartie — a Shopping Assistant Robot for the Supermarket',
    'projects.uiux.05.title': 'Culture Coin App — Redesign',
    'projects.research.01.title': 'Spatial Intent Grounding — Sketch + Speech for Clarifying Spatial Intent',
    'projects.proto.01.title': 'Dream Pulse — a Sleep-Aware Smart Lamp',
    'projects.exhibit.01.title': 'life in mind — a Four-Screen Video Installation',
    'skills.label': 'Expertise',
    'skills.title': 'What I Do',
    'skills.uxresearch': 'Questionnaires and interviews, usability testing, information architecture, and a Wizard-of-Oz user study with interview analysis — turning findings into design decisions.',
    'skills.uidesign': 'Building refined visual languages, from component design to complete Design Systems.',
    'skills.adcampaign.title': 'Advertising & Campaign Strategy',
    'skills.adcampaign': 'Planning integrated PR and marketing campaigns — from audience insight to core message and execution.',
    'skills.frontend.title': 'Front-End Development',
    'skills.frontend': 'Building interactive interfaces and small web apps with JavaScript, HTML, and CSS.',
    'skills.photography.title': 'Photography',
    'skills.photography': 'Capturing portraits and everyday moments with an eye for light, composition, and story.',
    'skills.curation.title': 'Exhibition Curation',
    'skills.curation': 'Planning and coordinating exhibitions — from concept and spatial design to on-site execution.',
    'contact.label': 'Contact me',
    'contact.cta': 'Have a great idea?<br>Let\'s <em>design it</em><br>together.',
    'contact.name': 'Name',
    'contact.name.ph': 'Your name',
    'contact.subject': 'Subject',
    'contact.subject.ph': 'Collaboration, job opportunity…',
    'contact.message': 'Message',
    'contact.message.ph': 'Tell me your idea…',
    'contact.send': 'Send Message',
    'footer.left': '© 2025 Sherry Liang. All rights reserved.',
    'footer.right': 'Designed with intention · Built with care',
  },
  zh: {
    'nav.about': '關於',
    'nav.projects': '作品',
    'nav.skills': '技能',
    'nav.contact': '聯絡',
    'hero.eyebrow': 'UI/UX 設計師 — 在台北',
    'hero.sub': '專注於使用者體驗設計，將複雜的問題轉化為直覺且美麗的解決方案。',
    'hero.status.label': '現況',
    'hero.status.value': '接受合作邀約',
    'hero.expertise.label': '專長',
    'hero.exp.label': '年資',
    'hero.exp.value': '2+ 年實習經驗',
    'about.label': 'About me',
    'about.headline': '關於我',
    'about.p1': '嗨，我是 <strong>Sherry</strong>，一位熱愛解決問題的 UI/UX 設計師。我相信好的設計不只是視覺上的美感，更是能讓使用者在使用產品時感受到直覺、流暢與愉悅。',
    'about.p2': '過去的實習經驗中，我在華南銀行擔任 UI 設計實習生，負責過多個專案的介面設計與 icon 的建立。我擅長在商業目標與使用者需求之間找到最佳平衡點。',
    'about.p3': '工作以外，我喜歡攝影📷 音樂🎵 天文觀星🔭 旅遊🧳。',
    'about.edu.label': '學歷 Education',
    'about.edu.major': '廣告學系',
    'about.edu.double': '雙主修｜數位內容與科技學士學位學程',
    'about.edu.minor': '曾輔系｜韓國語文學系（TOPIK I 2級）',
    'about.stat1': '完成專案',
    'about.stat2': '實習年資經驗',
    'projects.label': '精選作品',
    'projects.title': '我的設計案例',
    'projects.featured.badge': '畢業專題',
    'projects.featured.title': '畢業專題展覽：阡陌．盛放',
    'projects.featured.desc': '以科技藝術重新詮釋台灣傳統鐵窗花，在光影與互動間重塑城市集體記憶。',
    'projects.uiux.01.title': '華南銀行 行動銀行・網路銀行操作教學網站',
    'projects.uiux.02.title': '「現在玩台北」App Redesign',
    'projects.uiux.03.title': '居然有你 — 租屋與室友匹配 app 設計',
    'projects.uiux.04.title': 'Cartie — 超市購物助理機器人',
    'projects.uiux.05.title': '文化幣 APP Redesign',
    'projects.research.01.title': 'Spatial Intent Grounding — 草圖加語音釐清空間意圖',
    'projects.proto.01.title': 'Dream Pulse — 睡眠感應智慧燈',
    'projects.exhibit.01.title': 'life in mind — 四面螢幕影像裝置',
    'skills.label': 'Expertise',
    'skills.title': '我能做什麼',
    'skills.uxresearch': '問卷與訪談、可用性測試、資訊架構，以及 Wizard-of-Oz 使用者研究與訪談分析，將研究發現轉化為設計決策。',
    'skills.uidesign': '建立精緻一致的視覺語言，從元件設計到完整的 Design System。',
    'skills.adcampaign.title': '廣告企劃',
    'skills.adcampaign': '規劃整合行銷與公關企劃，從受眾洞察到核心訊息與執行方案。',
    'skills.frontend.title': '前端開發',
    'skills.frontend': '使用 JavaScript、HTML、CSS 打造互動介面與小型網頁應用。',
    'skills.photography.title': '攝影',
    'skills.photography': '以光線、構圖與敘事捕捉人像與日常時刻。',
    'skills.curation.title': '藝術策展',
    'skills.curation': '規劃並統籌展覽，從概念發想、空間設計到現場執行。',
    'contact.label': 'Contact me',
    'contact.cta': '有個好想法？<br>一起把它<br><em>設計出來</em>',
    'contact.name': '姓名',
    'contact.name.ph': '你的名字',
    'contact.subject': '主旨',
    'contact.subject.ph': '合作提案、工作機會…',
    'contact.message': '訊息',
    'contact.message.ph': '告訴我你的想法…',
    'contact.send': '送出訊息',
    'footer.left': '© 2025 Sherry Liang. 保留所有權利。',
    'footer.right': '用心設計 · 細心打造',
  },
};

const specialHandlers = {
  'about.p1': el => el.innerHTML = translations[currentLang]['about.p1'],
  'about.p2': el => el.innerHTML = translations[currentLang]['about.p2'],
  'about.p3': el => el.innerHTML = translations[currentLang]['about.p3'],
  'contact.cta': el => el.innerHTML = translations[currentLang]['contact.cta'],
};

let currentLang = 'en';

function applyTranslations(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (specialHandlers[key]) {
      specialHandlers[key](el);
    } else if (t[key]) {
      el.textContent = t[key];
    }
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key]) el.placeholder = t[key];
  });
  document.getElementById('currentLang').textContent = lang.toUpperCase();
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('lang', lang);
}

// ── DROPDOWN ──
const langToggle = document.getElementById('langToggle');
const langDropdown = document.getElementById('langDropdown');
langToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  langDropdown.classList.toggle('open');
});
document.addEventListener('click', () => langDropdown.classList.remove('open'));
document.querySelectorAll('.lang-option').forEach(btn => {
  btn.addEventListener('click', () => {
    applyTranslations(btn.dataset.lang);
    langDropdown.classList.remove('open');
  });
});

// ── INIT ──
const savedLangRaw = localStorage.getItem('lang');
const savedLang = (savedLangRaw === 'zh' || savedLangRaw === 'en') ? savedLangRaw : 'en';
applyTranslations(savedLang);