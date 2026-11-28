/* ===================== الإعدادات (عدّل من هنا فقط) ===================== */
const CHANNEL_ID = "UCtj1kKh-VMChmLGux7noToQ";
const HANDLE = "@eltareekelaallah1";
const CHANNEL_URL = "https://youtube.com/@eltareekelaallah1";
const UPLOADS_PLAYLIST_ID = "UUtj1kKh-VMChmLGux7noToQ";
// مفتاح YouTube Data API v3 (اختياري). اتركه فارغًا إن لم تستخدمه.
// ضعه فقط بعد تقييده من Google Cloud Console بـ: HTTP referrers = نطاق موقعك،
// وبـ: YouTube Data API v3 فقط. المفتاح المقيَّد آمن للظهور في الكود العام.
const API_KEY = "";
// قائمة احتياطية يدوية (معرّف الفيديو فقط). تعمل بدون مفتاح.
const VIDEO_IDS = [
  // "dQw4w9WgXcQ"  ← استبدلها بمعرّفات فيديوهاتك، مثل: "AbC123xyz_-"
];
const SITE = {
  about: "«القرآن حياة» قناة شخصية متواضعة، أنشأتها لأشارك فيها تلاوات قرآنية هادئة ومقاطع قصيرة وأدعية. أرجو أن يجد فيها كل زائر لحظة سكينة وتذكيرًا لطيفًا بآيات الله، وأن يكون القرآن حياة لقلبه. أسأل الله أن يتقبّل العمل ويجعله خالصًا لوجهه.",
  goals: ["نشر تلاوات قرآنية مريحة للسمع والقلب.", "تذكير يومي هادئ بآية ودعاء.", "إتاحة الاستماع بسهولة من الهاتف في أي وقت."],
  links: [ // أماكن جاهزة: عدّل الروابط أو احذف ما لا تحتاجه
    {t: "يوتيوب", u: CHANNEL_URL},
    {t: "تيك توك", u: "#"}, {t: "إنستغرام", u: "#"}, {t: "تيليجرام", u: "#"}
  ],
  email: "your-email@example.com",
  formspree: "" // مثال: "https://formspree.io/f/xxxxxxx" ؛ إن تُرك فارغًا يُستخدم mailto
};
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
const DHIKR = ["سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّهِ","أَسْتَغْفِرُ ٱللَّهَ وَأَتُوبُ إِلَيْهِ","ٱللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ","حَسْبِيَ ٱللَّهُ لَا إِلَـٰهَ إِلَّا هُوَ","سُبْحَانَ ٱللَّهِ وَٱلْحَمْدُ لِلَّهِ وَلَا إِلَـٰهَ إِلَّا ٱللَّهُ وَٱللَّهُ أَكْبَرُ"];
/* ========================= نهاية الإعدادات ========================= */

const $ = s => document.querySelector(s);
const store = {get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let listMode = true, videos = [], shown = 12, filter = "all", query = "", idx = 0, player, nextToken = null, placeholder = false;

/* الوضع الليلي */
const root = document.documentElement;
root.dataset.theme = store.get("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("theme", root.dataset.theme); };
$("#menuBtn").onclick = e => { const o = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
$("#nav").onclick = () => $("#nav").classList.remove("open");
/* المشغّل الرسمي لقائمة رفع القناة كاملة: بدون أي مفتاح */
const PLAYLIST_SRC = "https://www.youtube-nocookie.com/embed?listType=playlist&list=" + UPLOADS_PLAYLIST_ID + "&rel=0&playsinline=1&hl=ar&enablejsapi=1" + (/^https?:/.test(location.protocol) ? "&origin=" + encodeURIComponent(location.origin) : "");
$("#player").src = PLAYLIST_SRC;
$("#nowTitle").textContent = "آخر فيديوهات القناة — تصفّح القائمة من داخل المشغّل";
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
$("#links").innerHTML = SITE.links.map(l => `<a class="btn ghost small" href="${l.u}" target="_blank" rel="noopener">${l.t}</a>`).join("");
let di = dayN % DHIKR.length; const showDhikr = () => $("#dhikr").textContent = DHIKR[di];
showDhikr(); $("#nextDhikr").onclick = () => { di = (di + 1) % DHIKR.length; showDhikr(); };
$("#form").onsubmit = async e => {
  e.preventDefault(); const f = new FormData(e.target);
  if (SITE.formspree) {
    try { const r = await fetch(SITE.formspree, {method:"POST", body:f, headers:{Accept:"application/json"}}); alert(r.ok ? "وصلت رسالتك، جزاك الله خيرًا." : "تعذّر الإرسال، حاول لاحقًا."); if (r.ok) e.target.reset(); } catch (x) { alert("تعذّر الإرسال، حاول لاحقًا."); }
  } else location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("رسالة من موقع القرآن حياة")}&body=${encodeURIComponent(f.get("n") + "\n\n" + f.get("m"))}`;
};

/* جلب الفيديوهات */
const kind = t => /short|شورت|شورتس|#shorts/i.test(t) ? "shorts" : /دعاء|ادعية|أدعية|اذكار|أذكار/.test(t) ? "dua" : "tilawa";
async function fetchApi() {
  const u = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${UPLOADS_PLAYLIST_ID}&key=${API_KEY}` + (nextToken ? `&pageToken=${nextToken}` : "");
  const r = await fetch(u); if (!r.ok) throw 0; const j = await r.json(); nextToken = j.nextPageToken || null;
  return (j.items || []).filter(i => i.snippet.title !== "Private video" && i.snippet.title !== "Deleted video")
    .map(i => ({id: i.snippet.resourceId.videoId, title: i.snippet.title, date: i.snippet.publishedAt, k: kind(i.snippet.title)}));
}
async function load() {
  if (API_KEY) { try { videos = await fetchApi(); } catch (e) { videos = []; } }
  if (!videos.length && VIDEO_IDS.length) videos = VIDEO_IDS.map((id, n) => ({id, title: "فيديو " + (n + 1), date: "", k: "tilawa"}));
  if (!videos.length) { placeholder = true; }
  document.querySelector(".tools").hidden = placeholder;
  render(); initPlayer(); schema();
}
const fmt = d => d ? new Date(d).toLocaleDateString("ar", {year:"numeric", month:"long", day:"numeric"}) : "";
function list() { return videos.filter(v => (filter === "all" || v.k === filter) && v.title.toLowerCase().includes(query)); }
function render() {
  const l = list(), g = $("#grid"), m = $("#gridMsg");
  g.innerHTML = ""; m.hidden = true;
  if (placeholder) { m.hidden = false; m.textContent = "تصفّح كل فيديوهات القناة من المشغّل أعلاه (القائمة الجانبية وأزرار التالي والسابق). لإظهار البطاقات والبحث والتبويبات أضف معرّفات فيديوهات أو مفتاح API في ملف script.js."; }
  else if (!l.length) { m.hidden = false; m.textContent = "لا توجد نتائج مطابقة."; }
  l.slice(0, shown).forEach(v => {
    const b = document.createElement("button"); b.className = "card" + (videos[idx] && videos[idx].id === v.id ? " on" : "");
    b.innerHTML = `<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"><b></b><small>${fmt(v.date)}</small>`;
    b.querySelector("b").textContent = v.title; b.onclick = () => { idx = videos.indexOf(v); play(); $("#playerBox").scrollIntoView({behavior:"smooth", block:"center"}); };
    g.append(b);
  });
  $("#more").hidden = !(l.length > shown || nextToken);
}
$("#more").onclick = async () => { shown += 12; if (shown > list().length && nextToken) { try { videos = videos.concat(await fetchApi()); } catch (e) { nextToken = null; } } render(); };
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; document.querySelectorAll("#tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); filter = b.dataset.f; shown = 12; render(); };
$("#search").oninput = e => { query = e.target.value.trim().toLowerCase(); shown = 12; render(); };

/* المشغّل (YouTube IFrame API عبر youtube-nocookie) */
function initPlayer() { const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.append(s); }
window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player("player", {events: {onStateChange: st, onReady: () => $("#dock").hidden = false}});
};
function play() { if (!player || !player.loadVideoById || !videos[idx]) return; listMode = false; player.loadVideoById(videos[idx].id); $("#nowTitle").textContent = $("#dockTitle").textContent = videos[idx].title; render(); }
function st(e) {
  $("#pp").textContent = e.data === 1 ? "⏸" : "▶";
  if (e.data === 1) { try { const t = player.getVideoData().title; $("#nowTitle").textContent = $("#dockTitle").textContent = t; } catch (x) {} }
  if (e.data === 0) { if (listMode) { if (!$("#auto").checked) setTimeout(() => player.pauseVideo(), 500); } else if ($("#auto").checked) step(1); }
}
function step(d) { if (listMode || !videos.length) { d > 0 ? player.nextVideo() : player.previousVideo(); return; } idx = (idx + d + videos.length) % videos.length; play(); }
$("#pp").onclick = () => player && (player.getPlayerState() === 1 ? player.pauseVideo() : player.playVideo());
$("#next").onclick = () => step(1); $("#prev").onclick = () => step(-1);
$("#audioOnly").onclick = e => { const a = $("#playerBox").classList.toggle("audio"); e.currentTarget.setAttribute("aria-pressed", a); e.currentTarget.textContent = a ? "🎬 إظهار الفيديو" : "🎧 استماع بدون فيديو"; };

/* بيانات منظّمة VideoObject */
function schema() {
  if (!videos.length) return;
  const s = document.createElement("script"); s.type = "application/ld+json";
  s.textContent = JSON.stringify(videos.slice(0, 10).map(v => ({"@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.title + " — القرآن حياة", thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, uploadDate: v.date || undefined, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`})));
  document.head.append(s);
}
load();
