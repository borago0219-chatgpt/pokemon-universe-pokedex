const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const base=__dirname+'/../';
const index=JSON.parse(fs.readFileSync(base+'data/display-index.json','utf8'));
const raw=JSON.parse(fs.readFileSync(base+'data/guides.json','utf8'));
const catalog=JSON.parse(fs.readFileSync(base+'data/pokemon.json','utf8'));
const source=fs.readFileSync(base+'app.js','utf8').split("document.addEventListener('pokeverse:open-entry'")[0];
function harness(){
 const nodes=new Map();const node=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',value:'',textContent:'',open:false,scrollTop:0,handlers:{},addEventListener(type,fn){this.handlers[type]=fn},setAttribute(){},showModal(){this.open=true}});return nodes.get(s)};
 const context={document:{querySelector:node,querySelectorAll(){return []}},console,URL,fetch:async()=>({ok:false}),localStorage:{getItem:()=>null,setItem(){}},CustomEvent:function(){}};
 vm.createContext(context);
 vm.runInContext(source+"\nglobalThis.api={mergeReviewedSnapshots,approvedReview,renderProfile,details,render,renderApprovedGuide,setIndex(index,raw,catalog){reviewedGuides=index.reviewed_guides;displayEntries=index.entries;displayFacts=index.facts;guideRecords=mergeReviewedSnapshots(raw.guides,index.guide_snapshots);records=applyCatalogLabels(mergeCatalogCards(catalog.pokemon,index.catalog_cards,index.catalog_card_source),index.catalog_labels)},guides(){return guideRecords},records(){return records}};",context);
 context.api.setIndex(index,raw,catalog);
 return {api:context.api,node};
}
test('all five approved #002 snapshots match exact review fingerprints; prior 18 remain',()=>{
 const s=index.guide_snapshots.filter(g=>g.national_id===2).map(g=>g.key).sort();
 assert.deepEqual(s,['2:main-series:availability','2:main-series:moveset','2:main:profile','2:pokemon-go:capture','2:pokemon-go:moveset']);
 assert.equal(index.guide_snapshots.filter(g=>g.national_id===1).length,18);
 const {api}=harness();for(const g of api.guides().filter(g=>g.national_id===2))assert.equal(Boolean(api.approvedReview(g)),true);
});
test('profile draws #002 fields, stats and evolution instead of #001 values',()=>{
 const {api}=harness();const html=api.renderProfile({id:2});
 for(const value of ['1 m','13 kg','合計 405','フシギソウ','種子寶可夢','Lv.16','Lv.32','特性適用範圍','第 1／2 代'])assert.ok(html.includes(value),value);
 assert.ok(!html.includes('0.7 m'));assert.ok(!html.includes('合計 318'));
 assert.ok(html.includes('data-evo="1"')&&html.includes('data-evo="3"'));
});
test('GO details show both approved articles with localized labels and review/source dates',()=>{
 const {api,node}=harness();api.details(api.records().find(p=>p.id===2));
 const html=node('#guide-content').innerHTML;
 for(const value of ['25 顆','2025','2026-11-28','Vine Whip','Power Whip','超級聯盟','極巨個體限制','一般取得途徑','資料來源','內容審核：過'])assert.ok(html.includes(value),value);
 assert.ok(!html.includes('<dt>normal_channels</dt>'));
 assert.ok(!html.includes('G02'));
 assert.equal(node('#detail').open,true);
});
test('main-series version switch renders all reviewed acquisition groups and movesets',()=>{
 const {api,node}=harness();api.details(api.records().find(p=>p.id===2));
 node('#game-select').handlers.change({target:{value:'main-series'}});
 const html=node('#guide-content').innerHTML;
 for(const value of ['華藍市','147','捕捉至少 30 隻','鎧之孤島','第 1 代','第 9 代','寄生種子','飛葉快刀','資料來源','內容審核：過'])assert.ok(html.includes(value),value);
 assert.equal((html.match(/class="version-entry"/g)||[]).length,19);
 assert.ok(!html.includes('<dt>version_groups</dt>'));
 assert.ok(!html.includes('另有 2 篇尚未審核'));
});
test('fingerprint rejects altered approved content and prevents profile display',()=>{
 const copy=JSON.parse(JSON.stringify(index));copy.guide_snapshots.find(g=>g.key==='2:main:profile').content.height_m=999;
 const {api}=harness();api.setIndex(copy,raw,catalog);
 assert.ok(!api.renderProfile({id:2}).includes('999 m'));
});
test('reviewed guide renderer escapes markup and rejects executable source URLs',()=>{
 const {api}=harness(),g=JSON.parse(JSON.stringify(index.guide_snapshots.find(g=>g.key==='2:pokemon-go:capture')));
 g.content.current_availability='<img src=x onerror=alert(1)>';g.sources=[{url:'javascript:alert(1)',title:'bad'}];
 const html=api.renderApprovedGuide(g);
 assert.ok(!html.includes('<img src=x'));assert.ok(html.includes('&lt;img'));
 assert.ok(!html.includes('href="javascript:'));
});
test('combined catalog still has 1025 IDs and official localization resolves raw Ivysaur',()=>{
 const {api}=harness();const records=api.records();
 assert.equal(records.length,1025);assert.equal(new Set(records.map(x=>x.id)).size,1025);
 assert.equal(records.find(p=>p.id===2).name_zh,'妙蛙草');
 for(const [id,name] of [[27,'穿山鼠'],[28,'穿山王'],[29,'尼多蘭'],[30,'尼多娜'],[31,'尼多后']]){
  const p=records.find(p=>p.id===id);
  assert.equal(p.name_zh,name);assert.ok(p.catalog_name_source.includes('PokeAPI/pokeapi/tree/'));
 }
 const altered=JSON.parse(JSON.stringify(index));altered.catalog_cards.find(p=>p.id===27).types=['fire'];
 const changed=harness();changed.api.setIndex(altered,raw,catalog);
 assert.equal(changed.api.records().find(p=>p.id===27).name_zh,'Sandshrew','mismatched type must not override updater identity');
});
test('legacy #001 profile still draws 318 total and 0.7m',()=>{
 const {api}=harness(),html=api.renderProfile({id:1});assert.ok(html.includes('合計 318'));assert.ok(html.includes('0.7 m'));
});
test('all five exact reviewed #003 snapshots display',()=>{
 const {api,node}=harness();
 const keys=index.guide_snapshots.filter(g=>g.national_id===3).map(g=>g.key).sort();
 assert.deepEqual(keys,['3:main-series:availability','3:main-series:moveset','3:main:profile','3:pokemon-go:capture','3:pokemon-go:moveset']);
 for(const g of api.guides().filter(g=>g.national_id===3))assert.equal(Boolean(api.approvedReview(g)),true);
 const profile=api.renderProfile({id:3});
 for(const value of ['2 m','100 kg','合計 525','フシギバナ','種子寶可夢','Lv.32'])assert.ok(profile.includes(value),value);
 api.details(api.records().find(p=>p.id===3));
 node('#game-select').handlers.change({target:{value:'main-series'}});
 const main=node('#guide-content').innerHTML;
 assert.equal((main.match(/class="guide-card approved-guide"/g)||[]).length,2);
 assert.ok(main.includes('內容審核：過')&&main.includes('資料來源')&&main.includes('2026-11-30'));
 node('#game-select').handlers.change({target:{value:'pokemon-go'}});
 const go=node('#guide-content').innerHTML;
 assert.equal((go.match(/class="guide-card approved-guide"/g)||[]).length,2);
 assert.ok(go.includes('100 顆')&&go.includes('瘋狂植物')&&go.includes('內容審核：過'));
});
test('all five exact reviewed #004 snapshots display while #005 remains a draft',()=>{
 const {api,node}=harness();
 const guides=api.guides().filter(g=>g.national_id===4);
 assert.equal(guides.length,5);
 for(const g of guides)assert.equal(Boolean(api.approvedReview(g)),true);
 assert.equal(index.guide_snapshots.filter(g=>g.national_id===5).length,0);
 const profile=api.renderProfile({id:4});
 for(const value of ['0.6 m','8.5 kg','合計 309','第1代'])assert.ok(profile.includes(value),value);
 api.details(api.records().find(p=>p.id===4));
 node('#game-select').handlers.change({target:{value:'main-series'}});
 const main=node('#guide-content').innerHTML;
 assert.equal((main.match(/class="guide-card approved-guide"/g)||[]).length,2);
 assert.equal((main.match(/class="version-entry"/g)||[]).length,19);
 assert.ok(main.includes('內容審核：過')&&main.includes('資料來源'));
 node('#game-select').handlers.change({target:{value:'pokemon-go'}});
 assert.equal((node('#guide-content').innerHTML.match(/class="guide-card approved-guide"/g)||[]).length,2);
 api.details(api.records().find(p=>p.id===5));
 assert.equal((node('#guide-content').innerHTML.match(/class="guide-card approved-guide"/g)||[]).length,0);
});
test('a changed #003 reviewed snapshot loses its approval and verified profile',()=>{
 const changed=JSON.parse(JSON.stringify(index));
 changed.guide_snapshots.find(g=>g.key==='3:main:profile').content.height_m=999;
 const {api}=harness();api.setIndex(changed,raw,catalog);
 assert.ok(!api.renderProfile({id:3}).includes('999 m'));
 assert.equal(api.guides().some(g=>g.key==='3:main:profile'),false);
});
