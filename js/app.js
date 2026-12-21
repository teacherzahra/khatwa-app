/* منصة خطوة ذكية التعليمية — منطق الصفحة */
(function(){
"use strict";
var $=function(id){return document.getElementById(id);};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
window.esc=esc;
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};
var SITE_URL="https://teacherzahra.github.io/khatwa-app/";

/* ---------- الثوابت ---------- */
var GRADES=[{n:1,t:"الصف الأول",c:"#FF5A4E"},{n:2,t:"الصف الثاني",c:"#F4A30B"},{n:3,t:"الصف الثالث",c:"#16A866"},{n:4,t:"الصف الرابع",c:"#2E7CF6"}];
var I={
 lessons:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
 games:'<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.5" r="1" fill="currentColor"/>',
 activities:'<path d="M9 4h6a1 1 0 0 1 1 1v1h2a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2V5a1 1 0 0 1 1-1z"/><path d="M9 13l2 2 4-4"/>',
 shows:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M10 8l4 2-4 2z"/>',
 books:'<path d="M12 6c-2-1.6-5-2-8-1.2v13c3-.8 6-.4 8 1.2 2-1.6 5-2 8-1.2v-13c-3-.8-6-.4-8 1.2z"/><path d="M12 6v13"/>',
 videos:'<rect x="2.5" y="5" width="14" height="14" rx="3"/><path d="M16.5 10l5-3v10l-5-3"/>',
 class:'<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.5 9.2l5.9-.9z"/>',
 tests:'<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M7.5 12.5l3 3 6-7"/>',
 strat:'<path d="M10 3h4v2.5a1.5 1.5 0 1 0 3 0V5h3v5h-1.5a1.5 1.5 0 1 0 0 3H20v6a2 2 0 0 1-2 2h-4v-1.5a1.5 1.5 0 1 0-3 0V21H6a2 2 0 0 1-2-2v-5h1.5a1.5 1.5 0 1 0 0-3H4V5a2 2 0 0 1 2-2h4z"/>',mag:'<path d="M4 5h11a1 1 0 0 1 1 1v13H5a1 1 0 0 1-1-1z"/><path d="M16 9h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-3"/><path d="M7 9h5M7 12h5M7 15h5"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
 book:'<path d="M12 6c-2-1.6-5-2-8-1.2v13c3-.8 6-.4 8 1.2 2-1.6 5-2 8-1.2v-13c-3-.8-6-.4-8 1.2z"/><path d="M12 6v13"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 left:'<path d="M15 6l-6 6 6 6"/>'
};
function ico(k,sz){return '<svg viewBox="0 0 24 24" width="'+(sz||24)+'" height="'+(sz||24)+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(I[k]||I.class)+'</svg>';}
var WA_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>';
var CATS=[
 {k:"lessons",t:"الدروس التفاعلية",s:"شرح بالصور والحركة",c:"#2E7CF6",a:"ابدأ الدرس"},
 {k:"games",t:"الألعاب",s:"تعلّم وأنت تلعب",c:"#FF5A4E",a:"العب الآن"},
 {k:"activities",t:"الأنشطة",s:"تدريب وتطبيق",c:"#16A866",a:"ابدأ النشاط"},
 {k:"tests",t:"اختبارات التدرّب",s:"تدرّب واعرف مستواك",c:"#D9480F",a:"ابدأ التدريب"},
 {k:"shows",t:"العروض",s:"عروض الحصة",c:"#7C4DFF",a:"افتح العرض"},
 {k:"books",t:"الكتب",s:"كتيّبات وكراسات",c:"#E58A00",a:"تصفّح الكتاب"},
 {k:"videos",t:"الفيديوهات",s:"شاهد وتعلّم",c:"#E0266F",a:"شاهد الفيديو"},
 {k:"class",t:"إدارة الصف",s:"ألعاب التعزيز",c:"#0E9F9A",a:"افتح الأداة"},
 {k:"strat",t:"التعلّم النشط",s:"استراتيجيات ووسائل",c:"#3D4FD6",a:"تصفّح"},
 {k:"mag",t:"مجلة الذكاء الاصطناعي",s:"أعداد للمعلمين والمهتمين بالتقانة",c:"#9B1C31",a:"اقرأ العدد"}
];
var CAT={};CATS.forEach(function(c){CAT[c.k]=c;});
var SUBJ={math:"الرياضيات",sci:"العلوم",gen:"عام"};

/* ---------- الحالة ---------- */
var DATA={site:{},items:[]},BY={};
var S={grade:0,cat:"all",subj:"all",q:"",sort:"new",n:12,fav:false};
var FAV={};try{FAV=JSON.parse(localStorage.getItem("khatwa-fav")||"{}")||{};}catch(e){FAV={};}
function saveFav(){try{localStorage.setItem("khatwa-fav",JSON.stringify(FAV));}catch(e){}}

/* ---------- أدوات ---------- */
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function isNew(i){if(!i.date)return false;var a=new Date(i.date+"T00:00:00"),b=new Date(today()+"T00:00:00");return (b-a)/864e5<=14;}
function gradeOf(i){return i.grade?GRADES[i.grade-1]:null;}
function kind(i){if(i.video)return "video";if(i.pages&&i.pages.list&&i.pages.list.length)return "book";if(i.url&&/^https:\/\/|\.html$/.test(i.url))return "link";if(i.file)return "file";return "none";}
function actLabel(i){var k=kind(i);if(k=="video")return "شاهد الفيديو";if(k=="book")return i.cat=="books"?"تصفّح الكتاب":(i.cat=="strat"?"تصفّح":(i.cat=="mag"?"اقرأ العدد":"استعرض الشرائح"));return (CAT[i.cat]||CATS[0]).a;}
/* نوع الملف المرفق: العروض تُحمّل بامتدادها الأصلي، والكتب PDF */
function fileExt(p){var m=/\.([a-z0-9]+)$/i.exec(p||"");return m?m[1].toLowerCase():"pdf";}
function fileLabel(p){var e=fileExt(p);return e=="pdf"?"تحميل PDF":"تحميل العرض ("+e.toUpperCase()+")";}
function fileDl(i){return (i.fileName||i.title)+"."+fileExt(i.file);}
/* وحدة الترقيم: صفحة للكتب والوسائل، وشريحة للعروض والألعاب والأنشطة */
function unitOf(i){return (i.cat=="books"||i.cat=="strat"||i.cat=="mag")?"صفحة":"شريحة";}
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove("on");},2200);}
function link(i){return SITE_URL+"#w-"+i.id;}
function waLink(){var u=DATA.site.wa||"";return /^https:\/\//.test(u)?u:"#";}
function fmtK(n){n=+n||0;if(n>=1000)return AR((Math.round(n/100)/10).toString().replace(".","٫"))+" ألف";return AR(n);}

function coverHTML(i){
  var c=CAT[i.cat]||CATS[0];
  if(i.cover)return '<img src="'+esc(i.cover)+'" alt="" loading="lazy" decoding="async">';
  return window.genCover?window.genCover(i,c):"";
}
function cardHTML(i){
  var c=CAT[i.cat]||CATS[0],g=gradeOf(i),k=kind(i);
  var kindIco=k=="video"?ico("play",20):k=="book"?ico("book",20):"";
  return '<article class="card" data-card="'+esc(i.id)+'" style="--c:'+c.c+';--gc:'+(g?g.c:"#16224F")+'">'+
   '<button class="open" data-open="'+esc(i.id)+'" aria-label="'+esc(i.title)+'">'+
    '<div class="cv">'+coverHTML(i)+'<span class="tag">'+(g?g.t:"لكل الصفوف")+'</span>'+(isNew(i)?'<span class="new">جديد</span>':"")+(kindIco?'<span class="kind">'+kindIco+'</span>':"")+'</div>'+
    '<div class="cb"><div class="meta"><span>'+c.t+'</span>'+(i.subj&&i.subj!="gen"?'<span class="gr">'+SUBJ[i.subj]+'</span>':"")+(i.deaf?'<span class="gr" style="--gc:#FF5A4E">الدمج السمعي</span>':"")+'</div>'+
    '<h3>'+esc(i.title)+'</h3><p>'+esc(i.desc||"")+'</p></div></button>'+
   '<div class="cf"><span class="act">'+actLabel(i)+ico("left",18)+'</span>'+
   '<button class="fav" data-fav="'+esc(i.id)+'" aria-pressed="'+(FAV[i.id]?"true":"false")+'" aria-label="أضف إلى المفضلة">'+ico("heart",22)+'</button></div></article>';
}

/* ---------- البطل: المسار ---------- */
function renderPath(){
  var pos=[[372,402],[176,338],[338,232],[150,140]];
  var d="M430 488 C 420 440, 400 430, "+pos[0][0]+" "+pos[0][1]+" S 230 380, "+pos[1][0]+" "+pos[1][1]+" S 360 290, "+pos[2][0]+" "+pos[2][1]+" S 170 200, "+pos[3][0]+" "+pos[3][1]+" S 250 70, 300 64";
  var o='<svg viewBox="0 0 500 500" role="group" aria-label="مسار الصفوف">'+
   '<circle cx="440" cy="70" r="46" fill="#fff" opacity=".35"/>'+
   '<g opacity=".9"><path d="M40 470c10-60 30-90 44-100M84 370c-30-6-50 4-60 18M84 370c-14-22-36-26-52-20M84 370c28-12 50-6 60 6M84 370c22-24 44-26 58-18" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M84 370c-30-6-50 4-60 18 18-4 40-8 60-18zM84 370c-14-22-36-26-52-20 20 4 36 10 52 20zM84 370c28-12 50-6 60 6-20-4-40-4-60-6zM84 370c22-24 44-26 58-18-20 2-40 8-58 18z" fill="#16A866"/></g>'+
   '<path class="trail" d="'+d+'" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" opacity=".55"/>';
  /* المصباح */
  o+='<g transform="translate(300 64)"><circle class="bulb-glow" r="58" fill="#fff" opacity=".7"/><circle r="36" fill="#FFF3C4"/>'+
     '<path d="M-22 -4a22 22 0 1 1 44 0c0 9-6 14-9 19-2 3-3 6-3 9h-20c0-3-1-6-3-9-3-5-9-10-9-19z" fill="#FFD84D" stroke="#16224F" stroke-width="4" stroke-linejoin="round"/>'+
     '<rect x="-11" y="26" width="22" height="9" rx="3" fill="#fff" stroke="#16224F" stroke-width="4"/><path d="M-9 -8a10 10 0 0 1 8-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>'+
     '<path d="M0 -62v-10M-44 -44l-8-8M44 -44l8-8M-62 -4h-10M62 -4h10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></g>';
  /* زخارف */
  o+='<g font-family="Lalezar,sans-serif" fill="currentColor" opacity=".85"><text x="452" y="270" font-size="44">+</text><text x="60" y="250" font-size="40">×</text><text x="270" y="470" font-size="36">=</text></g>'+
     '<g transform="translate(450 330) rotate(12)"><path d="M-8 -22h16M-5 -22v12l-12 22a5 5 0 0 0 4 7h26a5 5 0 0 0 4-7L5 -10v-12" fill="#fff" stroke="#16224F" stroke-width="3.5" stroke-linejoin="round"/><path d="M-11 8h22l5 9a5 5 0 0 1-4 7h-24a5 5 0 0 1-4-7z" fill="#2E7CF6"/></g>';
  GRADES.forEach(function(g,k){
    var p=pos[k],cnt=DATA.items.filter(function(i){return i.grade==g.n;}).length;
    var dark=k==1?"#16224F":"#fff";
    o+='<g class="stone" tabindex="0" role="button" data-grade="'+g.n+'" aria-label="'+g.t+'، '+AR(cnt)+' عمل" style="transform-origin:'+p[0]+'px '+p[1]+'px">'+
      '<ellipse cx="'+p[0]+'" cy="'+(p[1]+44)+'" rx="70" ry="14" fill="#000" opacity=".16"/>'+
      '<g class="lift"><rect x="'+(p[0]-64)+'" y="'+(p[1]-30)+'" width="128" height="70" rx="26" fill="'+g.c+'" style="filter:brightness(.72)"/>'+
      '<rect class="st-top" x="'+(p[0]-64)+'" y="'+(p[1]-44)+'" width="128" height="70" rx="26" fill="'+g.c+'" stroke="#16224F" stroke-width="4"/>'+
      '<text x="'+p[0]+'" y="'+(p[1]+8)+'" text-anchor="middle" font-family="Lalezar,sans-serif" font-size="50" fill="'+dark+'">'+AR(g.n)+'</text>'+
      '<rect x="'+(p[0]-54)+'" y="'+(p[1]+36)+'" width="108" height="30" rx="15" fill="#fff" stroke="#16224F" stroke-width="3"/>'+
      '<text x="'+p[0]+'" y="'+(p[1]+57)+'" text-anchor="middle" font-family="Readex,sans-serif" font-weight="700" font-size="15" fill="#16224F">'+g.t+'</text></g></g>';
  });
  o+='</svg>';
  $("path").innerHTML=o;
}

/* ---------- الأقسام الثابتة ---------- */
function renderHero(){
  var n=DATA.items.length,deaf=DATA.items.filter(function(i){return i.deaf;}).length;
  $("hero-stats").innerHTML='<div><b>'+AR(n)+'+</b><span>عمل تعليمي</span></div><div><b>'+AR(4)+'</b><span>صفوف دراسية</span></div><div><b>'+AR(deaf)+'</b><span>عمل للدمج السمعي</span></div>'+(+DATA.site.waFollowers?'<div><b>'+fmtK(DATA.site.waFollowers)+'</b><span>متابع للقناة</span></div>':"");
  var q=["الكسور","الضرب","حالات المادة","الوقت","الطيور","النقود"];
  $("quick").insertAdjacentHTML("beforeend",q.map(function(w){return '<button type="button" data-q="'+w+'">'+w+'</button>';}).join(""));
}
function renderGrades(){
  $("grade-cards").innerHTML=GRADES.map(function(g,k){
    var cnt=DATA.items.filter(function(i){return i.grade==g.n||!i.grade;}).length;
    return '<button class="gcard'+(k==1?" yel":"")+'" data-grade="'+g.n+'" style="--c:'+g.c+';background:'+g.c+'"><span class="num">'+AR(g.n)+'</span><b>'+g.t+'</b><span>'+AR(cnt)+' عمل مناسب لهذا الصف</span><span class="go">ادخل'+ico("left",18)+'</span></button>';
  }).join("");
}
function renderCats(){
  $("cat-tiles").innerHTML=CATS.map(function(c){
    var cnt=DATA.items.filter(function(i){return i.cat==c.k;}).length;
    return '<button class="cat" data-cat="'+c.k+'" style="--c:'+c.c+'"><span class="ci">'+ico(c.k,32)+'</span><b>'+c.t+'</b><small>'+AR(cnt)+' عمل</small></button>';
  }).join("");
}
function newest(){return DATA.items.slice().sort(function(a,b){return String(b.date).localeCompare(String(a.date));});}
function renderSections(){
  $("new-rail").innerHTML=newest().slice(0,10).map(cardHTML).join("");
  $("deaf-grid").innerHTML=DATA.items.filter(function(i){return i.deaf;}).map(cardHTML).join("")||'<div class="empty">ستُضاف الأعمال قريباً.</div>';
  $("strat-grid").innerHTML=DATA.items.filter(function(i){return i.cat=="strat";}).map(cardHTML).join("");
  $("vid-grid").innerHTML=DATA.items.filter(function(i){return i.video;}).map(function(i){
    return '<button class="vcard" data-open="'+esc(i.id)+'"><img src="'+esc(i.cover)+'" alt="" loading="lazy"><span class="play">'+ico("play",32)+'</span><div><b>'+esc(i.title)+'</b><small>'+esc(i.desc||"")+'</small></div></button>';
  }).join("");
}

/* ---------- المكتبة ---------- */
function norm(s){return String(s||"").replace(/[ًٌٍَُِّْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase();}
function filtered(){
  var q=norm(S.q).trim();
  var list=DATA.items.filter(function(i){
    if(S.fav&&!FAV[i.id])return false;
    if(S.grade&&i.grade&&i.grade!=S.grade)return false;
    if(S.cat!="all"&&i.cat!=S.cat)return false;
    if(S.subj!="all"&&i.subj!=S.subj)return false;
    if(q&&norm(i.title+" "+(i.desc||"")+" "+(CAT[i.cat]||{}).t).indexOf(q)<0)return false;
    return true;
  });
  list.sort(S.sort=="az"?function(a,b){return a.title.localeCompare(b.title,"ar");}:function(a,b){return String(b.date).localeCompare(String(a.date));});
  return list;
}
function renderFilters(){
  $("f-grade").innerHTML=['<button class="chip" data-fg="0" aria-pressed="'+(!S.grade&&!S.fav)+'">كل الصفوف</button>'].concat(GRADES.map(function(g){return '<button class="chip" data-fg="'+g.n+'" aria-pressed="'+(S.grade==g.n)+'"><span style="width:10px;height:10px;border-radius:50%;background:'+g.c+'"></span>'+g.t+'</button>';}),['<button class="chip" data-fav-filter aria-pressed="'+S.fav+'">'+ico("heart",16)+'مفضّلتي</button>']).join("");
  $("f-cat").innerHTML=['<button class="chip" data-fc="all" aria-pressed="'+(S.cat=="all")+'">كل الأقسام</button>'].concat(CATS.map(function(c){return '<button class="chip" data-fc="'+c.k+'" aria-pressed="'+(S.cat==c.k)+'">'+c.t+'</button>';})).join("");
  $("f-subj").value=S.subj;$("f-sort").value=S.sort;
  if($("lq").value!==S.q)$("lq").value=S.q;
}
function renderLib(){
  renderFilters();
  var list=filtered();
  var g=S.grade?GRADES[S.grade-1].t:"",c=S.cat!="all"?CAT[S.cat].t:"";
  $("lib-title").textContent=S.fav?"مفضّلتي":(c||"مكتبة الأعمال");
  $("lib-sub").textContent=S.fav?"الأعمال التي حفظتها على هذا الجهاز.":(g?"أعمال "+g+"، ومعها الأعمال المناسبة لكل الصفوف.":"كل الأعمال من جميع الصفوف.");
  $("count").textContent=AR(list.length)+" نتيجة";
  if(!list.length){$("lib-grid").innerHTML='<div class="empty"><b>'+(S.fav?"لا توجد أعمال في مفضّلتك بعد":"لا نتائج")+'</b>'+(S.fav?"اضغط على القلب في أي بطاقة لحفظها هنا.":"جرّب كلمة أخرى أو اختر «كل الصفوف».")+'</div>';$("more").innerHTML="";return;}
  $("lib-grid").innerHTML=list.slice(0,S.n).map(cardHTML).join("");
  var more=list.length-S.n;
  $("more").innerHTML=more>0?'<button class="btn b-line" id="more-btn">عرض المزيد ('+AR(more)+')</button>':"";
}
function goLib(){var el=$("library");el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
function setFilter(o){for(var k in o)S[k]=o[k];S.n=12;renderLib();}

/* ---------- صفحة القسم أو الصف ---------- */
var P={on:false,type:"",key:"",f:"all",q:"",n:12};
function pageList(){
  var q=norm(P.q).trim();
  return newest().filter(function(i){
    if(P.type=="c"){if(i.cat!=P.key)return false;if(P.f!="all"&&i.grade&&i.grade!=+P.f)return false;}
    else{if(i.grade&&i.grade!=+P.key)return false;if(P.f!="all"&&i.cat!=P.f)return false;}
    if(q&&norm(i.title+" "+(i.desc||"")).indexOf(q)<0)return false;
    return true;
  });
}
function renderPage(){
  var chips;
  if(P.type=="c")chips=['<button class="chip" data-pf="all" aria-pressed="'+(P.f=="all")+'">كل الصفوف</button>'].concat(GRADES.map(function(g){return '<button class="chip" data-pf="'+g.n+'" aria-pressed="'+(P.f==String(g.n))+'"><span style="width:10px;height:10px;border-radius:50%;background:'+g.c+'"></span>'+g.t+'</button>';}));
  else chips=['<button class="chip" data-pf="all" aria-pressed="'+(P.f=="all")+'">كل الأقسام</button>'].concat(CATS.filter(function(c){return DATA.items.some(function(i){return i.cat==c.k&&(!i.grade||i.grade==+P.key);});}).map(function(c){return '<button class="chip" data-pf="'+c.k+'" aria-pressed="'+(P.f==c.k)+'">'+c.t+'</button>';}));
  $("pg-chips").innerHTML=chips.join("");
  var L=pageList();
  $("pg-count").textContent=AR(L.length)+" عمل";
  $("pg-grid").innerHTML=L.length?L.slice(0,P.n).map(cardHTML).join(""):'<div class="empty"><b>لا توجد أعمال هنا بعد</b>جرّب اختياراً آخر.</div>';
  var more=L.length-P.n;$("pg-more").innerHTML=more>0?'<button class="btn b-line" id="pg-more-btn">عرض المزيد ('+AR(more)+')</button>':"";
}
function openPage(type,key){
  var head=$("pg-head"),c,title,sub,icon;
  if(type=="c"){c=CAT[key];if(!c)return false;title=c.t;sub=c.s;icon=ico(c.k,40);head.style.setProperty("--c",c.c);head.className="pg-head";}
  else{c=GRADES[+key-1];if(!c)return false;title=c.t;sub="كل أعمال "+c.t+"، ومعها الأعمال المناسبة لكل الصفوف.";icon=AR(c.n);head.style.setProperty("--c",c.c);head.className="pg-head"+(c.n==2?" yel":"");}
  P.on=true;P.type=type;P.key=key;P.f="all";P.q="";P.n=12;$("pg-in").value="";
  $("pg-h").textContent=title;$("pg-sub").textContent=sub;$("pg-ico").innerHTML=icon;
  renderPage();
  var pg=$("page");pg.classList.add("on");pg.scrollTop=0;document.body.style.overflow="hidden";
  setTimeout(function(){$("pg-back").focus();},50);
  return true;
}
function closePage(){P.on=false;$("page").classList.remove("on");if(!$("dlg").classList.contains("on"))document.body.style.overflow="";}
/* ---------- النوافذ ---------- */
var lastFocus=null;
function openDlg(html){lastFocus=document.activeElement;$("sheet").innerHTML='<button class="x" data-close aria-label="إغلاق">'+ico("x",20)+'</button>'+html;$("dlg").classList.add("on");document.body.style.overflow="hidden";setTimeout(function(){var f=$("sheet").querySelector(".sb .btn,.sb a,.x");if(f)f.focus();},30);}
function closeDlg(){$("dlg").classList.remove("on");$("sheet").innerHTML="";$("sheet").style.width="";document.body.style.overflow=P.on?"hidden":"";if(/^#w-/.test(location.hash)&&!P.on)history.replaceState(null,"",location.pathname+location.search);if(lastFocus&&lastFocus.focus)lastFocus.focus();}
function openItem(id,push){
  var i=BY[id];if(!i)return;
  var c=CAT[i.cat]||CATS[0],g=gradeOf(i),k=kind(i),acts="";
  if(k=="video")acts+='<button class="btn b-ink" data-play="'+esc(i.id)+'">'+ico("play",20)+'شاهد الفيديو</button>';
  if(k=="book")acts+='<button class="btn b-ink" data-book="'+esc(i.id)+'">'+ico("book",20)+actLabel(i)+'</button>';
  if(k=="link")acts+='<a class="btn b-ink" href="'+esc(i.url)+'" target="_blank" rel="noopener">'+ico("ext",20)+actLabel(i)+'</a>';
  if(i.file)acts+='<a class="btn b-line" href="'+esc(i.file)+'" download="'+esc(fileDl(i))+'">'+ico("dl",20)+fileLabel(i.file)+'</a>';
  var msg="«"+i.title+"» من منصة خطوة ذكية التعليمية\n"+link(i);
  openDlg('<div class="cv" style="--c:'+c.c+'">'+coverHTML(i)+'</div><div class="sb">'+
    '<div class="meta" style="--c:'+c.c+';--gc:'+(g?g.c:"#16224F")+'"><span>'+c.t+'</span><span class="gr">'+(g?g.t:"لكل الصفوف")+'</span>'+(i.subj&&i.subj!="gen"?'<span class="gr">'+SUBJ[i.subj]+'</span>':"")+(i.deaf?'<span class="gr" style="--gc:#FF5A4E">الدمج السمعي</span>':"")+'</div>'+
    '<h2 id="dlg-t">'+esc(i.title)+'</h2><p style="color:var(--ink-2)">'+esc(i.desc||"")+'</p>'+
    (i.pages&&i.pages.n?'<p style="font-weight:700">'+AR(i.pages.n)+' '+unitOf(i)+'</p>':"")+
    '<div class="acts">'+(acts||'<span style="color:var(--ink-2)">سيتوفر قريباً.</span>')+'</div>'+
    '<div class="share-row"><span>شارك:</span><a class="btn b-wa" style="min-height:44px;padding:8px 16px" href="https://wa.me/?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">'+WA_SVG+'واتساب</a><button class="btn b-line" style="min-height:44px;padding:8px 16px" data-copy="'+esc(i.id)+'">'+ico("copy",18)+'نسخ الرابط</button>'+
    (navigator.share?'<button class="btn b-line" style="min-height:44px;padding:8px 16px" data-nshare="'+esc(i.id)+'">'+ico("share",18)+'مشاركة</button>':"")+'</div></div>');
  if(push!==false&&!P.on&&location.hash!=="#w-"+i.id)history.replaceState(null,"","#w-"+i.id);
}
function copyText(t){
  if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(function(){toast("نُسخ الرابط");},function(){prompt("انسخ الرابط:",t);});
  prompt("انسخ الرابط:",t);
}

/* ---------- عارض الكتب ---------- */
var V={i:null,p:1,two:false};
function vPages(){return V.i.pages.list;}
function vStep(){return V.two?2:1;}
function vRender(){
  var L=vPages(),n=L.length,p=V.p,u=unitOf(V.i);
  var html='<img class="pg" src="'+esc(L[p-1])+'" alt="'+u+' '+AR(p)+'">';
  if(V.two&&p+1<=n)html='<img class="pg" src="'+esc(L[p-1])+'" alt="'+u+' '+AR(p)+'"><img class="pg" src="'+esc(L[p])+'" alt="'+u+' '+AR(p+1)+'">';
  var st=$("v-stage");st.className="vstage"+(V.two?" two":"");st.innerHTML=html;
  $("v-num").textContent=AR(p)+(V.two&&p+1<=n?"–"+AR(p+1):"")+" / "+AR(n);
  $("v-range").max=n;$("v-range").value=p;
  $("v-prev").disabled=p<=1;$("v-next").disabled=p+vStep()>n;
  [p+vStep(),p+vStep()+1].forEach(function(k){if(k<=n){var im=new Image();im.src=L[k-1];}});
}
function openBook(id){
  var i=BY[id];if(!i)return;closeDlg();
  /* صفحتان معًا للكتب الطولية فقط؛ شرائح العرض العرضية تُعرض واحدة واحدة */
  var portrait=!(i.pages&&i.pages.ar)||i.pages.ar<1;
  V.i=i;V.p=1;V.two=portrait&&innerWidth>900&&innerWidth>innerHeight;
  $("v-title").textContent=i.title;
  var dl=$("v-dl");if(i.file){dl.hidden=false;dl.href=i.file;dl.setAttribute("download",fileDl(i));dl.setAttribute("aria-label",fileLabel(i.file));}else dl.hidden=true;
  $("viewer").classList.add("on");document.body.style.overflow="hidden";vRender();$("v-close").focus();
}
function vGo(d){var n=vPages().length;V.p=Math.max(1,Math.min(n,V.p+d*vStep()));if(V.two&&V.p%2==0&&d<0)V.p=Math.max(1,V.p-1);vRender();}
function closeBook(){$("viewer").classList.remove("on");document.body.style.overflow=P.on?"hidden":"";$("v-stage").innerHTML="";}

/* ---------- مشغّل الفيديو ---------- */
function playVideo(id){
  var i=BY[id];if(!i||!i.video)return;
  var track="";
  if(i.video.vttText){try{var u=URL.createObjectURL(new Blob([i.video.vttText],{type:"text/vtt"}));track='<track kind="captions" srclang="ar" label="العربية" src="'+u+'" default>';}catch(e){}}
  openDlg('<div class="player"><video controls playsinline preload="metadata" poster="'+esc(i.cover)+'" src="'+esc(i.video.src)+'">'+track+'</video></div><div class="sb"><h2 id="dlg-t" style="font-size:1.5rem">'+esc(i.title)+'</h2><p style="color:var(--ink-2)">'+esc(i.desc||"")+'</p></div>');
  $("sheet").style.width="min(960px,100%)";
  var v=$("sheet").querySelector("video");if(v){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}
}

/* ---------- التثبيت ---------- */
var deferred=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;});
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);}
function standalone(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone;}
function install(){
  if(standalone()){toast("التطبيق مثبّت ويعمل الآن");return;}
  if(deferred){deferred.prompt();deferred.userChoice.then(function(r){if(r&&r.outcome=="accepted")toast("تم تثبيت التطبيق");deferred=null;});return;}
  var ios=isIOS();
  openDlg('<div class="sb" style="padding-top:28px;align-items:center;text-align:center"><img src="icon-192.png" alt="" width="96" height="96" style="border-radius:26px;box-shadow:0 8px 24px rgba(0,0,0,.2)"><h2 id="dlg-t">ثبّت «خطوة ذكية»</h2>'+
   (ios?'<ol class="steps" style="text-align:start"><li>اضغط زر المشاركة في أسفل Safari.</li><li>اختر «إضافة إلى الشاشة الرئيسية».</li><li>اضغط «إضافة».</li></ol>'
       :'<ol class="steps" style="text-align:start"><li>افتح قائمة المتصفح (⋮).</li><li>اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</li></ol>')+
   '<button class="btn b-ink" data-close>حسناً</button></div>');
}

/* ---------- الخصوصية ---------- */
function privacy(){
  openDlg('<div class="sb" style="padding-top:28px"><h2 id="dlg-t">الخصوصية والاستخدام</h2>'+
   '<p><b>لا تسجيل ولا بيانات للطلبة.</b> يتصفح الطالب المنصة ويلعب ويتعلّم دون حساب، ولا تطلب المنصة اسمه أو صورته أو رقمه.</p>'+
   '<p><b>المفضّلة على جهازك فقط.</b> الأعمال التي تحفظها بالقلب تبقى في متصفحك، ولا تُرسل إلى أي مكان.</p>'+
   '<p><b>روابط خارجية.</b> بعض الأعمال تفتح على Claude، وزر الاشتراك يفتح قناة واتساب، ولكل منهما سياسة خصوصية خاصة به.</p>'+
   '<p><b>حقوق المحتوى.</b> الدروس والألعاب والوسائل من تصميم '+esc(DATA.site.teacher||"المعلمة")+'، ومتاحة للاستخدام التعليمي في الصف والبيت. يُرجى ذكر المصدر عند المشاركة.</p>'+
   '<button class="btn b-ink" data-close style="align-self:flex-start">حسناً</button></div>');
}

/* ---------- الأحداث ---------- */
document.addEventListener("click",function(e){
  var t=e.target.closest("button,a,[data-grade]");if(!t)return;
  var d=t.dataset;
  if(d.fav){e.preventDefault();var id=d.fav;if(FAV[id])delete FAV[id];else FAV[id]=1;saveFav();
    document.querySelectorAll('[data-fav="'+id+'"]').forEach(function(b){b.setAttribute("aria-pressed",FAV[id]?"true":"false");});
    toast(FAV[id]?"أُضيف إلى مفضّلتك":"أُزيل من مفضّلتك");if(S.fav)renderLib();return;}
  if(d.open){openItem(d.open);return;}
  if(d.grade){location.hash="#g"+d.grade;return;}
  if(d.cat){location.hash="#c-"+d.cat;return;}
  if(d.pf!=null){P.f=d.pf;P.n=12;renderPage();return;}
  if(t.id=="pg-more-btn"){P.n+=12;renderPage();return;}
  if(d.fg!=null){setFilter({grade:+d.fg,fav:false});return;}
  if(d.fc){setFilter({cat:d.fc});return;}
  if(t.hasAttribute("data-fav-filter")){setFilter({fav:!S.fav,grade:0});return;}
  if(d.q){setFilter({q:d.q,grade:0,cat:"all",fav:false});goLib();return;}
  if(d.book){openBook(d.book);return;}
  if(d.play){playVideo(d.play);return;}
  if(d.copy){copyText(link(BY[d.copy]));return;}
  if(d.nshare){var it=BY[d.nshare];navigator.share({title:it.title,text:"«"+it.title+"» من منصة خطوة ذكية",url:link(it)}).catch(function(){});return;}
  if(t.hasAttribute("data-close")){closeDlg();return;}
  if(d.rail){var r=$(d.rail);r.scrollBy({left:(+d.dir)*r.clientWidth*.9,behavior:"smooth"});return;}
  if(t.id=="more-btn"){S.n+=12;renderLib();return;}
});
document.addEventListener("keydown",function(e){
  if($("viewer").classList.contains("on")){
    if(e.key=="Escape")closeBook();
    else if(e.key=="ArrowLeft")vGo(1);
    else if(e.key=="ArrowRight")vGo(-1);
    return;
  }
  if(e.key=="Escape"&&$("dlg").classList.contains("on")){closeDlg();return;}
  if(e.key=="Escape"&&P.on)$("pg-back").click();
  if((e.key=="Enter"||e.key==" ")&&e.target.classList&&e.target.classList.contains("stone")){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}));}
});
$("dlg").addEventListener("click",function(e){if(e.target===$("dlg"))closeDlg();});
$("hero-search").addEventListener("submit",function(e){e.preventDefault();setFilter({q:$("hq").value,grade:0,cat:"all",fav:false});goLib();});
$("search-btn").addEventListener("click",function(){goLib();setTimeout(function(){$("lq").focus();},400);});
var qT;$("lq").addEventListener("input",function(){clearTimeout(qT);var v=this.value;qT=setTimeout(function(){S.q=v;S.n=12;renderLib();},180);});
$("f-subj").addEventListener("change",function(){setFilter({subj:this.value});});
$("f-sort").addEventListener("change",function(){setFilter({sort:this.value});});
$("theme-btn").addEventListener("click",function(){
  var cur=document.documentElement.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  var nx=cur=="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",nx);try{localStorage.setItem("khatwa-theme",nx);}catch(e){}
});
["install-top","install-cta","install-foot"].forEach(function(id){$(id).addEventListener("click",install);});
$("privacy-btn").addEventListener("click",privacy);
$("fav-foot").addEventListener("click",function(){setFilter({fav:true,grade:0});goLib();});
$("v-close").addEventListener("click",closeBook);
$("pg-back").addEventListener("click",function(){if(/^#[cg]/.test(location.hash)){history.pushState(null,"",location.pathname+location.search);}closePage();});
var pT;$("pg-in").addEventListener("input",function(){clearTimeout(pT);var v=this.value;pT=setTimeout(function(){P.q=v;P.n=12;renderPage();},180);});
$("v-next").addEventListener("click",function(){vGo(1);});
$("v-prev").addEventListener("click",function(){vGo(-1);});
$("v-range").addEventListener("input",function(){V.p=+this.value;vRender();});
(function(){var x0=null;var st=$("v-stage");
  st.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;},{passive:true});
  st.addEventListener("touchend",function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)vGo(dx>0?1:-1);x0=null;});
})();
window.addEventListener("hashchange",route);
function route(){
  var pc=/^#c-([a-z]+)$/.exec(location.hash),pgm=/^#g([1-4])$/.exec(location.hash);
  if(pc&&openPage("c",pc[1]))return;
  if(pgm&&openPage("g",pgm[1]))return;
  if(P.on&&!/^#w-/.test(location.hash))closePage();
  var m=/^#w-([A-Za-z0-9_-]+)$/.exec(location.hash);
  if(m&&BY[m[1]]){
    var i=BY[m[1]];
    setTimeout(function(){openItem(i.id,false);},60);
    return;
  }
}

/* ---------- البدء ---------- */
try{var th=localStorage.getItem("khatwa-theme");if(th)document.documentElement.setAttribute("data-theme",th);}catch(e){}
$("yr").textContent=AR(new Date().getFullYear());
fetch("data.json",{cache:"no-cache"}).then(function(r){return r.json();}).then(function(d){
  DATA=d;DATA.items.forEach(function(i){BY[i.id]=i;});
  ["sub-top","sub-cta","sub-foot"].forEach(function(id){$(id).href=waLink();});
  if(+DATA.site.waFollowers){$("wa-big").textContent=fmtK(DATA.site.waFollowers);}else{$("wa-big").hidden=true;$("wa-lbl").hidden=true;}
  if(DATA.site.teacher)$("teacher").textContent=DATA.site.teacher;
  renderPath();renderHero();renderGrades();renderCats();renderSections();renderLib();route();
}).catch(function(err){console.error(err);$("lib-grid").innerHTML='<div class="empty"><b>تعذّر تحميل الأعمال</b>تحقق من الاتصال ثم حدّث الصفحة.</div>';});
if("serviceWorker" in navigator&&location.protocol=="https:"){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
})();
