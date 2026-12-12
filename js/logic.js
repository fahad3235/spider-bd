// Pure logic for Spider BD — shared by browser app and Node tests.
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function filterSpiders(list,opts){
  opts=opts||{}; const q=(opts.q||"").trim().toLowerCase();
  return list.filter(s=>{
    if(opts.habitat&&opts.habitat!=="all"&&s.habitat!==opts.habitat)return false;
    if(opts.web&&opts.web!=="all"&&s.web!==opts.web)return false;
    if(opts.favOnly&&!(opts.favs||[]).includes(s.id))return false;
    if(q){const hay=(s.en+" "+s.bn+" "+s.sci+" "+s.family).toLowerCase();if(!hay.includes(q))return false;}
    return true;
  });
}
function sortSpiders(list,mode){
  const a=list.slice();
  if(mode==="size-desc")a.sort((x,y)=>y.sizeMm-x.sizeMm);
  else if(mode==="size-asc")a.sort((x,y)=>x.sizeMm-y.sizeMm);
  else a.sort((x,y)=>x.en.localeCompare(y.en));
  return a;
}
function compareSize(a,b){
  if(!a||!b)return null;
  const diff=Math.abs(a.sizeMm-b.sizeMm);
  return {diffMm:diff,bigger:diff===0?null:(a.sizeMm>b.sizeMm?a.id:b.id),ratio:+(Math.max(a.sizeMm,b.sizeMm)/Math.min(a.sizeMm,b.sizeMm)).toFixed(1)};
}
function validateSighting(input,ids,today){
  if(!input||!ids.includes(input.speciesId))return {ok:false,error:"species"};
  if(!input.place||!String(input.place).trim())return {ok:false,error:"place"};
  if(String(input.place).length>80)return {ok:false,error:"place-long"};
  if(!/^\d{4}-\d{2}-\d{2}$/.test(input.date||""))return {ok:false,error:"date"};
  const d=new Date(input.date+"T00:00:00Z");
  if(isNaN(d)||d.toISOString().slice(0,10)!==input.date)return {ok:false,error:"date"};
  if(input.date>today)return {ok:false,error:"future"};
  const count=Number(input.count);
  if(!Number.isInteger(count)||count<1||count>999)return {ok:false,error:"count"};
  return {ok:true,value:{speciesId:input.speciesId,place:String(input.place).trim(),date:input.date,count:count,note:String(input.note||"").slice(0,200)}};
}
function quizScore(answers,quiz){
  let score=0; const detail=quiz.map((q,i)=>{const ok=answers[i]===q.a;if(ok)score++;return ok;});
  return {score:score,total:quiz.length,detail:detail};
}
function searchGlossary(list,q){
  const s=(q||"").trim().toLowerCase(); if(!s)return list.slice();
  return list.filter(g=>(g.tEn+" "+g.tBn+" "+g.dEn+" "+g.dBn).toLowerCase().includes(s));
}
function validateImport(obj,ids){
  if(!obj||typeof obj!=="object"||obj.app!=="spider-bd")return {ok:false,error:"app"};
  if(!Array.isArray(obj.favs)||!obj.favs.every(id=>ids.includes(id)))return {ok:false,error:"favs"};
  if(!Array.isArray(obj.sightings))return {ok:false,error:"sightings"};
  for(const s of obj.sightings){const v=validateSighting(s,ids,"9999-12-31");if(!v.ok)return {ok:false,error:"sighting"};}
  if(obj.notes!==undefined&&(typeof obj.notes!=="object"||obj.notes===null||Array.isArray(obj.notes)))return {ok:false,error:"notes"};
  return {ok:true};
}
const Logic={bnDigits,filterSpiders,sortSpiders,compareSize,validateSighting,quizScore,searchGlossary,validateImport};
if(typeof module!=="undefined")module.exports=Logic;
