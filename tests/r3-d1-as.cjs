// Run from the repository root with node tests/r3-d1-as.cjs.
// Execute the shipped matcher and quarantine logic offline. Never modify the live grant map.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = path => fs.readFileSync(path, 'utf8');
const context = vm.createContext({URL, URLSearchParams, data: JSON.parse(read('search-index.json'))});
const run = code => vm.runInContext(code, context);
run("var window = globalThis, location = new URL('https://mechkeyshub.com/search.html'), addEventListener = () => {}, document = {addEventListener, getElementById: () => ({})};");
const scripts = [...read('search.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
run(scripts.find(s => s.includes('allowed: function')));
for (const file of ['catalog-match.js', 'key-counts.js', 'product-quarantine.js']) run(read(file));
const search = scripts.find(s => s.includes('function performSearch')).replace('loadSearchIndex();', '');
const stop = search.indexOf('const guides = guideCount');
assert(stop > 0);
run(search.slice(0, stop) + 'return results; } searchIndex = prepareSearch(data); showGuidePicks = () => 0;');
const rows = run('searchIndex');
const P = context.ProductQuarantine;
const ids = query => Array.from(context.performSearch(query), p => p.searchAsin).sort();
assert.equal(rows.length, 467);
for (const row of rows) {
    assert.deepEqual(ids(row.searchAsin), [row.searchAsin]);
    assert(ids(row.name).includes(row.searchAsin));
    assert.equal(P.canRecommend(row, 'compare', 'layout-fit'), false);
    if (row.purchasePaused) assert.equal(P.purchaseUrl(row, 'search'), null);
}
assert.equal(rows.filter(p => P.purchaseUrl(p, 'search')).length, 385);
assert.equal(rows.filter(p => p.purchasePaused).length, 27);
// AU: keep identifiers scoped to a reviewed variant and preserve unknown counts.
const mx = 'B09LK1P1RD', core = 'B07YMHGP86', g515 = 'B0D1DN9GR2';
for (const [id, queries] of [
    [mx, ['920-010547','920010547','Logitech 920 010547','920-010547 Logi Bolt receiver']],
    [core, ['HX-KB7RDX-US','hx kb7rdx us','HXKB7RDXUS','4P5P3AA','4P5P3AA#ABA','4p5p3aa aba','HyperX 87 keys','4P5P3AA#ABA USB-C']],
    [g515, ['920-012535','920012535','G515 USB-C','G515 Type C','G515 2.4GHz','G515 2.4 GHz','G515 2.4G','G515 tri mode']]
]) {
    const row = rows.find(p => p.searchAsin === id);
    assert.equal(row.reviewGrade, 'B');
    assert.equal(row.hot_swap, false);
    assert.equal(row.keyCount, id === core ? 87 : null);
    assert(!ids('hot-swap').includes(id));
    for (const q of queries) assert.deepEqual(ids(q), [id], q);
}
for (const q of ['4P5P3AA#ABB','HX-KB7RDX-UK','920-010548','920-012535 87 keys',
    '920-010547 USB-C','920-010547 wired','G515 Logi Bolt','4P5P3AA wireless','920-010547 920-012535']) {
    assert.deepEqual(ids(q), [], q);
}
assert.deepEqual(ids('Logi Bolt'), ids('Bolt'));
assert.equal(ids('Logi Bolt').length, 6);
for (const [suffix, expected] of [['%23ABA',[core]],['#ABA',[core]],['#ABB',[]]]) {
    context.location = new URL('https://mechkeyshub.com/search.html?q=4P5P3AA' + suffix);
    assert.deepEqual(ids(undefined), expected);
}
// AW: physical counts, switch zones, regional identity and input modes.
const [mini, widow, aura, gradient, nebula, k70] = ["B0F2GVF5HC","B09698GFZJ","B0BSP4RDYL","B0D83KCLPR","B0DY17T591","B0D83TJ5RB"];
for (const [id, count, part, probes] of [
    [mini, 61, 'RZ03-03393200-R3U1', ['Huntsman Mini USB-C','Huntsman Mini 61 keys']],
    [widow, 87, 'RZ03-03491800-R3M1', ['BlackWidow V3 TKL Silent Switches','BlackWidow V3 TKL 87 keys']],
    [aura, 61, 'DKON2161ST-SUSPDAWWWWC1', ['Ducky One 3 Mini USB-C','Ducky 61 keys']],
    [gradient, 81, null, ['AULA F75 Pro Gradient Blue','F75 Pro 81 keys','Gradient Blue linear switches']],
    [nebula, 87, null, ['K8 HE Nebula','K8 HE Double-Rail magnetic switches','K8 HE USB-C','K8 HE magnetic hot swap','K8 HE 87 keys']],
    [k70, 84, 'CH-911911G-NA', ['K70 PRO TKL USB-C','K70 PRO TKL 84 keys','K70 PRO TKL Rapid Trigger']]
]) {
    const row = rows.find(p => p.searchAsin === id);
    assert.equal(row.reviewGrade, 'B');
    assert.equal(row.keyCount, count);
    if (part) {
        for (const q of [part, part.toLowerCase().replaceAll('-', ''), part.replaceAll('-', ' '), part.replaceAll('-', '‑')]) {
            assert.deepEqual(ids(q), [id], q);
        }
    } else assert.equal(row.manufacturerParts, undefined);
    for (const q of probes) assert(ids(q).includes(id), q);
}
for (const q of ['RZ03-03393200-R3J1','RZ03-03491800-R3U1','DKON2161ST-SUSPDAWWWWC2','CH-911911G-UK',
    'F75/99 Pro-DE','920-010547 CH-911911G-NA','CH-911911G-NA 61 keys']) assert.deepEqual(ids(q), [], q);
for (const [id, negatives] of [
    [mini, ['Huntsman Mini Analog','Huntsman Mini Clicky','Huntsman Mini Micro USB']],
    [widow, ['BlackWidow V3 TKL Green','BlackWidow V3 TKL USB-C']],
    [gradient, ['Blue switches','Gradient Blue switches','F75 Pro Reaper','F75 Pro ANSI','F75 Pro DE']],
    [nebula, ['K8 Max','K8 HE Lime','K8 HE MX','K8 HE hot swap','hot swap']],
    [k70, ['K70 PRO TKL 61 keys','K70 PRO TKL hot swap']]
]) for (const q of negatives) assert(!ids(q).includes(id), q);
assert.match(rows.find(p => p.searchAsin === k70).rapidTriggerScope, /61 MGX.*23 MLX/);
const tri = ids('tri-mode');
assert.equal(tri.length, 125);
for (const q of ['3 mode', '3-mode', 'trimode', 'tri mode', 'three modes']) assert.deepEqual(ids(q), tri);
for (const id of ['B0D1DN9GR2','B0DB1WY5L9','B0FLDHKMWX','B0CSYGRQ5Q']) assert(tri.includes(id));
assert(!tri.includes('B0D1G53TZ2') && !tri.includes('B09LK1P1RD'));
assert.deepEqual(ids('G515 tri mode'), ['B0D1DN9GR2']);
assert.deepEqual(ids('G915 X 3-mode'), ['B0DB1WY5L9']);
const rt = ids('Rapid Trigger');
assert.equal(rt.length, 25);
for (const q of ['RT','rapidtrigger','Rapid-Trigger','rapid trigger mode','rapid_trigger']) assert.deepEqual(ids(q), rt);
assert.deepEqual(ids('K70 Pro TKL RT'), ['B0D83TJ5RB']);
assert.deepEqual(ids('A80 RT'), ['B0G4TZN7NJ']);
assert.equal(ids('V4 Rapid Trigger').length, 0);
assert.equal(ids('Huntsman Mini RT').length, 0);
assert.equal(ids('HE RT').length, 18);
assert(ids('RT').includes('B08QTXDBJ8'));
assert.deepEqual(ids('FC750R BT'), ids('FC750RBT'));
assert.equal(ids('Keychron K1').length, 0);
assert.equal(ids('RK').length, 17);
for (const p of rows) {
    if (rt.includes(p.searchAsin)) assert(p.rapidTrigger === true && p.rapidTriggerScope && p.reviewGrade === 'B');
    if (p.reviewGrade === 'C') assert(!rt.includes(p.searchAsin) && !tri.includes(p.searchAsin));
}
assert.match(rows.find(p => p.searchAsin === 'B0D83TJ5RB').rapidTriggerScope, /61 MGX.*23 MLX/);
const forged = {...rows.find(p => p.searchAsin === 'B09LK1P1RD'), rapidTrigger:true, triMode:true};
assert.equal(P.forSearch(forged).rapidTrigger, null);
assert.equal(P.forSearch(forged).triMode, false);
assert.equal(P.canRecommend({...forged, reviewGrade:'A'}, 'compare', 'layout-fit'), false);

// A synthetic child and clock exist only in this isolated VM. No actual grant is issued.
const asin = 'B000TEST00';
const now = Date.parse('2026-12-21T00:00:00Z');
const iso = delta => new Date(now + delta).toISOString().replace('.000Z', 'Z');
const hour = 3600000;
const item = {name:'Test keyboard', amazon_asin:asin, url:'https://www.amazon.com/dp/' + asin + '/',
    reviewGrade:'A', layout:'TKL', switch_type:'Test linear', connectivity:'Wired'};
const grant = {asin, name:item.name, target:item.url, approved:true, available:true, market:'US',
    partNumber:'TEST-US', variant:'Black', reviewer:'Test', scenario:'layout-fit', surface:'compare',
    switchType:item.switch_type, layout:item.layout, connectivity:item.connectivity,
    selectionProof:'Test record', fit:'Function row', limit:'No numpad', alternative:'Full size',
    manufacturer:'https://maker.example/model', independent:'https://store.example/part',
    checks:{identity:true, sources:true, specs:true, purchase:true, fit:true, consistency:true},
    selectedAt:iso(-hour), approvedAt:iso(0), expiresAt:iso(24*hour)};
const sandbox = {URL, window:{}, Date:class extends Date { static now() {return now;} }, grant, asin};
const fixture = read('product-quarantine.js').replace('const recommendationGrants = new Map([]);',
    "pilot.set(asin, {grade:'A', name:grant.name, fields:{}}); const recommendationGrants = new Map([[asin, grant]]);");
vm.runInNewContext(fixture, sandbox);
const allow = sandbox.ProductQuarantine.canRecommend;
const check = (p = item) => allow(p, 'compare', 'layout-fit');
assert.equal(check(), true);
assert.equal(allow(item), false);
assert.equal(allow(item, 'compare', 'quiet'), false);
assert.equal(allow(item, 'search', 'layout-fit'), false);
for (const flag of ['purchasePaused','hybrid','barebones','condition','referenceOnly']) assert.equal(check({...item,[flag]:true}),false);
for (const change of [{link:'https://www.amazon.com/dp/B000OTHER0/'},{layout:'60%'},{url:''},{reviewGrade:'B'}]) assert.equal(check({...item,...change}),false);
for (const change of [{approved:false},{available:false},{market:'UK'},{selectionProof:''},{independent:grant.manufacturer},
    {selectedAt:iso(-25*hour)},{approvedAt:iso(hour)},{selectedAt:'2026-02-30T00:00:00Z'},
    {expiresAt:iso(0)},{expiresAt:iso(30*24*hour)},{expiresAt:null},{checks:{}}]) {
    const backup = {...grant};
    Object.assign(grant, change);
    assert.equal(check(), false, JSON.stringify(change));
    Object.assign(grant, backup);
}
assert.equal(check(), true);
console.log('AS/AU/AW regression passed: catalog, search, purchase holds and isolated recommendation fixture.');
