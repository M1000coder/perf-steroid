const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/<script id="logic">([\s\S]*?)<\/script>/);
assert(m,'logic script found');
assert(!/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html),'no external scripts or styles');
const Logic=new Function(m[1]+';return Logic;')();
let n=0; const t=(name,fn)=>{fn();n++;console.log('ok -',name)};

t('total weight',()=>assert.strictEqual(Logic.totalWeight({a:10,b:20,c:-5}),30));
t('budget over',()=>{const b=Logic.budgetStatus({a:600},500);assert(b.over&&b.headroom===-100&&b.pct===120)});
t('budget inside',()=>assert(!Logic.budgetStatus({a:100},500).over));
t('breakdown sorted with pct',()=>{const r=Logic.breakdown({small:25,big:75});assert.strictEqual(r[0].name,'big');assert.strictEqual(r[0].pct,75)});
t('gzip estimate',()=>assert.strictEqual(Logic.gzipEstimate(100),32));
t('parse modules',()=>assert.deepStrictEqual(Logic.parseModules('react, 140\nbad\nutils: 25'),[{name:'react',kb:140},{name:'utils',kb:25}]));
t('bundle analysis ranking',()=>{const b=Logic.bundleAnalysis([{name:'a',kb:50},{name:'b',kb:150}]);assert.strictEqual(b.rows[0].name,'b');assert.strictEqual(b.topShare,75);assert.strictEqual(b.total,200)});
t('empty bundle',()=>{const b=Logic.bundleAnalysis([]);assert.strictEqual(b.total,0);assert.strictEqual(b.topShare,0)});
t('avif lighter than jpeg lighter than png',()=>{const a=Logic.imageWeightKb(1600,900,'avif',75),j=Logic.imageWeightKb(1600,900,'jpeg',75),p=Logic.imageWeightKb(1600,900,'png',75);assert(a<j&&j<p)});
t('higher quality heavier',()=>assert(Logic.imageWeightKb(800,600,'webp',90)>Logic.imageWeightKb(800,600,'webp',40)));
t('responsive saving positive',()=>{const r=Logic.responsiveSaving(1600,900,'webp',75,800);assert(r.savedKb>0&&r.small<r.full)});
t('cwv fast page good',()=>{const c=Logic.estimateCWV({ttfb:200,heroKb:60,blockingKb:30,jsKb:80,dims:true,fonts:false});assert.strictEqual(c.lcpRating,'good');assert.strictEqual(c.clsRating,'good')});
t('cwv no dims hurts cls',()=>assert(Logic.estimateCWV({ttfb:200,heroKb:60,blockingKb:30,jsKb:80,dims:false}).cls>0.1));
t('cwv heavy js hurts inp',()=>assert.strictEqual(Logic.estimateCWV({ttfb:200,heroKb:60,blockingKb:30,jsKb:600,dims:true}).inpRating,'poor'));
t('cwv labelled heuristic',()=>assert(Logic.estimateCWV({}).note.includes('not a lab')));

console.log(`\n${n} tests passed for perf-steroid`);
