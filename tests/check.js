const assert=require('node:assert/strict');
const data=require('../data.js');
const core=require('../core.js');
assert.equal(core.filtered(data.units,'linux','').every(x=>x.module==='linux'),true);
assert.equal(core.filtered(data.units,'all','no such lesson').length,0);
assert(core.filtered(data.units,'all','HTTP').length>0);
assert.deepEqual(core.parseProgress('["l1","l1",1,"unknown"]',data.units),['l1']);
assert.deepEqual(core.parseProgress('{broken',data.units),[]);
assert.equal(core.progress(['l1'],data.units).done,1);
assert.equal(core.safeSource('javascript:alert(1)'),null);
assert.equal(core.safeSource('https://www.postgresql.org/docs/'),'https://www.postgresql.org/docs/');
const modules=new Set(data.modules.map(x=>x.id));
assert.equal(new Set(data.units.map(x=>x.id)).size,data.units.length);
for (const x of data.units){assert(modules.has(x.module));assert(x.title && x.task && x.theory);assert(Array.isArray(x.criteria));for(const s of x.sources)assert(core.safeSource(s.url));}
console.log('PASS: offline curriculum, filters, progress, source URL validation, unique IDs; '+data.modules.length+' modules and '+data.units.length+' units.');
