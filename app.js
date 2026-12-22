const STORE = "lingua_ultimate_3";
const defaultState = {done:[],words:[],notes:[],drafts:[],wrong:[],journal:"",dark:false,streak:1};
let state = loadState();
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch(e){return {...defaultState}}}
function save(){localStorage.setItem(STORE,JSON.stringify(state));}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
const pages={
 dashboard:["Your learning space","A calm place to build skills, one lesson at a time."],
 english:["English Academy","學測進階英文、核心單字、多義字與國際英文。"],
 japanese:["Japanese Academy","從假名到 JLPT，建立真正能使用的日語能力。"],
 korean:["Korean Academy","從韓文字母、發音規則到 TOPIK 與日常溝通。"],
 business:["Business Academy","國際行銷、全球商業、媒體產業與跨文化溝通。"],
 vocabulary:["Vocabulary Lab","建立、整理並複習你的多語單字庫。"],
 grammar:["Grammar Lab","把文法放進語境，理解形式、語意與使用時機。"],
 writing:["Writing Studio","學測英文寫作：架構、句型、論述與作品整理。"],
 exam:["Exam Center","練習、作答、檢討，累積可追蹤的學習紀錄。"],
 magazine:["LINGUA Magazine","用長篇閱讀理解商業、文化與亞洲娛樂產業。"],
 desk:["Personal Desk","你的筆記、作文草稿與學習資料都在這裡。"]
};
const courses={
 english:{emoji:"🐻",name:"English Academy",units:[
 ["01","Advanced Vocabulary｜LV4–5","多義字、詞性、搭配詞與語境判斷"],
 ["02","Cloze & Context","克漏字：語意連貫、轉折與篇章線索"],
 ["03","Reading Skills","主旨、推論、指代、作者態度與篇章結構"],
 ["04","Translation Workshop","中翻英：句構轉換與自然搭配"],
 ["05","Essay Writing","雙圖比較、圖表分析、觀點整合與論述"],
 ["06","Business English","商業新聞、行銷、簡報與職場溝通"]]},
 japanese:{emoji:"🐰",name:"Japanese Academy",units:[
 ["01","平假名・片假名","清音、濁音、半濁音與拗音"],
 ["02","特殊音與發音","促音、長音、撥音與常見發音陷阱"],
 ["03","基礎文法 N5","助詞、動詞變化、形容詞與基本句型"],
 ["04","日常會話","自我介紹、購物、交通與旅行"],
 ["05","JLPT N4–N2","文法辨析、閱讀與聽力策略"],
 ["06","日本文化與商務","演唱會抽選、媒體文化與商業日語"]]},
 korean:{emoji:"🐱",name:"Korean Academy",units:[
 ["01","한글 基礎字母","母音、子音、複合母音與雙子音"],
 ["02","받침 收尾音","七種代表音、連音與音節拼合"],
 ["03","發音變化","鼻音化、流音化、緊音化與送氣音"],
 ["04","基礎文法","은/는、이/가、을/를 與常用語尾"],
 ["05","TOPIK I–II","詞彙、文法、閱讀與聽力訓練"],
 ["06","實用韓語","追星、社群、旅行與娛樂產業用語"]]},
 business:{emoji:"🦊",name:"Business Academy",units:[
 ["01","International Business","全球化、國際貿易與跨國企業"],
 ["02","Marketing Strategy","STP、4P、品牌定位與消費者行為"],
 ["03","Media & Entertainment","韓日影視、音樂產業與內容出海"],
 ["04","Economics & Finance","市場、匯率、通膨與企業財務入門"],
 ["05","Business Communication","簡報、談判、商業英文與跨文化溝通"],
 ["06","Case Study Studio","以真實品牌案例練習商業分析"]]}
};
function header(title,sub,ey="LEARNING STUDIO"){return `<div class="eyebrow">${ey}</div><h1 class="page-title">${title}</h1><p class="page-subtitle">${sub}</p>`}
function card(title,desc,emoji,attr){return `<div class="card course-card" ${attr||""}><div class="emoji">${emoji}</div><div class="tag">LEARNING PATH</div><h3>${title}</h3><p>${desc}</p><span class="arrow">↗</span></div>`}
function dashboard(){let total=Object.values(courses).reduce((a,c)=>a+c.units.length,0);let pct=Math.round(state.done.length/total*100);return `
<div class="hero"><div><div class="eyebrow">WELCOME TO YOUR LEARNING STUDIO</div><h1>Small steps.<br>Global possibilities.</h1><p>把語言、商業知識與表達能力，慢慢累積成自己的競爭力。</p><button class="btn" data-go="english">Continue learning ↗</button></div><div class="hero-art">📚🐻</div></div>
<div class="stat-row"><div class="stat"><small>LESSONS COMPLETED</small><strong>${state.done.length}</strong><em>Keep building momentum</em></div><div class="stat"><small>VOCABULARY SAVED</small><strong>${state.words.length}</strong><em>Your personal word bank</em></div><div class="stat"><small>WRITING DRAFTS</small><strong>${state.drafts.length}</strong><em>Ideas worth developing</em></div><div class="stat"><small>LEARNING STREAK</small><strong>${state.streak} day</strong><em>Consistency over intensity</em></div></div>
<div class="section-head"><h2>Your academies</h2><small>Choose a learning path</small></div><div class="grid">${card("English Academy","GSAT · Advanced English · Business English","🐻",'data-go="english"')}${card("Japanese Academy","Kana · Daily conversation · JLPT","🐰",'data-go="japanese"')}${card("Korean Academy","Hangul · Pronunciation · TOPIK","🐱",'data-go="korean"')}${card("Business Academy","Marketing · Global business · Media","🦊",'data-go="business"')}${card("Writing Studio","Essay structure · Translation · Expression","✎",'data-go="writing"')}${card("Exam Center","Practice · Review · Learning records","🐧",'data-go="exam"')}</div>
<div class="grid two"><div><div class="section-head"><h2>Learning progress</h2><small>${pct}% overall</small></div><div class="card"><p>已完成課程單元</p><div class="progress"><span style="width:${pct}%"></span></div><p>${state.done.length} / ${total} units completed</p></div></div><div><div class="section-head"><h2>Quick access</h2><small>Tools for today</small></div><div class="card"><div class="list-row"><div class="list-icon">▤</div><div><b>Vocabulary Lab</b><small>Review saved words</small></div><button class="btn secondary right" data-go="vocabulary">Open</button></div><div class="list-row"><div class="list-icon">✎</div><div><b>Writing Studio</b><small>Continue your draft</small></div><button class="btn secondary right" data-go="writing">Open</button></div></div></div></div>`}
function academy(key){let c=courses[key];return `${header(c.name,pages[key][1],"ACADEMY / "+key.toUpperCase())}<div class="hero" style="margin-top:22px"><div><div class="eyebrow">YOUR LEARNING PATH</div><h1>${c.emoji} Build your foundation,<br>then go further.</h1><p>每個單元都會逐步加入完整講解、例句、練習與詳解。完成單元後會自動記錄在本機。</p></div><div class="hero-art">${c.emoji}</div></div><div class="section-head"><h2>Course curriculum</h2><small>${c.units.length} units · foundation path</small></div><div class="lesson-list">${c.units.map((u,i)=>{let id=key+"-"+i,done=state.done.includes(id);return `<div class="lesson"><div class="num">${done?"✓":u[0]}</div><div><b>${u[1]}</b><small>${u[2]}</small></div><button class="btn ${done?"secondary":"ghost"}" data-lesson="${id}" data-course="${key}" data-index="${i}">${done?"Review":"Open lesson"}</button></div>`}).join("")}</div><div class="notice">課程目錄已建立；目前版本提供第一階段可操作的學習介面與示範教材。完整 JLPT／TOPIK 題庫、逐課音檔與自動更新內容仍需後續內容建置。</div>`}
const lessonContent={
 "english-0":{title:"Advanced Vocabulary｜LV4–5",body:`<h3>核心觀念：不要只背中文意思</h3><p>進階單字需要同時掌握詞性、語意範圍、搭配詞與語境。以 <b>yield</b> 為例，它不只表示「產生」，也可表示「屈服、讓步」或「讓出（道路／位置）」。</p><div class="word-card"><strong>yield</strong><small>verb / noun</small><p>1. to produce or provide｜產生、提供<br>2. to give way or surrender｜屈服、讓步<br>3. to give up possession or right of way｜讓出、 уступ</p><p><b>Collocations:</b> yield results · yield to pressure · yield the right of way</p><p><b>Example:</b> The new strategy yielded better results than expected.<br>新策略產生了比預期更好的成果。</p></div><h3>語境辨析</h3><p>若主詞是 research / investment / strategy，yield 常指「產生結果」；若後面接 to pressure / demands，通常指「屈服於」。</p><div class="notice">學測提醒：看到 yield 不要直接套用單一中文意思，先判斷受詞與句子語氣。</div>`},
 "japanese-0":{title:"平假名：五十音起步",body:`<h3>先理解母音系統</h3><p>日文五個基本母音為 あ(a)、い(i)、う(u)、え(e)、お(o)。發音相對穩定，先建立母音辨識，再記住子音與母音的組合。</p><div class="grid"><div class="word-card"><strong>あ　い　う　え　お</strong><small>a · i · u · e · o</small><p>嘴型依序由開口到較收斂；う的嘴唇不要過度突出。</p></div><div class="word-card"><strong>か　き　く　け　こ</strong><small>ka · ki · ku · ke · ko</small><p>以 k 音搭配五個母音。例：かさ（傘）、きく（聽／菊）。</p></div></div><h3>記憶方式</h3><p>不要只看圖形默背。請採取「看字 → 唸音 → 遮住回想 → 手寫」四步循環，每次少量、高頻率複習。</p>`},
 "korean-0":{title:"한글：基本母音與子音",body:`<h3>韓文字母的拼合邏輯</h3><p>韓文不是把字母一路橫向串起來，而是將初聲、中聲（必要時加終聲）組成一個音節方塊。</p><div class="word-card"><strong>ㄱ + ㅏ = 가</strong><small>g/k + a = ga/ka</small><p>ㄱ在詞首常接近不送氣的 k，母音 ㅏ 為 a。</p></div><div class="word-card"><strong>ㅎ + ㅏ + ㄴ = 한</strong><small>h + a + n = han</small><p>最後的 ㄴ 是 받침（收尾音），發音時收在 n，不再另外加一個母音。</p></div><h3>練習策略</h3><p>先分辨字母，再拼成音節；不要把羅馬拼音當成最終發音。下一階段要練習 받침 與連音。</p>`},
 "business-0":{title:"International Business：全球化與跨國企業",body:`<h3>什麼是國際企業活動？</h3><p>企業跨越國界進行商品、服務、資本、技術或知識的交換與配置，就是國際商業活動的重要範圍。</p><p>企業走向海外，不等於把同一套產品直接搬到另一個國家。它必須考量市場需求、法規、文化、匯率、供應鏈與競爭者。</p><div class="word-card"><strong>Market entry strategy</strong><small>市場進入策略</small><p>常見方式包括出口、授權、合資與直接投資。不同方式在控制程度、成本、風險與市場承諾上有所差異。</p></div><h3>案例思考</h3><p>韓國娛樂公司將音樂內容推向海外時，除了作品本身，也需要在地化行銷、社群平台策略、巡演安排與跨國合作。</p>`}
};
function lesson(id,key,index){let data=lessonContent[id]||{title:courses[key].units[index][1],body:`<h3>本單元學習方向</h3><p>${courses[key].units[index][2]}。正式課程應包含概念講解、範例、常見錯誤、引導練習與答案解析。</p><div class="notice">這個單元目前是課程架構頁。後續可依照你的學測、JLPT、TOPIK 與商業學習需求逐課擴充為完整教材。</div>`};return `${header(courses[key].name+" / Unit "+(index+1),data.title,"LESSON")}<div class="panel"><div class="section-head"><h2>${data.title}</h2><span class="tag">STUDY NOTES</span></div>${data.body}<div class="section-head"><h2>完成本單元</h2></div><p class="page-subtitle">完成後會儲存在這台裝置的瀏覽器中。</p><button class="btn" data-complete="${id}">${state.done.includes(id)?"Completed ✓":"Mark as completed"}</button> <button class="btn secondary" data-go="${key}">Back to curriculum</button></div>`}
const vocabSeed=[
 {w:"viable",pos:"adjective",m:"可行的；能成功發展的",c:"a viable solution / business model",e:"The company needs a viable plan for overseas expansion."},
 {w:"constitute",pos:"verb",m:"構成；被視為；等同於",c:"constitute a major challenge",e:"These costs constitute a significant barrier to entry."},
 {w:"derive",pos:"verb",m:"源自；取得；推導",c:"derive from / derive benefit from",e:"The brand derives much of its value from consumer trust."},
 {w:"diminish",pos:"verb",m:"減少；降低；削弱",c:"diminish the impact / importance",e:"Poor communication may diminish customer confidence."},
 {w:"perceive",pos:"verb",m:"察覺；認為；看待",c:"be perceived as / perceive A as B",e:"Consumers perceive the product as reliable."},
 {w:"yield",pos:"verb",m:"產生；屈服；讓出",c:"yield results / yield to pressure",e:"The investment yielded a modest return."}
];
function vocabulary(){let words=[...vocabSeed,...state.words];return `${header("Vocabulary Lab","整理多語單字，建立自己的語意網絡。","PERSONAL KNOWLEDGE BASE")}<div class="panel"><h3>Add a vocabulary item</h3><div class="grid two"><div><label class="field-label">Word / expression</label><input id="newWord" class="field" placeholder="e.g. accommodate"></div><div><label class="field-label">Meaning / translation</label><input id="newMeaning" class="field" placeholder="中文解釋"></div></div><label class="field-label">Collocation / example (optional)</label><input id="newExample" class="field" placeholder="搭配詞或例句"><button class="btn" style="margin-top:12px" id="addWord">＋ Save word</button></div><div class="section-head"><h2>Word bank</h2><small>${words.length} entries · English</small></div><input class="field" id="wordSearch" placeholder="Search vocabulary..."><div id="wordResults">${wordCards(words)}</div></div>`}
function wordCards(words){return words.map(x=>`<div class="word-card"><strong>${esc(x.w)}</strong><small>${esc(x.pos||"personal entry")} · ${esc(x.m)}</small><p><b>Collocation:</b> ${esc(x.c||x.e||"—")}</p>${x.e?`<p>${esc(x.e)}</p>`:""}</div>`).join("")||'<div class="empty">No vocabulary found.</div>'}
function grammar(){return `${header("Grammar Lab","比較句型、語意與使用情境，不只背公式。","LANGUAGE SYSTEMS")}<div class="tabs"><button class="tab active" data-gram="en">English</button><button class="tab" data-gram="jp">日本語</button><button class="tab" data-gram="kr">한국어</button></div><div class="panel" id="grammarBody"><h3>English｜Not until 倒裝句</h3><p>當 not until 放在句首時，主句需要部分倒裝：助動詞／be 動詞／情態助動詞移到主詞前。</p><div class="word-card"><strong>Not until + 時間／子句 + 助動詞 + 主詞 + 原形動詞</strong><p>Not until I started tracking my screen time did I realise how long I had been scrolling.</p><small>直到我開始記錄螢幕使用時間，我才意識到自己滑手機滑了多久。</small></div><div class="notice">注意：倒裝發生在主句，不是 until 子句。若 not until 不在句首，通常不需要倒裝。</div></div>`}
function writing(){return `${header("Writing Studio","把想法整理成清楚、有層次且自然的英文。","WRITING WORKSHOP")}<div class="tabs"><button class="tab active" data-template="dual">雙圖比較</button><button class="tab" data-template="chart">圖表分析</button><button class="tab" data-template="opinion">觀點整合</button><button class="tab" data-template="solution">問題與解決</button></div><div class="panel" id="templateBody"><h3>雙圖比較｜Two-picture comparison</h3><div class="word-card"><b>Paragraph 1 — Describe & compare</b><p>The two pictures illustrate contrasting ways in which people ... While the first image shows ..., the second one highlights ... This difference suggests that ...</p></div><div class="word-card"><b>Paragraph 2 — Personal response & reflection</b><p>Personally, I tend to ... because ... Although it may be challenging to ..., I believe it is essential to ... In the long run, ...</p></div><div class="notice">使用模板時不要只填空。每段至少加入一個具體細節、一個原因，以及一個延伸結果。</div></div><div class="panel"><h3>My writing draft</h3><label class="field-label">Title</label><input id="draftTitle" class="field" placeholder="Essay title"><label class="field-label">Draft</label><textarea id="draftText" class="field" rows="9" placeholder="Start writing here..."></textarea><button class="btn" id="saveDraft" style="margin-top:12px">Save draft</button><div id="draftList"></div></div>`}
const quizData=[
 {q:"The new policy is expected to _____ significant improvements in workplace safety.",o:["yield","derive","perceive","diminish"],a:0,why:"yield improvements/results = 帶來、產生改善成果。"},
 {q:"The plan sounds attractive, but it is not financially _____.",o:["viable","visible","various","vacant"],a:0,why:"viable 指在現實條件下可行、能維持或成功的。"},
 {q:"Not until the meeting ended _____ the seriousness of the issue.",o:["we understood","did we understand","we had understood","understood we"],a:1,why:"Not until 置於句首，主句部分倒裝：did + 主詞 + 原形動詞。"}
];
function exam(){return `${header("Exam Center","先作答，再看解析；錯題會留在本機紀錄。","PRACTICE & REVIEW")}<div class="panel"><div class="section-head"><h2>English practice · Mini set</h2><small>3 questions</small></div><div id="quizArea">${quizData.map((q,i)=>`<div class="quiz-q" data-q="${i}"><p><b>${i+1}. ${q.q}</b></p>${q.o.map((o,j)=>`<button class="quiz-option" data-answer="${i}" data-choice="${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join("")}<div class="explanation" hidden></div></div>`).join("")}</div><button class="btn" id="quizReset">Reset practice</button></div><div class="panel"><h3>Wrong-answer record</h3><p class="page-subtitle">累積錯題數：${state.wrong.length}。此版本先提供本機紀錄。</p>${state.wrong.length?state.wrong.slice(-5).map(w=>`<div class="list-row"><div><b>${esc(w.q)}</b><small>${esc(w.why)}</small></div></div>`).join(""):'<div class="empty">No mistakes recorded yet. Keep practising.</div>'}</div>`}
function magazine(){return `${header("LINGUA Magazine","用語言理解市場、文化與內容產業。","FEATURES & PERSPECTIVES")}<div class="article"><div class="meta">MEDIA INDUSTRY · FEATURE 01</div><h3>From Local Stories to Global Screens: How Asian Entertainment Travels</h3><p>韓國與日本的娛樂內容走向國際市場，並不是單靠作品本身的品質。內容公司還需要理解不同市場的觀眾、平台規則、語言差異與文化脈絡。所謂內容國際化，通常包含作品輸出、跨國授權、在地行銷、人才合作，以及粉絲社群的跨境擴散。</p><p>以音樂產業為例，串流平台降低了跨國接觸作品的門檻，但曝光不等於長期市場成功。企業仍需建立清楚的品牌定位、穩定的內容供給與能持續互動的粉絲關係。社群平台也讓粉絲不只是消費者，而可能成為字幕翻譯、推薦與二次傳播的重要參與者。</p><p>然而，全球化並不代表所有市場都應採取相同策略。不同國家的語言習慣、媒體環境、消費能力與文化期待都可能影響行銷方式。企業必須在品牌一致性與在地適應之間取得平衡。</p><div class="tag">Global marketing</div><div class="tag">Cultural adaptation</div><div class="tag">Entertainment</div><h3>Key vocabulary</h3><p><b>localisation</b> 在地化；<b>licensing</b> 授權；<b>audience engagement</b> 觀眾／粉絲互動；<b>market penetration</b> 市場滲透。</p><h3>Think critically</h3><p>1. 為什麼作品在海外受到關注，不一定代表企業已成功進入當地市場？<br>2. 娛樂公司應如何平衡全球品牌形象與在地文化差異？</p><small>Editorial learning sample · 本篇為平台示範教材，非即時新聞。</small></div><div class="notice">Magazine 的正式長篇專題、來源引用與定期更新，需要後續接入可靠 RSS／API 與編輯審核流程；目前不會假裝內容已自動更新。</div>`}
function desk(){return `${header("Personal Desk","將零散想法保存成可以持續整理的個人知識庫。","YOUR WORKSPACE")}<div class="panel"><h3>Daily journal</h3><textarea id="journal" class="field" rows="5" placeholder="今天學到什麼？下一步想完成什麼？">${esc(state.journal)}</textarea><button class="btn" id="saveJournal" style="margin-top:10px">Save journal</button></div><div class="grid two"><div class="panel"><h3>Saved writing drafts</h3>${state.drafts.length?state.drafts.map(d=>`<div class="list-row"><div><b>${esc(d.title)}</b><small>${esc(d.text.slice(0,65))}</small></div></div>`).join(""):'<div class="empty">No drafts yet.</div>'}</div><div class="panel"><h3>Data management</h3><p>匯出你的單字、進度、筆記與作文草稿，或從備份檔還原。</p><button class="btn" id="exportData" style="margin-top:12px">Export backup</button><label class="field-label">Import JSON backup</label><input type="file" id="importData" class="field" accept=".json,application/json"></div></div>`}
function render(page="dashboard"){currentPage=page;document.getElementById("pageName").textContent=pages[page][0];document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));let html=page==="dashboard"?dashboard():courses[page]?academy(page):page==="vocabulary"?vocabulary():page==="grammar"?grammar():page==="writing"?writing():page==="exam"?exam():page==="magazine"?magazine():desk();document.getElementById("pageContent").innerHTML=html;bindPage();window.scrollTo(0,0)}
let currentPage="dashboard";
function bindPage(){
 document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>render(b.dataset.go));
 document.querySelectorAll("[data-lesson]").forEach(b=>b.onclick=()=>{let id=b.dataset.lesson;document.getElementById("pageContent").innerHTML=lesson(id,b.dataset.course,+b.dataset.index);document.getElementById("pageName").textContent="Lesson";bindPage()});
 document.querySelectorAll("[data-complete]").forEach(b=>b.onclick=()=>{let id=b.dataset.complete;if(!state.done.includes(id))state.done.push(id);save();toast("Lesson progress saved");let parts=id.split("-");render(parts[0])});
 if(document.getElementById("addWord")){document.getElementById("addWord").onclick=()=>{let w=document.getElementById("newWord").value.trim(),m=document.getElementById("newMeaning").value.trim(),e=document.getElementById("newExample").value.trim();if(!w||!m)return toast("Please enter a word and meaning");state.words.push({w,m,e,pos:"personal entry"});save();render("vocabulary");toast("Word saved")};document.getElementById("wordSearch").oninput=e=>{let q=e.target.value.toLowerCase(),all=[...vocabSeed,...state.words].filter(x=>(x.w+x.m+(x.c||"")+(x.e||"")).toLowerCase().includes(q));document.getElementById("wordResults").innerHTML=wordCards(all)}}
 document.querySelectorAll("[data-gram]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-gram]").forEach(x=>x.classList.remove("active"));b.classList.add("active");let t={en:"<h3>English｜Not until 倒裝句</h3><p>當 not until 放在句首時，主句需要部分倒裝：助動詞／be 動詞／情態助動詞移到主詞前。</p><div class='word-card'><strong>Not until + 時間／子句 + 助動詞 + 主詞 + 原形動詞</strong><p>Not until I started tracking my screen time did I realise how long I had been scrolling.</p><small>直到我開始記錄螢幕使用時間，我才意識到自己滑手機滑了多久。</small></div><div class='notice'>倒裝發生在主句，不是 until 子句。</div>",jp:"<h3>日本語｜〜ておく</h3><p>表示事先做好某事，或為了之後的需要而維持某種狀態。</p><div class='word-card'><strong>Vて + おく</strong><p>旅行の前に、ホテルを予約しておきます。</p><small>旅行前先把飯店訂好。</small></div>",kr:"<h3>한국어｜〜아/어 보다</h3><p>表示嘗試做某事，也常用於提出建議或分享經驗。</p><div class='word-card'><strong>動詞詞幹 + 아/어 보다</strong><p>이 음식을 먹어 보세요.</p><small>請試著吃吃看這道菜。</small></div>"};document.getElementById("grammarBody").innerHTML=t[b.dataset.gram]});
 document.querySelectorAll("[data-template]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-template]").forEach(x=>x.classList.remove("active"));b.classList.add("active");let t={dual:["雙圖比較｜Two-picture comparison","Paragraph 1 — Describe & compare","The two pictures illustrate contrasting ways in which people ... While the first image shows ..., the second one highlights ... This difference suggests that ...","Paragraph 2 — Personal response & reflection","Personally, I tend to ... because ... Although it may be challenging to ..., I believe it is essential to ... In the long run, ..."],chart:["圖表分析｜Chart analysis","Paragraph 1 — Describe the data","The chart illustrates how ... changed over the period. Overall, ... recorded the highest figure, whereas ... remained comparatively low.","Paragraph 2 — Explain & evaluate","One possible explanation for this trend is ... From my perspective, the data suggest that ... Therefore, ..."],opinion:["觀點整合｜Opinion integration","Paragraph 1 — Present the issue","There is ongoing debate over whether ... Some people argue that ..., while others maintain that ...","Paragraph 2 — State and support your position","I am more convinced that ... This is mainly because ... In addition, ... Taking these factors into consideration, ..."],solution:["問題與解決｜Problem & solution","Paragraph 1 — Identify the problem","One pressing issue facing ... is ... This problem can be attributed to several factors, including ...","Paragraph 2 — Propose practical solutions","To address this issue, individuals and institutions should ... More importantly, ... With consistent efforts, ..."]}[b.dataset.template];document.getElementById("templateBody").innerHTML=`<h3>${t[0]}</h3><div class="word-card"><b>${t[1]}</b><p>${t[2]}</p></div><div class="word-card"><b>${t[3]}</b><p>${t[4]}</p></div><div class="notice">模板是段落組織工具，不是整篇作文的填空答案。加入題目細節、具體理由與結果。</div>`});
 if(document.getElementById("saveDraft"))document.getElementById("saveDraft").onclick=()=>{let title=document.getElementById("draftTitle").value.trim()||"Untitled draft",text=document.getElementById("draftText").value.trim();if(!text)return toast("Write something first");state.drafts.unshift({title,text,date:new Date().toLocaleDateString()});save();toast("Draft saved");render("writing")};
 if(document.getElementById("draftList"))document.getElementById("draftList").innerHTML=state.drafts.slice(0,4).map(d=>`<div class="list-row"><div><b>${esc(d.title)}</b><small>${esc(d.date||"Saved")}</small></div></div>`).join("");
 document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{let i=+b.dataset.answer,j=+b.dataset.choice,q=quizData[i],box=b.parentElement.querySelector(".explanation");if(box.dataset.done)return;let ok=j===q.a;b.classList.add(ok?"correct":"wrong");if(!ok){b.parentElement.querySelectorAll(".quiz-option")[q.a].classList.add("correct");state.wrong.push({q:q.q,why:q.why});save()}box.hidden=false;box.dataset.done="1";box.innerHTML=`<div class="notice"><b>${ok?"Correct!":"Not quite."}</b> ${q.why}</div>`});
 if(document.getElementById("quizReset"))document.getElementById("quizReset").onclick=()=>render("exam");
 if(document.getElementById("saveJournal"))document.getElementById("saveJournal").onclick=()=>{state.journal=document.getElementById("journal").value;save();toast("Journal saved")};
 if(document.getElementById("exportData"))document.getElementById("exportData").onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="lingua-ultimate-backup.json";a.click();URL.revokeObjectURL(a.href)};
 if(document.getElementById("importData"))document.getElementById("importData").onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let x=JSON.parse(r.result);state={...defaultState,...x};save();toast("Backup imported");render("desk")}catch(err){toast("Invalid JSON backup")}};r.readAsText(f)};
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.getElementById("navigation").addEventListener("click",e=>{let b=e.target.closest("[data-page]");if(b){render(b.dataset.page);document.getElementById("sidebar").classList.remove("open")}});
document.getElementById("themeBtn").onclick=()=>{document.body.classList.toggle("dark");state.dark=document.body.classList.contains("dark");save()};
if(state.dark)document.body.classList.add("dark");
document.getElementById("menuBtn").onclick=()=>document.getElementById("sidebar").classList.toggle("open");
document.getElementById("todayLabel").textContent=new Date().toLocaleDateString("zh-TW",{year:"numeric",month:"short",day:"numeric",weekday:"short"});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render("dashboard");

/* LINGUA English Library */
(function () {
  const books = [
    {
      title: "English Academy Content Pack 01",
      subtitle: "Advanced Vocabulary, Cloze, Reading & Writing",
      file: "LINGUA_English_Academy_Content_Pack_01.docx"
    },
    {
      title: "English Academy Content Pack 02",
      subtitle: "Advanced English Learning Materials",
      file: "LINGUA_English_Academy_Content_Pack_02.docx"
    },
    {
      title: "English Academy Content Pack 03",
      subtitle: "Advanced English Learning Materials",
      file: "LINGUA_English_Academy_Content_Pack_03.docx"
    }
  ];

  const base =
    "https://raw.githubusercontent.com/guanshenpan-art/lingua-academy/main/content/english/";

  const nav = document.getElementById("navigation");
  const anchor = nav.querySelector('[data-page="english"]');

  if (anchor && !nav.querySelector("[data-library]")) {
    anchor.insertAdjacentHTML(
      "afterend",
      '<button class="nav-item" data-library><span>▤</span> English Library</button>'
    );
  }

  function showLibrary() {
    document.querySelectorAll(".nav-item").forEach(b =>
      b.classList.remove("active")
    );

    nav.querySelector("[data-library]").classList.add("active");
    document.getElementById("pageName").textContent = "English Library";

    document.getElementById("pageContent").innerHTML = `
      <div class="eyebrow">LINGUA DIGITAL LIBRARY</div>
      <h1 class="page-title">English Library</h1>
      <p class="page-subtitle">
        Your English learning materials, all in one place.
      </p>

      <div class="hero" style="margin-top:22px">
        <div>
          <div class="eyebrow">YOUR PERSONAL COLLECTION</div>
          <h1>Read. Learn. Improve.</h1>
          <p>直接在 LINGUA 網站閱讀完整英文教材。</p>
        </div>
        <div class="hero-art">📚</div>
      </div>

      <div class="section-head">
        <h2>My English Books</h2>
        <small>3 learning packs</small>
      </div>

      <div class="grid" id="englishBooks">
        ${books.map((b, i) => `
          <div class="card">
            <div class="emoji">📖</div>
            <h3>${b.title}</h3>
            <p>${b.subtitle}</p>
            <button class="btn" data-read="${i}" style="margin-top:14px">
              Read book ↗
            </button>
            <a href="${base + b.file}" download
              style="display:block;margin-top:13px;color:#806b5b;font-size:11px">
              Download DOCX ↓
            </a>
          </div>
        `).join("")}
      </div>

      <div class="panel" id="bookReader" style="margin-top:24px;display:none">
        <div class="section-head">
          <h2 id="bookTitle">Book reader</h2>
          <button class="btn secondary" id="closeBook">Close</button>
        </div>
        <div id="bookContent">Loading...</div>
      </div>
    `;

    document.querySelectorAll("[data-read]").forEach(button => {
      button.onclick = () => openBook(Number(button.dataset.read));
    });

    document.getElementById("closeBook").onclick = () => {
      document.getElementById("bookReader").style.display = "none";
    };

    window.scrollTo(0, 0);
  }

  async function openBook(index) {
    const book = books[index];
    const reader = document.getElementById("bookReader");
    const content = document.getElementById("bookContent");

    reader.style.display = "block";
    document.getElementById("bookTitle").textContent = book.title;
    content.innerHTML = "<p>正在載入教材，請稍候……</p>";
    reader.scrollIntoView({ behavior: "smooth" });

    try {
      if (!window.mammoth) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src =
            "https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      const response = await fetch(base + book.file);

      if (!response.ok) {
        throw new Error("教材檔案讀取失敗：" + response.status);
      }

      const arrayBuffer = await response.arrayBuffer();
      const result = await window.mammoth.convertToHtml({ arrayBuffer });

      content.innerHTML = `
        <style>
          .lingua-book {
            line-height: 2;
            font-size: 14px;
            overflow-wrap: anywhere;
          }
          .lingua-book h1,
          .lingua-book h2,
          .lingua-book h3 {
            margin-top: 28px;
            color: var(--ink);
          }
          .lingua-book p {
            line-height: 2;
            margin: 12px 0;
          }
          .lingua-book li {
            margin: 8px 0;
            line-height: 1.9;
          }
        </style>
        <div class="lingua-book">${result.value}</div>
      `;
    } catch (error) {
      content.innerHTML = `
        <div class="notice">
          教材暫時無法載入。請確認網路連線後重試。<br>
          錯誤資訊：${String(error.message)}
        </div>
      `;
    }
  }

  nav.addEventListener("click", event => {
    if (event.target.closest("[data-library]")) {
      showLibrary();
    }
  });
})();
