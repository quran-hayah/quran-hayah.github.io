/* ===================== الإعدادات (عدّل من هنا فقط) ===================== */
const CHANNEL_ID = "UCtj1kKh-VMChmLGux7noToQ";
const HANDLE = "@eltareekelaallah1";
const CHANNEL_URL = "https://youtube.com/@eltareekelaallah1";
const UPLOADS_PLAYLIST_ID = "UUtj1kKh-VMChmLGux7noToQ";
// مفتاح YouTube Data API v3 (اختياري). اتركه فارغًا إن لم تستخدمه.
// ضعه فقط بعد تقييده من Google Cloud Console بـ: HTTP referrers = نطاق موقعك،
// وبـ: YouTube Data API v3 فقط. المفتاح المقيَّد آمن للظهور في الكود العام.
const API_KEY = "";
// وسيط JSON مجاني بلا مفتاح لقراءة RSS الرسمي للقناة وعرض بطاقات آخر الفيديوهات تلقائيًا. اتركه "" لتعطيله.
const FEED_PROXY = "https://api.rss2json.com/v1/api.json?rss_url=";
// قائمة احتياطية يدوية (معرّف الفيديو فقط). تعمل بدون مفتاح.
const VIDEO_IDS = [
  // "dQw4w9WgXcQ"  ← استبدلها بمعرّفات فيديوهاتك، مثل: "AbC123xyz_-"
];
const SITE = {
  about: "«القرآن حياة» قناة شخصية متواضعة، أنشأتها لأشارك فيها تلاوات قرآنية هادئة ومقاطع قصيرة وأدعية. أرجو أن يجد فيها كل زائر لحظة سكينة وتذكيرًا لطيفًا بآيات الله، وأن يكون القرآن حياة لقلبه. أسأل الله أن يتقبّل العمل ويجعله خالصًا لوجهه.",
  goals: ["نشر تلاوات قرآنية مريحة للسمع والقلب.", "تذكير يومي هادئ بآية ودعاء.", "إتاحة الاستماع بسهولة من الهاتف في أي وقت."],
  links: [ // تظهر الروابط الحقيقية فقط. أضف مثلًا: {t: "تيليجرام", u: "https://t.me/اسمك"}
    {t: "يوتيوب", u: CHANNEL_URL}
  ],
  email: "your-email@example.com",
  formspree: "" // مثال: "https://formspree.io/f/xxxxxxx" ؛ إن تُرك فارغًا يُستخدم mailto
};
const PRAYER = {city: "Cairo", country: "Egypt", label: "القاهرة", method: 5}; // 5 = الهيئة المصرية العامة للمساحة (للمدن بالأسماء الإنجليزية)
const READERS = [ // [معرّف الإصدار في islamic.network، الاسم]
  ["ar.alafasy", "مشاري العفاسي"], ["ar.husary", "محمود خليل الحصري"], ["ar.minshawi", "محمد صديق المنشاوي"],
  ["ar.abdulbasitmurattal", "عبد الباسط عبد الصمد (مرتّل)"], ["ar.mahermuaiqly", "ماهر المعيقلي"], ["ar.abdurrahmaansudais", "عبد الرحمن السديس"]
];
/* ====== آيات اليوم: الرسم العثماني [النص، السورة، رقم الآية، (1 = جزء من الآية)] ======
   كل آية هنا طُبق نصها حرفيًا على Quran.com / مصحف مجمع الملك فهد (مصحف المدينة).
   لإضافة آية جديدة تحقّق منها أولًا بنفس الطريقة، ثم انسخ نصها كما هو. */
const AYAT = [
["بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ","الفاتحة",1],
["ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ","الفاتحة",2],
["ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ","الفاتحة",3],
["مَٰلِكِ يَوۡمِ ٱلدِّينِ","الفاتحة",4],
["إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ","الفاتحة",5],
["ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ","الفاتحة",6],
["صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ","الفاتحة",7],
["أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ","الرعد",28,1],
["وَٱلضُّحَىٰ","الضحى",1],
["وَٱلَّيۡلِ إِذَا سَجَىٰ","الضحى",2],
["مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ","الضحى",3],
["وَلَلۡأٓخِرَةُ خَيۡرٞ لَّكَ مِنَ ٱلۡأُولَىٰ","الضحى",4],
["وَلَسَوۡفَ يُعۡطِيكَ رَبُّكَ فَتَرۡضَىٰٓ","الضحى",5],
["أَلَمۡ يَجِدۡكَ يَتِيمٗا فَـَٔاوَىٰ","الضحى",6],
["وَوَجَدَكَ عَآئِلٗا فَأَغۡنَىٰ","الضحى",8],
["فَأَمَّا ٱلۡيَتِيمَ فَلَا تَقۡهَرۡ","الضحى",9],
["وَأَمَّا ٱلسَّآئِلَ فَلَا تَنۡهَرۡ","الضحى",10],
["أَلَمۡ نَشۡرَحۡ لَكَ صَدۡرَكَ","الشرح",1],
["وَوَضَعۡنَا عَنكَ وِزۡرَكَ","الشرح",2],
["ٱلَّذِيٓ أَنقَضَ ظَهۡرَكَ","الشرح",3],
["وَرَفَعۡنَا لَكَ ذِكۡرَكَ","الشرح",4],
["فَإِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا","الشرح",5],
["إِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا","الشرح",6],
["فَإِذَا فَرَغۡتَ فَٱنصَبۡ","الشرح",7],
["وَإِلَىٰ رَبِّكَ فَٱرۡغَب","الشرح",8],
["وَٱلۡعَصۡرِ","العصر",1],
["إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ","العصر",2],
["إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوۡا۟ بِٱلۡحَقِّ وَتَوَاصَوۡا۟ بِٱلصَّبۡرِ","العصر",3],
["قُلۡ هُوَ ٱللَّهُ أَحَدٌ","الإخلاص",1],
["ٱللَّهُ ٱلصَّمَدُ","الإخلاص",2],
["لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ","الإخلاص",3],
["وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ","الإخلاص",4]
];
/* ========================= نهاية الإعدادات ========================= */

const $ = s => document.querySelector(s);
const store = {get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let videos = [], shown = 12, filter = "all", query = "", player, nextToken = null, placeholder = false, act = null;

/* الوضع الليلي */
const root = document.documentElement;
root.dataset.theme = store.get("theme") || ((x => x >= 19 || x < 5)(new Date().getHours()) ? "dark" : "light"); // ليلي تلقائيًا من ٧ مساءً إلى ٥ صباحًا ما لم يختر الزائر
$("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("theme", root.dataset.theme); };
$("#menuBtn").onclick = e => { const o = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
$("#nav").onclick = () => $("#nav").classList.remove("open");
$("#yr").textContent = new Date().getFullYear();
document.querySelectorAll("[data-yt]").forEach(a => a.href = CHANNEL_URL);

/* آية اليوم */
const dayN = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 864e5);
const A = AYAT[dayN % AYAT.length];
$("#dayVerse").textContent = "﴿ " + A[0] + " ﴾"; $("#dayVerse").className = "verse";
$("#dayRef").textContent = `سورة ${A[1]} · الآية ${A[2].toLocaleString("ar-EG")}` + (A[3] ? " (جزء من الآية)" : "");
const ayahText = `﴿ ${A[0]} ﴾\n[سورة ${A[1]}: ${A[2]}]\n— القرآن حياة`;
const note = t => { $("#copyMsg").textContent = t; setTimeout(() => $("#copyMsg").textContent = "", 2500); };
$("#copyAyah").onclick = async () => { try { await navigator.clipboard.writeText(ayahText); note("تم النسخ"); } catch (e) { note("تعذّر النسخ"); } };
$("#shareAyah").onclick = async () => { try { navigator.share ? await navigator.share({text: ayahText, url: location.href}) : ($("#copyAyah").click()); } catch (e) {} };

/* عن القناة والتواصل والأذكار */
$("#aboutText").textContent = SITE.about;
$("#goals").innerHTML = SITE.goals.map(g => `<li>${g}</li>`).join("");
const realUrl = u => /^https?:\/\//.test(u || "");
SITE.links.filter(l => realUrl(l.u)).forEach(l => { const a = document.createElement("a"); a.className = "btn ghost small"; a.href = l.u; a.target = "_blank"; a.rel = "noopener"; a.textContent = l.t; $("#links").append(a); });
if (!(SITE.formspree || (SITE.email && !/example\.com$/i.test(SITE.email)))) { // لا نعرض نموذجًا لا يصل لأحد
  $("#form").hidden = true; const p = document.createElement("p"); p.className = "msg"; p.textContent = "للتواصل اترك تعليقًا على فيديوهات القناة في يوتيوب."; $("#form").after(p);
} else $("#form").onsubmit = async e => {
  e.preventDefault(); const f = new FormData(e.target);
  if (SITE.formspree) {
    try { const r = await fetch(SITE.formspree, {method: "POST", body: f, headers: {Accept: "application/json"}}); alert(r.ok ? "وصلت رسالتك، جزاك الله خيرًا." : "تعذّر الإرسال، حاول لاحقًا."); if (r.ok) e.target.reset(); } catch (x) { alert("تعذّر الإرسال، حاول لاحقًا."); }
  } else location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("رسالة من موقع القرآن حياة")}&body=${encodeURIComponent(f.get("n") + "\n\n" + f.get("m"))}`;
};

/* ===================== الفيديوهات: بطاقات أولًا، والمشغّل يُحمَّل عند الضغط فقط ===================== */
const kind = t => /short|شورت|شورتس|#shorts/i.test(t) ? "shorts" : /دعاء|ادعية|أدعية|اذكار|أذكار/.test(t) ? "dua" : "tilawa";
const VID = /^[\w-]{11}$/;
let loaded = false, rendered = 0;
const ytUrl = sp => sp.list ? "https://www.youtube.com/playlist?list=" + sp.list : "https://www.youtube.com/watch?v=" + sp.id;
const toDate = d => { const t = new Date(String(d || "").replace(" ", "T")); return isNaN(t) ? null : t; };
const fmt = d => { const t = toDate(d); return t ? t.toLocaleDateString("ar", {year: "numeric", month: "long", day: "numeric"}) : ""; };
$("#plLink").href = "https://www.youtube.com/playlist?list=" + UPLOADS_PLAYLIST_ID;

async function fetchApi() { // اختياري: مفتاح YouTube Data API
  const u = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${UPLOADS_PLAYLIST_ID}&key=${API_KEY}` + (nextToken ? `&pageToken=${nextToken}` : "");
  const r = await fetch(u); if (!r.ok) throw 0; const j = await r.json(); nextToken = j.nextPageToken || null;
  return (j.items || []).filter(i => i.snippet.title !== "Private video" && i.snippet.title !== "Deleted video")
    .map(i => ({id: i.snippet.resourceId.videoId, title: i.snippet.title, date: i.snippet.publishedAt, k: kind(i.snippet.title)}));
}
async function fetchFeed() { // بدون مفتاح: آخر فيديوهات القناة (RSS الرسمي) عبر وسيط JSON مجاني، تُخزَّن ٦ ساعات
  if (!FEED_PROXY) return [];
  const c = js.g("qh_feed"); if (c && Date.now() - c.t < 216e5) return c.v;
  try {
    const j = await getJSON(FEED_PROXY + encodeURIComponent("https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID));
    const v = (j.items || []).map(i => ({id: ((i.link || "").match(/[?&]v=([\w-]{11})/) || [])[1] || "", title: i.title, date: i.pubDate, k: kind(i.title)})).filter(x => VID.test(x.id));
    if (!v.length) throw 0; js.s("qh_feed", {t: Date.now(), v}); return v;
  } catch (e) { return c ? c.v : []; }
}
function fillTitles() { // عناوين VIDEO_IDS اليدوية عبر oEmbed الرسمي
  const cache = js.g("qh_vt") || {};
  videos.filter(v => v.t0).forEach(async v => {
    try {
      const j = await getJSON("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + v.id), 6000);
      if (!j.title) return; v.title = j.title; v.k = kind(j.title); v.t0 = false; cache[v.id] = j.title; js.s("qh_vt", cache);
      const e = document.querySelector(`.card[data-id="${v.id}"] b`); if (e) e.textContent = j.title;
    } catch (e) {}
  });
}
async function load() {
  if (API_KEY) { try { videos = await fetchApi(); } catch (e) { videos = []; } }
  if (!videos.length && VIDEO_IDS.length) { const c = js.g("qh_vt") || {}; videos = VIDEO_IDS.filter(i => VID.test(i)).map((id, n) => ({id, title: c[id] || "فيديو " + (n + 1), t0: !c[id], date: "", k: kind(c[id] || "")})); fillTitles(); }
  if (!videos.length) videos = await fetchFeed();
  loaded = true; placeholder = !videos.length;
  document.querySelector(".tools").hidden = placeholder;
  render(); schema();
}
function list() { return videos.filter(v => (filter === "all" || v.k === filter) && v.title.toLowerCase().includes(query)); }
function mkCard(sp) {
  const c = document.createElement("article"); c.className = "card"; c._sp = sp; if (sp.id) c.dataset.id = sp.id;
  const box = document.createElement("div"); box.className = "ratio";
  c._thumb = () => {
    box.textContent = ""; const b = document.createElement("button"); b.className = "thumb"; b.setAttribute("aria-label", "تشغيل: " + sp.title);
    if (sp.id) { const im = document.createElement("img"); im.loading = "lazy"; im.alt = ""; im.src = `https://i.ytimg.com/vi/${sp.id}/hqdefault.jpg`; im.onerror = () => im.remove(); b.append(im); }
    else { b.classList.add("pl"); b.innerHTML = '<span class="lbl">القرآن حياة<small>كل فيديوهات القناة</small></span>'; }
    const p = document.createElement("span"); p.className = "play"; p.textContent = "▶"; b.append(p); b.onclick = () => openCard(c); box.append(b);
  }; c._thumb();
  const t = document.createElement("b"); t.textContent = sp.title; const d = document.createElement("small"); d.textContent = fmt(sp.date);
  const a = document.createElement("div"); a.className = "cact";
  const run = document.createElement("button"); run.className = "btn small"; run.textContent = "▶ تشغيل هنا"; run.onclick = () => openCard(c);
  const yt = document.createElement("a"); yt.className = "btn ghost small"; yt.href = ytUrl(sp); yt.target = "_blank"; yt.rel = "noopener"; yt.textContent = "افتح على يوتيوب";
  a.append(run, yt); c.append(box, t, d, a); return c;
}
function render() {
  stopActive(); const l = list(), g = $("#grid"), m = $("#gridMsg"); g.textContent = ""; m.hidden = false; m.textContent = "";
  if (filter === "all" && !query) g.append(mkCard({list: UPLOADS_PLAYLIST_ID, title: "قائمة تشغيل القناة"}));
  l.slice(0, shown).forEach(v => g.append(mkCard(v))); rendered = Math.min(l.length, shown);
  if (!loaded) m.textContent = "جارٍ تحميل الفيديوهات…";
  else if (placeholder) m.textContent = "تعذّر تحميل قائمة الفيديوهات الآن. تصفّح كل فيديوهات القناة من بطاقة «قائمة تشغيل القناة» أو افتحها على يوتيوب.";
  else if (!l.length) m.textContent = "لا توجد نتائج مطابقة.";
  else m.hidden = true;
  $("#more").hidden = !(l.length > shown || nextToken);
}
$("#more").onclick = async () => {
  shown += 12; if (shown > list().length && nextToken) { try { videos = videos.concat(await fetchApi()); } catch (e) { nextToken = null; } }
  const l = list(), g = $("#grid"); l.slice(rendered, shown).forEach(v => g.append(mkCard(v))); rendered = Math.min(l.length, shown); $("#more").hidden = !(l.length > shown || nextToken);
};
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; document.querySelectorAll("#tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); filter = b.dataset.f; shown = 12; render(); };
$("#search").oninput = e => { query = e.target.value.trim().toLowerCase(); shown = 12; render(); };

/* المشغّل: youtube-nocookie أولًا، ثم youtube.com، ثم رسالة واضحة + زر فتح على يوتيوب */
const HOSTS = ["https://www.youtube-nocookie.com", "https://www.youtube.com"];
let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  return ytReady = new Promise((res, rej) => {
    if (window.YT && YT.Player) return res();
    window.onYouTubeIframeAPIReady = res;
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { ytReady = null; rej(); }; document.head.append(s);
    setTimeout(() => { if (!(window.YT && YT.Player)) { ytReady = null; rej(); } }, 8000);
  });
}
function openCard(card) { stopActive(); act = {card, sp: card._sp, hi: 0, ok: false, p: null, timer: null}; card.classList.add("active"); mount(); setTimeout(() => card.scrollIntoView({block: "nearest", behavior: "smooth"}), 60); }
function stopActive() { if (!act) return; clearTimeout(act.timer); try { act.p && act.p.destroy(); } catch (e) {} act.card.classList.remove("active", "failed"); act.card._thumb(); act = null; player = null; $("#dock").hidden = true; }
function mount() {
  const a = act, box = a.card.querySelector(".ratio"), host = HOSTS[a.hi]; clearTimeout(a.timer);
  try { a.p && a.p.destroy(); } catch (e) {} a.p = null; a.card.classList.remove("failed"); box.textContent = "";
  const m = document.createElement("div"); box.append(m);
  const vars = {autoplay: 1, playsinline: 1, rel: 0, hl: "ar"}, cfg = {host, playerVars: vars, events: {
    onReady: () => { $("#dock").hidden = false; },
    onAutoplayBlocked: () => { clearTimeout(a.timer); a.ok = true; },
    onStateChange: ev => { if (ev.data === 1 || ev.data === 3) { clearTimeout(a.timer); a.ok = true; } st(ev); },
    onError: ev => fail(ev.data)}};
  if (a.sp.list) { vars.listType = "playlist"; vars.list = a.sp.list; } else cfg.videoId = a.sp.id;
  loadYT().then(() => { if (act !== a) return; a.p = player = new YT.Player(m, cfg); a.timer = setTimeout(() => fail(0), 9000); })
    .catch(() => { if (act !== a) return; const f = document.createElement("iframe"); f.title = a.sp.title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      f.src = host + (a.sp.list ? "/embed?listType=playlist&list=" + a.sp.list : "/embed/" + a.sp.id) + (a.sp.list ? "&" : "?") + "autoplay=1&rel=0&playsinline=1&hl=ar"; box.textContent = ""; box.append(f); });
}
function fail(code) {
  const a = act; if (!a || a.ok) return; clearTimeout(a.timer);
  if (![100, 101, 150, 152, 153].includes(code) && a.hi < HOSTS.length - 1) { a.hi++; mount(); return; }
  const box = a.card.querySelector(".ratio"); try { a.p && a.p.destroy(); } catch (e) {} a.p = null; box.textContent = ""; a.card.classList.add("failed");
  const d = document.createElement("div"), p = document.createElement("p"), x = document.createElement("a"), r = document.createElement("button");
  d.className = "fail";
  p.textContent = code === 100 ? "هذا الفيديو غير متاح حاليًا على يوتيوب." : [101, 150, 152, 153].includes(code) ? "هذا الفيديو لا يسمح بالتشغيل المدمج. يمكنك مشاهدته مباشرة على يوتيوب." : "يوتيوب منع التشغيل المدمج على شبكتك الحالية (غالبًا بسبب الـVPN). يمكنك المشاهدة مباشرة على يوتيوب.";
  x.className = "btn small"; x.href = ytUrl(a.sp); x.target = "_blank"; x.rel = "noopener"; x.textContent = "افتح على يوتيوب";
  r.className = "btn ghost small"; r.textContent = "إعادة المحاولة"; r.onclick = () => { a.hi = 0; a.ok = false; mount(); };
  d.append(p, x, r); box.append(d);
}
function st(ev) {
  if (!act) return; const d = ev.data;
  if (d === 1) { const au = $("#aud"); if (au && !au.paused) { au.pause(); playing = false; btn(); } try { $("#dockTitle").textContent = player.getVideoData().title; } catch (e) {} }
  $("#pp").textContent = d === 1 ? "⏸" : "▶";
  if (d === 0) { if (act.sp.list) { if (!$("#auto").checked) setTimeout(() => { try { player.pauseVideo(); } catch (e) {} }, 500); } else if ($("#auto").checked) step(1); }
}
function step(d) {
  if (!act) return;
  if (act.sp.list) { try { d > 0 ? player.nextVideo() : player.previousVideo(); } catch (e) {} return; }
  const cs = [...document.querySelectorAll(".card[data-id]")], i = cs.indexOf(act.card); if (cs.length > 1) openCard(cs[(i + d + cs.length) % cs.length]);
}
$("#pp").onclick = () => { try { player.getPlayerState() === 1 ? player.pauseVideo() : player.playVideo(); } catch (e) {} };
$("#next").onclick = () => step(1); $("#prev").onclick = () => step(-1);
$("#audioOnly").onclick = e => { const o = document.body.classList.toggle("audio-only"); e.currentTarget.setAttribute("aria-pressed", o); e.currentTarget.textContent = o ? "🎬 إظهار الفيديو" : "🎧 استماع بدون فيديو"; };
function schema() { // VideoObject لما له تاريخ حقيقي فقط
  const v = videos.filter(x => toDate(x.date)).slice(0, 10); if (!v.length) return;
  const s = document.createElement("script"); s.type = "application/ld+json";
  s.textContent = JSON.stringify(v.map(x => ({"@context": "https://schema.org", "@type": "VideoObject", name: x.title, description: x.title + " — القرآن حياة", thumbnailUrl: `https://i.ytimg.com/vi/${x.id}/hqdefault.jpg`, uploadDate: toDate(x.date).toISOString(), embedUrl: `https://www.youtube-nocookie.com/embed/${x.id}`})));
  document.head.append(s);
}
render();

/* ===================== أدوات مشتركة ===================== */
const js = {g(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}, s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}, d(k){try{localStorage.removeItem(k)}catch(e){}}};
const AR = n => Number(n).toLocaleString("ar-EG");
async function getJSON(u, ms = 9000) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(u, {signal: c.signal}); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); } }
function lazy(sel, fn) { const el = $(sel); if (!("IntersectionObserver" in window)) return fn(); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); fn(); } }, {rootMargin: "300px"}).observe(el); }

/* ===================== مواقيت الصلاة (Aladhan) ===================== */
const PT_N = [["Fajr","الفجر"],["Sunrise","الشروق"],["Dhuhr","الظهر"],["Asr","العصر"],["Maghrib","المغرب"],["Isha","العشاء"]];
let pt = null;
const pMsg = t => $("#pMsg").textContent = t || "";
const dayKey = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const hm = v => v.split(" ")[0].split(":").map(Number);
const t12 = v => { const [h, m] = hm(v); return new Date(2000, 0, 1, h, m).toLocaleTimeString("ar-EG", {hour: "numeric", minute: "2-digit"}); };
async function loadPrayer(force) {
  const loc = js.g("qh_ploc"), set = js.g("qh_pset") || {city: PRAYER.city, country: PRAYER.country, label: PRAYER.label};
  const label = loc ? "موقعك الحالي" : set.label, key = (loc ? "g|" + loc.lat + "," + loc.lon : "c|" + set.city + "|" + set.country) + "|" + dayKey(), c = js.g("qh_pt");
  if (!force && c && c.k === key) { showPrayer(c.d, c.l); return; }
  const url = loc ? `https://api.aladhan.com/v1/timings?latitude=${loc.lat}&longitude=${loc.lon}` : `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(set.city)}&country=${encodeURIComponent(set.country)}&method=${PRAYER.method}`;
  try {
    const j = await getJSON(url), d = {t: j.data.timings, h: j.data.date && j.data.date.hijri};
    if (!d.t || !d.t.Fajr) throw 0;
    js.s("qh_pt", {k: key, d, l: label}); showPrayer(d, label); pMsg("");
  } catch (e) {
    if (c) { showPrayer(c.d, c.l); pMsg("تعذّر التحديث الآن، هذه آخر مواقيت محفوظة (قد تكون ليوم سابق)."); }
    else { pt = null; $("#times").textContent = ""; $("#pCity").textContent = ""; $("#nextP").textContent = ""; pMsg("تعذّر تحميل المواقيت الآن. تأكد من الاتصال ثم اضغط «تحديث»."); }
  }
}
function showPrayer(d, label) {
  pt = d.t; $("#pCity").textContent = "المدينة: " + label;
  $("#hijri").textContent = d.h && d.h.month ? `${AR(d.h.day)} ${d.h.month.ar} ${AR(d.h.year)} هـ` : "";
  $("#times").innerHTML = PT_N.map(([k, n]) => `<div class="t" data-k="${k}"><b>${n}</b><span>${t12(pt[k])}</span></div>`).join("");
  tick();
}
function tick() {
  if (!pt) return;
  const now = new Date(), mk = (k, add = 0) => { const [h, m] = hm(pt[k]); return new Date(now.getFullYear(), now.getMonth(), now.getDate() + add, h, m); };
  let nk = null, nd = null;
  for (const k of ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"]) { const t = mk(k); if (t > now) { nk = k; nd = t; break; } }
  if (!nk) { nk = "Fajr"; nd = mk("Fajr", 1); }
  const mins = Math.max(0, Math.round((nd - now) / 6e4)), name = PT_N.find(x => x[0] === nk)[1];
  $("#nextP").textContent = `الصلاة القادمة: ${name} بعد ${mins >= 60 ? AR(Math.floor(mins / 60)) + " ساعة و" : ""}${AR(mins % 60)} دقيقة`;
  document.querySelectorAll(".t").forEach(e => e.classList.toggle("on", e.dataset.k === nk));
}
setInterval(tick, 30000);
$("#saveCity").onclick = () => { const c = $("#cityIn").value.trim(), k = $("#countryIn").value.trim(); if (!c || !k) { pMsg("اكتب المدينة والدولة بالإنجليزية."); return; } js.s("qh_pset", {city: c, country: k, label: c}); js.d("qh_ploc"); loadPrayer(true); };
$("#locate").onclick = () => {
  if (!navigator.geolocation) { pMsg("المتصفح لا يدعم تحديد الموقع."); return; }
  pMsg("جارٍ تحديد الموقع…");
  navigator.geolocation.getCurrentPosition(p => { js.s("qh_ploc", {lat: +p.coords.latitude.toFixed(2), lon: +p.coords.longitude.toFixed(2)}); loadPrayer(true); }, () => pMsg("لم نتمكن من تحديد موقعك. يمكنك كتابة المدينة يدويًا."), {timeout: 8000, maximumAge: 36e5});
};
lazy("#prayer", () => loadPrayer(false));

/* ===================== المصحف والتلاوة (alquran.cloud + islamic.network) ===================== */
const norm = x => x.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200C-\u200F]/g, "").replace(/[ٱأإآ]/g, "ا");
const stripBsm = t => { const w = t.trim().split(/\s+/); return norm(w.slice(0, 4).join(" ")) === "بسم الله الرحمن الرحيم" ? w.slice(4).join(" ") : t; };
const aud = $("#aud"), sel = $("#surahSel"), box = $("#ayat");
let cur = null, ai = -1, playing = false, br = 128;
const mMsg = t => $("#mMsg").textContent = t || "";
const btn = () => $("#playSurah").textContent = playing ? "⏸ إيقاف مؤقت" : "▶ استماع";
$("#reciter").innerHTML = READERS.map(r => `<option value="${r[0]}">${r[1]}</option>`).join("");
$("#reciter").value = js.g("qh_rec") || READERS[0][0];
async function loadList() {
  let L = js.g("qh_list");
  if (!L || L.length !== 114) {
    try { const j = await getJSON("https://api.alquran.cloud/v1/surah"); L = j.data.map(x => ({n: x.number, name: x.name})); if (L.length !== 114) throw 0; js.s("qh_list", L); }
    catch (e) { mMsg("تعذّر تحميل فهرس السور. تأكد من الاتصال ثم أعد المحاولة."); $("#retry").hidden = false; return; }
  }
  $("#retry").hidden = true; mMsg("");
  sel.innerHTML = L.map(x => `<option value="${x.n}">${AR(x.n)}. ${x.name}</option>`).join("");
  const last = +js.g("qh_last") || 1; sel.value = last; openSurah(last);
}
async function openSurah(n, ay) {
  n = +n; stopAudio(); mMsg("جارٍ التحميل…"); box.textContent = "";
  let d = js.g("qh_s" + n);
  if (!d) {
    try {
      const j = await getJSON(`https://api.alquran.cloud/v1/surah/${n}/quran-uthmani`, 20000), A = j.data.ayahs;
      if (!A || !A.length) throw 0;
      d = {f: A[0].number, t: A.map(x => x.text)}; if (n !== 1 && n !== 9) d.t[0] = stripBsm(d.t[0]);
      js.s("qh_s" + n, d);
    } catch (e) { mMsg("تعذّر تحميل السورة الآن. لا نعرض نصًا ناقصًا؛ أعد المحاولة عند توفر الاتصال."); return; }
  }
  cur = d; js.s("qh_last", n); $("#bsm").hidden = (n === 1 || n === 9); mMsg("");
  const fr = document.createDocumentFragment();
  d.t.forEach((t, i) => { const sp = document.createElement("span"); sp.className = "ay"; sp.dataset.i = i; sp.tabIndex = 0; sp.setAttribute("role", "button"); sp.append(t + " "); const b = document.createElement("b"); b.className = "no"; b.textContent = "﴿" + AR(i + 1) + "﴾"; sp.append(b, " "); fr.append(sp); });
  box.append(fr); box.scrollTop = 0;
  if (ay && box.children[ay - 1]) box.children[ay - 1].scrollIntoView({block: "center"});
}
function mark() { [...box.children].forEach((e, i) => e.classList.toggle("now", i === ai)); const e = box.children[ai]; if (e) e.scrollIntoView({block: "center", behavior: "smooth"}); }
function setSrc() { aud.src = `https://cdn.islamic.network/quran/audio/${br}/${$("#reciter").value}/${cur.f + ai}.mp3`; aud.play().then(() => { playing = true; btn(); }).catch(() => {}); }
function playAy(i) { if (!cur || i >= cur.t.length) { stopAudio(); return; } ai = i; br = 128; try { player && player.pauseVideo && player.pauseVideo(); } catch (e) {} mark(); setSrc(); }
function stopAudio() { aud.pause(); aud.removeAttribute("src"); aud.load(); playing = false; ai = -1; btn(); [...box.children].forEach(e => e.classList.remove("now")); }
aud.onended = () => playAy(ai + 1);
aud.onerror = () => { if (!aud.getAttribute("src")) return; if (br === 128) { br = 64; setSrc(); return; } mMsg("تعذّر تشغيل الصوت الآن (تحقق من الاتصال أو جرّب قارئًا آخر)."); stopAudio(); };
$("#playSurah").onclick = () => { if (!cur) return; if (playing) { aud.pause(); playing = false; btn(); } else if (ai >= 0 && aud.getAttribute("src")) { aud.play(); playing = true; btn(); } else playAy(0); };
box.onclick = e => { const s = e.target.closest(".ay"); if (s) playAy(+s.dataset.i); };
box.onkeydown = e => { if (e.key === "Enter") { const s = e.target.closest(".ay"); if (s) playAy(+s.dataset.i); } };
sel.onchange = () => openSurah(sel.value);
$("#reciter").onchange = e => { js.s("qh_rec", e.target.value); if (playing && ai >= 0) { br = 128; setSrc(); } };
$("#retry").onclick = loadList;
lazy("#mushaf", loadList);

/* ===================== الأذكار (نصوص ثابتة من حصن المسلم) ===================== */
const KURSI = "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ";
const Z_Q = [{t: KURSI, n: 1, q: 2, a: 255}, {t: "قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ", n: 3, q: 112}, {t: "سورة الفلق", n: 3, q: 113}, {t: "سورة الناس", n: 3, q: 114}];
const Z_RAD = {t: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا", n: 3};
const Z_AF = {t: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ", n: 3};
const TAHLEEL = "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ";
const ADHKAR = {
  sabah: [...Z_Q,
    {t: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، " + TAHLEEL, n: 1},
    {t: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ", n: 1}, Z_RAD, Z_AF, {t: TAHLEEL, n: 100}],
  masaa: [...Z_Q,
    {t: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، " + TAHLEEL, n: 1},
    {t: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ", n: 1}, Z_RAD, Z_AF],
  dua: [
    {t: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ", n: 1},
    {t: "رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ", n: 1},
    {t: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", n: 1}]
};
let zk = new Date().getHours() < 12 ? "sabah" : "masaa", zc = {};
function renderZ() {
  document.querySelectorAll("#zTabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.k === zk));
  const c = $("#adhkarList"); c.textContent = "";
  ADHKAR[zk].forEach((x, i) => {
    const id = zk + i; if (zc[id] == null) zc[id] = x.n;
    const card = document.createElement("article"), p = document.createElement("p"), f = document.createElement("div"), b = document.createElement("button");
    card.className = "zk" + (zc[id] === 0 ? " done" : ""); p.className = "zt"; p.textContent = x.t; f.className = "zf"; b.className = "btn small cnt";
    const lab = () => b.textContent = zc[id] === 0 ? "تم ✓" : (x.n > 1 ? "المتبقي: " + AR(zc[id]) : "اضغط عند الانتهاء");
    lab(); b.onclick = () => { if (zc[id] > 0) { zc[id]--; lab(); card.classList.toggle("done", zc[id] === 0); } };
    f.append(b);
    if (x.q) { const r = document.createElement("button"); r.className = "btn ghost small"; r.textContent = "اقرأها في المصحف"; r.onclick = () => { location.hash = "mushaf"; sel.value = x.q; js.s("qh_last", x.q); openSurah(x.q, x.a); }; f.append(r); }
    card.append(p, f); c.append(card);
  });
}
$("#zTabs").onclick = e => { const b = e.target.closest("button"); if (b) { zk = b.dataset.k; renderZ(); } };
$("#zReset").onclick = () => { Object.keys(zc).filter(k => k.startsWith(zk)).forEach(k => delete zc[k]); renderZ(); };
renderZ();

load();
lazy("#videos", () => loadYT().catch(() => {})); // تحميل سكربت واجهة يوتيوب مسبقًا (بدون أي iframe) ليبدأ التشغيل أسرع عند الضغط
