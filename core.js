(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;else root.StudioCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 function filtered(units,moduleId,query){
  const q=String(query||'').trim().toLocaleLowerCase('ru');
  return units.filter(x=>(moduleId==='all'||x.module===moduleId)&&(!q||[x.title,x.theory,x.task].join(' ').toLocaleLowerCase('ru').includes(q)));
 }
 function parseProgress(raw,units){
  try{const parsed=JSON.parse(raw||'[]');if(!Array.isArray(parsed))return [];
   const valid=new Set(units.map(x=>x.id));return [...new Set(parsed.filter(id=>typeof id==='string'&&valid.has(id)))];}catch{return [];}
 }
 function progress(ids,units){const done=parseProgress(JSON.stringify(ids),units).length;return {done,total:units.length,pct:units.length?Math.round(done/units.length*100):0};}
 function safeSource(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
 return {filtered,parseProgress,progress,safeSource};
});
