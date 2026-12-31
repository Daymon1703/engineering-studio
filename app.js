'use strict';
const data=STUDIO_COMMUNITY,core=StudioCore;
const $=id=>document.getElementById(id);
let raw='';try{raw=localStorage.getItem('engineering-studio-community-progress-v1')||'';}catch{}
let done=core.parseProgress(raw,data.units),active=null;
const el=(tag,text,klass)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(klass)n.className=klass;return n};
const append=(parent,tag,text,klass)=>{const n=el(tag,text,klass);parent.append(n);return n};
function list(parent,items){if(!items?.length)return;const ul=append(parent,'ul');for(const item of items)append(ul,'li',item);}
function refreshProgress(){const p=core.progress(done,data.units);$('progress').value=p.pct;$('progressSummary').textContent=p.done+' / '+p.total+' завершено · '+p.pct+'%';}
function renderUnit(unit){active=unit.id;const article=$('lesson');article.replaceChildren();append(article,'div',(unit.kind==='lab'?'ПРАКТИКУМ':'УРОК')+' · '+unit.level+' · '+unit.minutes+' мин','muted');append(article,'h2',unit.title);append(article,'h3','Теория');append(article,'p',unit.theory);
 for(const part of unit.study||[]){const section=append(article,'section',null,'study');append(section,'h3',part.title);for(const p of part.paragraphs||[])append(section,'p',p);}
 const goal=append(article,'section',null,'goal');append(goal,'h3','Практическое задание');append(goal,'p',unit.task);append(goal,'h3','Критерии результата');list(goal,unit.criteria);append(goal,'p','Подсказка: '+unit.hint);
 if(unit.selfcheck?.length){append(article,'h3','Самопроверка');list(article,unit.selfcheck);}
 if(unit.sources?.length){append(article,'h3','Источники');const ul=append(article,'ul');for(const source of unit.sources){const url=core.safeSource(source.url);if(!url)continue;const li=append(ul,'li');const a=append(li,'a',source.label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';}}
 const complete=append(article,'button',done.includes(unit.id)?'Снять отметку о завершении':'Отметить выполненным','done');complete.addEventListener('click',()=>{done=done.includes(unit.id)?done.filter(x=>x!==unit.id):[...done,unit.id];try{localStorage.setItem('engineering-studio-community-progress-v1',JSON.stringify(done));}catch{}refreshProgress();renderUnit(unit);renderList();});}
function renderList(){const units=core.filtered(data.units,$('module').value,$('search').value);$('resultCount').textContent=units.length+' материалов';$('list').replaceChildren();for(const u of units){const b=el('button',null,'unit');b.setAttribute('aria-current',String(u.id===active));append(b,'span',(done.includes(u.id)?'✓ ': '')+u.title);append(b,'small',(u.kind==='lab'?'Практикум':'Урок')+' · '+u.minutes+' мин','tag');b.addEventListener('click',()=>{renderUnit(u);renderList();});$('list').append(b);}if(!units.length)append($('list'),'p','Ничего не найдено.','muted');}
for(const m of data.modules){const o=el('option',m.title);o.value=m.id;$('module').append(o);}
$('module').addEventListener('change',renderList);$('search').addEventListener('input',renderList);refreshProgress();renderList();
