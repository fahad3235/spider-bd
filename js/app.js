(function(){
"use strict";
const $=id=>document.getElementById(id);
const KEY="spider-bd-v1";
let state={lang:"en",favs:[],notes:{},sightings:[],best:null};
try{const raw=localStorage.getItem(KEY);if(raw){const p=JSON.parse(raw);if(p&&typeof p==="object")state=Object.assign(state,p);}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
const T={
 en:{kicker:"MUSE PROJECT FACTORY · FIELD GUIDE",title:"Spider BD",sub:"Twelve spiders you can actually meet in Bangladesh — in gardens, rice fields and ceiling corners. Identify them, log sightings, and leave them in peace: they eat the insects you don't want.",
 safety:"Safety: never handle an unknown spider. Use a glass and card to move one outside. This guide is not medical advice — seek care for any worrying bite.",
 directory:"Directory",searchPh:"Search English / বাংলা / scientific name…",allHabitats:"All habitats",habHome:"Home",habGarden:"Garden",habField:"Field / crops",habForest:"Forest edge",habWetland:"Wetland",
 allWebs:"All web types",webOrb:"Orb web",webSheet:"Sheet / tangle",webFunnel:"Funnel",webNone:"No catching web",sortName:"Sort: name",sortBig:"Sort: largest first",sortSmall:"Sort: smallest first",favOnly:"Favourites only",
 empty:"No spider matches. Clear the search or filters.",compare:"Compare two spiders",log:"Sighting log",placePh:"Place (e.g. Mirpur balcony)",add:"Add sighting",quiz:"Quiz",glossary:"Glossary",glossPh:"Search terms…",
 yourData:"Your data",dataNote:"Everything stays in this browser (localStorage). No network requests, no accounts.",export:"Export JSON",import:"Import JSON",erase:"Erase all",
 sources:"Sources: Biswas (2019) Checklist of the spider fauna of Bangladesh, Bangladesh J. Zool. 47(2):185–227; Banglapedia “Spider”; Rain et al. (2016) Jahangirnagar University campus study. Body lengths are typical adult female approximations for identification help.",
 showing:(a,b)=>`Showing ${a} of ${b} spiders`,mm:"mm body (approx.)",where:"Where to look",identify:"How to identify",diet:"What it eats",fact:"Good to know",
 fav:"☆ Favourite",faved:"★ Favourited",notePh:"Your note about this spider…",day:"Day-active",night:"Night-active",
 sameSize:"About the same body length.",bigger:(n,d,r)=>`${n} is larger by about ${d} mm (roughly ${r}× the body length).`,
 added:"Sighting added.",del:"Delete",totals:(n,s)=>`${n} sighting(s) · ${s} individual(s) logged`,noLog:"No sightings yet — add your first above.",
 qOf:(i,n)=>`Question ${i} of ${n}`,next:"Next",finish:"See result",again:"Play again",score:(s,n)=>`You scored ${s} / ${n}.`,best:s=>`Best score: ${s}`,
 correct:"Correct.",wrong:"Not quite.",exported:"Exported your data as JSON.",imported:"Import complete.",importBad:"That file is not a valid Spider BD export.",
 erased:"All local data erased.",eraseAsk:"Type DELETE to erase favourites, notes, sightings and quiz best:",
 err:{species:"Pick a species.",place:"Write a place.", "place-long":"Place is too long (80 characters max).",date:"Pick a valid date.",future:"Date cannot be in the future.",count:"Count must be 1–999."}},
 bn:{kicker:"MUSE প্রজেক্ট ফ্যাক্টরি · মাঠ-গাইড",title:"Spider BD",sub:"বাংলাদেশে সত্যিই দেখা মেলে এমন বারোটি মাকড়সা — বাগানে, ধানক্ষেতে ও ছাদের কোণে। চিনুন, দেখার হিসাব রাখুন, আর শান্তিতে থাকতে দিন: তারা আপনার অনাকাঙ্ক্ষিত পোকাই খায়।",
 safety:"নিরাপত্তা: অজানা মাকড়সা কখনো হাতে ধরবেন না। গ্লাস ও কার্ড দিয়ে বাইরে সরান। এই গাইড চিকিৎসা-পরামর্শ নয় — উদ্বেগজনক কামড়ে চিকিৎসা নিন।",
 directory:"তালিকা",searchPh:"ইংরেজি / বাংলা / বৈজ্ঞানিক নাম খুঁজুন…",allHabitats:"সব আবাস",habHome:"ঘর",habGarden:"বাগান",habField:"ক্ষেত / ফসল",habForest:"বনের ধার",habWetland:"জলাভূমি",
 allWebs:"সব জালের ধরন",webOrb:"গোল জাল",webSheet:"চাদর / জট",webFunnel:"ফানেল",webNone:"ধরার জাল নেই",sortName:"সাজানো: নাম",sortBig:"সাজানো: বড় আগে",sortSmall:"সাজানো: ছোট আগে",favOnly:"শুধু প্রিয়",
 empty:"কোনো মাকড়সা মিলছে না। খোঁজ বা ফিল্টার মুছুন।",compare:"দুটি মাকড়সার তুলনা",log:"দেখার হিসাব",placePh:"জায়গা (যেমন মিরপুরের বারান্দা)",add:"দেখা যোগ করুন",quiz:"কুইজ",glossary:"শব্দকোষ",glossPh:"শব্দ খুঁজুন…",
 yourData:"আপনার তথ্য",dataNote:"সবকিছু এই ব্রাউজারেই থাকে (localStorage)। নেটওয়ার্ক অনুরোধ নেই, অ্যাকাউন্ট নেই।",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",
 sources:"উৎস: বিশ্বাস (২০১৯) Checklist of the spider fauna of Bangladesh, Bangladesh J. Zool. 47(2):185–227; বাংলাপিডিয়া “Spider”; রেইন ও অন্যান্য (২০১৬) জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস সমীক্ষা। শরীরের দৈর্ঘ্য প্রাপ্তবয়স্ক স্ত্রীর আনুমানিক মান, শনাক্তকরণে সাহায্যের জন্য।",
 showing:(a,b)=>`${b}টির মধ্যে ${a}টি মাকড়সা দেখানো হচ্ছে`,mm:"মিমি শরীর (আনুমানিক)",where:"কোথায় খুঁজবেন",identify:"কীভাবে চিনবেন",diet:"কী খায়",fact:"জানা ভালো",
 fav:"☆ প্রিয় করুন",faved:"★ প্রিয় করা হয়েছে",notePh:"এই মাকড়সা সম্পর্কে আপনার নোট…",day:"দিনে সক্রিয়",night:"রাতে সক্রিয়",
 sameSize:"শরীরের দৈর্ঘ্য প্রায় সমান।",bigger:(n,d,r)=>`${n} প্রায় ${d} মিমি বড় (শরীরের দৈর্ঘ্যে প্রায় ${r} গুণ)।`,
 added:"দেখা যোগ হয়েছে।",del:"মুছুন",totals:(n,s)=>`${n}টি দেখা · মোট ${s}টি হিসাবভুক্ত`,noLog:"এখনো কোনো দেখা নেই — ওপরে প্রথমটি যোগ করুন।",
 qOf:(i,n)=>`প্রশ্ন ${i} / ${n}`,next:"পরের",finish:"ফলাফল দেখুন",again:"আবার খেলুন",score:(s,n)=>`আপনার স্কোর ${s} / ${n}।`,best:s=>`সেরা স্কোর: ${s}`,
 correct:"সঠিক।",wrong:"ঠিক হলো না।",exported:"আপনার তথ্য JSON হিসেবে রপ্তানি হয়েছে।",imported:"আমদানি সম্পন্ন।",importBad:"এই ফাইলটি বৈধ Spider BD রপ্তানি নয়।",
 erased:"সব স্থানীয় তথ্য মোছা হয়েছে।",eraseAsk:"প্রিয়, নোট, দেখা ও কুইজের সেরা মুছতে DELETE লিখুন:",
 err:{species:"একটি প্রজাতি বাছুন।",place:"জায়গা লিখুন।","place-long":"জায়গার নাম বেশি লম্বা (সর্বোচ্চ ৮০ অক্ষর)।",date:"বৈধ তারিখ বাছুন।",future:"তারিখ ভবিষ্যতের হতে পারে না।",count:"সংখ্যা ১–৯৯৯ হতে হবে।"}}
};
const L=()=>T[state.lang]||T.en;
const num=n=>state.lang==="bn"?Logic.bnDigits(n):String(n);
const name=s=>state.lang==="bn"?s.bn:s.en;
const other=s=>state.lang==="bn"?s.en:s.bn;
const field=(s,k)=>state.lang==="bn"?s[k+"Bn"]:s[k+"En"];
const byId=id=>SPIDERS.find(s=>s.id===id);
let selected=null;

function applyLang(){
  document.documentElement.lang=state.lang==="bn"?"bn":"en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const v=L()[el.dataset.i18n];if(typeof v==="string")el.textContent=v;});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=L()[el.dataset.i18nPh]||"";});
  $("langBtn").textContent=state.lang==="bn"?"English":"বাংলা";
  $("facts").innerHTML=FACTS.map(f=>`<div class="fact"><b>${num(f.n)}</b><span>${state.lang==="bn"?f.bn:f.en}</span></div>`).join("");
  fillSpeciesSelects();renderGrid();renderCompare();renderLog();renderQuiz();renderGloss();
  if(selected)showDetail(selected);
}
function fillSpeciesSelects(){
  const opts=SPIDERS.map(s=>`<option value="${s.id}">${name(s)} (${s.sci})</option>`).join("");
  const keep={a:$("cmpA").value,b:$("cmpB").value,l:$("logSpecies").value};
  $("cmpA").innerHTML=opts;$("cmpB").innerHTML=opts;$("logSpecies").innerHTML=opts;
  $("cmpA").value=keep.a||"golden-orb";$("cmpB").value=keep.b||"banded-phintella";$("logSpecies").value=keep.l||SPIDERS[0].id;
}
function renderGrid(){
  const list=Logic.sortSpiders(Logic.filterSpiders(SPIDERS,{q:$("q").value,habitat:$("habitat").value,web:$("web").value,favOnly:$("favOnly").checked,favs:state.favs}),$("sort").value);
  $("count").textContent=num(L().showing(list.length,SPIDERS.length));
  $("empty").hidden=list.length>0;
  $("grid").innerHTML=list.map(s=>`<button type="button" class="card" data-id="${s.id}">
    <h3>${name(s)} ${state.favs.includes(s.id)?"★":""}</h3>
    <div class="bn">${other(s)}</div><div class="sci">${s.sci} · ${s.family}</div>
    <div class="tags"><span class="tag web">${L()[{orb:"webOrb",sheet:"webSheet",funnel:"webFunnel",none:"webNone"}[s.web]]}</span>
    <span class="tag">${L()[{home:"habHome",garden:"habGarden",field:"habField",forest:"habForest",wetland:"habWetland"}[s.habitat]]}</span>
    <span class="tag">${num(s.sizeMm)} ${L().mm}</span><span class="tag">${s.activity==="day"?L().day:L().night}</span></div></button>`).join("");
  document.querySelectorAll(".card").forEach(c=>c.addEventListener("click",()=>showDetail(c.dataset.id)));
}
function showDetail(id){
  selected=id;const s=byId(id);if(!s)return;const d=$("detail");d.hidden=false;
  const fav=state.favs.includes(id);
  d.innerHTML=`<h3>${name(s)} <span class="bn" style="color:var(--accent2)">${other(s)}</span></h3>
   <div class="sci" style="font-style:italic;color:var(--muted)">${s.sci} · ${s.family} · ${num(s.sizeMm)} ${L().mm}</div>
   <dl><dt>${L().where}</dt><dd>${field(s,"where")}</dd>
   <dt>${L().identify}</dt><dd>${field(s,"id")}</dd>
   <dt>${L().diet}</dt><dd>${field(s,"diet")}</dd>
   <dt>${L().fact}</dt><dd>${field(s,"fact")}</dd></dl>
   <button type="button" class="fav-btn" id="favBtn" aria-pressed="${fav}">${fav?L().faved:L().fav}</button>
   <textarea id="noteBox" placeholder="${L().notePh}" aria-label="Note">${(state.notes[id]||"").replace(/</g,"&lt;")}</textarea>`;
  $("favBtn").addEventListener("click",()=>{
    state.favs=fav?state.favs.filter(x=>x!==id):state.favs.concat(id);save();renderGrid();showDetail(id);});
  $("noteBox").addEventListener("input",e=>{state.notes[id]=e.target.value.slice(0,500);save();});
  d.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function renderCompare(){
  const a=byId($("cmpA").value),b=byId($("cmpB").value);if(!a||!b)return;
  const c=Logic.compareSize(a,b);
  $("cmpOut").textContent=c.bigger?num(L().bigger(name(byId(c.bigger)),c.diffMm,c.ratio)):L().sameSize;
}
function renderLog(){
  const list=state.sightings;
  $("logTotals").textContent=list.length?num(L().totals(list.length,list.reduce((t,s)=>t+s.count,0))):L().noLog;
  $("logList").innerHTML=list.map((s,i)=>{const sp=byId(s.speciesId);return `<li><span><b>${sp?name(sp):s.speciesId}</b> · ${s.place.replace(/</g,"&lt;")} · ${num(s.date)} · ×${num(s.count)}</span><button type="button" class="del" data-i="${i}">${L().del}</button></li>`;}).join("");
  document.querySelectorAll(".del").forEach(btn=>btn.addEventListener("click",()=>{
    state.sightings.splice(+btn.dataset.i,1);save();renderLog();}));
}
let quizI=0,quizAnswers=[],quizLocked=false;
function renderQuiz(){
  const box=$("quizBox");
  if(quizI>=QUIZ.length){
    const r=Logic.quizScore(quizAnswers,QUIZ);
    if(state.best===null||r.score>state.best){state.best=r.score;save();}
    box.innerHTML=`<p><b>${num(L().score(r.score,r.total))}</b> ${state.best!==null?num(L().best(state.best)):""}</p>
     <button type="button" class="btn" id="quizAgain">${L().again}</button>`;
    $("quizAgain").addEventListener("click",()=>{quizI=0;quizAnswers=[];quizLocked=false;renderQuiz();});
    return;
  }
  const q=QUIZ[quizI];quizLocked=false;
  const opts=state.lang==="bn"?q.optsBn:q.optsEn;
  box.innerHTML=`<p class="count">${num(L().qOf(quizI+1,QUIZ.length))}${state.best!==null?" · "+num(L().best(state.best)):""}</p>
   <p><b>${state.lang==="bn"?q.qBn:q.qEn}</b></p>
   <div class="quiz-opts">${opts.map((o,i)=>`<button type="button" data-i="${i}">${o}</button>`).join("")}</div>
   <p id="quizFact" class="msg" role="status"></p>`;
  box.querySelectorAll(".quiz-opts button").forEach(btn=>btn.addEventListener("click",()=>{
    if(quizLocked)return;quizLocked=true;const pick=+btn.dataset.i;quizAnswers[quizI]=pick;
    box.querySelectorAll(".quiz-opts button").forEach((b,i)=>{
      if(i===q.a)b.classList.add("correct");else if(i===pick)b.classList.add("wrong");});
    $("quizFact").innerHTML=`${pick===q.a?L().correct:L().wrong} ${state.lang==="bn"?q.fBn:q.fEn}
      <br><button type="button" class="btn" id="quizNext" style="margin-top:10px">${quizI===QUIZ.length-1?L().finish:L().next}</button>`;
    $("quizNext").addEventListener("click",()=>{quizI++;renderQuiz();});
  }));
}
function renderGloss(){
  const list=Logic.searchGlossary(GLOSSARY,$("glossQ").value);
  $("glossList").innerHTML=list.map(g=>`<div><b>${state.lang==="bn"?g.tBn:g.tEn}</b> <span style="color:var(--muted)">${state.lang==="bn"?g.tEn:g.tBn}</span><p>${state.lang==="bn"?g.dBn:g.dEn}</p></div>`).join("");
}
$("langBtn").addEventListener("click",()=>{state.lang=state.lang==="bn"?"en":"bn";save();applyLang();});
["q","habitat","web","sort","favOnly"].forEach(id=>$(id).addEventListener("input",renderGrid));
["cmpA","cmpB"].forEach(id=>$(id).addEventListener("change",renderCompare));
$("glossQ").addEventListener("input",renderGloss);
$("logDate").value=new Date().toISOString().slice(0,10);
$("logForm").addEventListener("submit",e=>{
  e.preventDefault();
  const today=new Date().toISOString().slice(0,10);
  const v=Logic.validateSighting({speciesId:$("logSpecies").value,place:$("logPlace").value,date:$("logDate").value,count:$("logCount").value},SPIDERS.map(s=>s.id),today);
  if(!v.ok){$("logMsg").textContent=L().err[v.error]||v.error;return;}
  state.sightings.unshift(v.value);save();$("logPlace").value="";$("logMsg").textContent=L().added;renderLog();
});
$("exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({app:"spider-bd",version:1,favs:state.favs,notes:state.notes,sightings:state.sightings,best:state.best},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="spider-bd-export.json";a.click();URL.revokeObjectURL(a.href);
  $("dataMsg").textContent=L().exported;
});
$("importFile").addEventListener("change",e=>{
  const f=e.target.files[0];if(!f)return;
  f.text().then(txt=>{let obj;try{obj=JSON.parse(txt);}catch(err){obj=null;}
    const v=Logic.validateImport(obj,SPIDERS.map(s=>s.id));
    if(!v.ok){$("dataMsg").textContent=L().importBad;return;}
    state.favs=obj.favs;state.sightings=obj.sightings;state.notes=obj.notes||{};
    state.best=(typeof obj.best==="number")?obj.best:null;save();applyLang();$("dataMsg").textContent=L().imported;
  });
});
$("eraseBtn").addEventListener("click",()=>{
  const ans=prompt(L().eraseAsk);
  if(ans!=="DELETE")return;
  state.favs=[];state.notes={};state.sightings=[];state.best=null;selected=null;$("detail").hidden=true;
  save();applyLang();$("dataMsg").textContent=L().erased;
});
applyLang();
})();
