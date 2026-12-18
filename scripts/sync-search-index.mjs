// Run from repository root: node scripts/sync-search-index.mjs [--check]
// Retain the historical input rows, including exclusions. Rebuild only the
// generated suffix. ProductQuarantine remains authoritative at render time.
import { readFileSync, writeFileSync } from 'node:fs';
import '../product-quarantine.js';

const read = path => readFileSync(path, 'utf8');
const trust = globalThis.ProductQuarantine;
const source = 'catalog-v1';
const indexPath = 'search-index.json';
const original = read(indexPath);
const base = JSON.parse(original).filter(row => row.source !== source);
const visible = rows => rows.filter(trust.isAllowed).map(trust.forDisplay).filter(Boolean);
const identity = row => {
    const targets = new Set(trust.listingTargets(row));
    const [asin] = targets;
    if (targets.size !== 1 || !/^[A-Z0-9]{10}$/.test(asin || '')) throw Error('Missing or conflicting listing ID');
    return asin;
};

// Preserve original purchase states, including encoded redirects. Do not
// create new CTAs for guide-only brands, unresolved variants or non-core rows.
const hold = new Set(['B0FR54RGQN', 'B0FYDFJGHK', 'B0GMLLY8FK']);
const byId = new Map();
function add(row, page) {
    const asin = identity(row);
    const prev = byId.get(asin);
    if (prev) {
        const imageId = url => (url || '').split('._')[0];
        if (!page || prev.brand !== row.brand || imageId(prev.image) !== imageId(row.image) ||
            ['name', 'layout', 'switch_type', 'hot_swap', 'rgb', 'barebones', 'connectivity'].some(k => prev[k] !== row[k])) {
            throw Error('Review duplicate or conflicting source for ' + asin);
        }
        return;
    }
    byId.set(asin, row);
    if (!page) return;
    const direct = (row.url || '').match(/^https:\/\/www\.amazon\.com\/(?:[^/?#]+\/)?dp\/([A-Z0-9]{10})(?:[/?#]|$)/i);
    const eligible = page === 'compare.html' && !row.purchasePaused &&
        row.brand !== 'Leopold' && !hold.has(asin) && direct && direct[1].toUpperCase() === asin;
    additions.push({
        source, amazon_asin: asin, name: row.name.trim(), brand: row.brand, image: row.image,
        url: eligible ? 'https://www.amazon.com/dp/' + asin + '/?tag=mechkeyshub-20' : '',
        layout: row.layout, switch_type: row.switch_type,
        ...(row.purchasePaused ? {purchasePaused: true} : {})
    });
}

const additions = [];
visible(base).forEach(row => add(row));
for (const page of ['compare.html', 'gaming.html', 'best-value.html', 'index.html',
    '60_percent.html', '65_percent.html', '75_percent.html', 'tkl.html', 'full-size.html',
    'hot-swap.html', 'portable.html', 'switches.html']) {
    const match = read(page).match(/const topProducts = (\[[\s\S]*?\n\]);/);
    if (!match) throw Error('Missing catalog in ' + page);
    visible(JSON.parse(match[1])).forEach(row => add(row, page));
}

const next = [...base, ...additions];
const displayed = visible(next);
if (displayed.length !== byId.size || new Set(displayed.map(identity)).size !== byId.size) {
    throw Error('Unexpected change in searchable listing count');
}
for (const row of displayed) {
    const ref = byId.get(identity(row));
    if (['name', 'brand', 'layout', 'switch_type', 'hot_swap', 'rgb', 'barebones', 'connectivity', 'image'].some(k => row[k] !== ref[k])) {
        throw Error('Search presentation drift for ' + identity(row));
    }
}
const output = JSON.stringify(next, null, 2);
if (process.argv.includes('--check')) {
    if (output !== original) throw Error('Search index needs regeneration');
} else if (output !== original) {
    writeFileSync(indexPath, output);
}
