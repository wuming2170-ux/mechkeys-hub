// Physical keys only. Model suffixes and layout percentages are independent.
window.KeyCounts = (() => {
    const normalize = value => value.replace(/\b(\d{1,3})[\s‐‑–—-]*keys?\b/gi, '$1key');
    const isCount = term => /^\d{1,3}key$/.test(term);
    // Earlier reviews that establish the count in a variant note, not the title.
    const reviewed = new Map([
        [61, 'B0877DQJJR B0CHQJK59Y B09BVCVTBC'],
        [68, 'B0BX6B4K6S B0DDBYZG2M'],
        [81, 'B0CLG95X4G'],
        [84, 'B07Z4Z35D3 B0CMYYKJFN B0C3GDTYNJ B0BGPZ66VC'],
        [87, 'B09RYVRTFS'],
        [104, 'B07W86N3JV']
    ].flatMap(([n, ids]) => ids.split(' ').map(id => [id, n])));

    // Keep model qualifiers separate from switch names, software and prose.
    function modelTerms(name) {
        return name.toLowerCase().split(/[–—]/)[0]
            .replace(/\bpro\s+(?:driver|software|support)\b/g, '')
            .replace(/\bmacbook\s+pro\b/g, 'macbook')
            .replace(/\bpro\s+keyboard\s+switch(?:es)?\b/g, 'switch')
            .replace(/(\d)(pro|se)\b/g, '$1 $2')
            .split(/[^a-z0-9]+/).filter(Boolean);
    }

    function resolve(id, text, count) {
        const values = new Set([count, reviewed.get(id)].filter(Boolean));
        for (const hit of normalize(text).matchAll(/\b(\d{1,3})key\b/g)) values.add(Number(hit[1]));
        return values.size === 1 ? [...values][0] : null;
    }
    function forListing(product, asin) {
        if (product.reviewGrade === 'C') return null;
        // A macro bank is neither a physical total nor a shortcut row.
        if (product.macroKeys) return null;
        const layout = product.layout || '';
        const title = product.name || '';
        // Unreviewed titles alone cannot establish physical counts.
        if (!product.reviewGrade && (!resolve(null, layout) || !resolve(null, title))) return null;
        return resolve(asin, layout + ' ' + title, product.keyCount);
    }
    function matchesCard(card, term) {
        if (card.dataset.checkVersion || card.dataset.hybrid) return false;
        const id = card.querySelector('a[href*="/dp/"]')?.href.match(/\/dp\/([A-Z0-9]{10})/)?.[1];
        const text = Array.from(card.querySelectorAll('h3, span.text-xs'), node => node.textContent).join(' ');
        return resolve(id, text, Number(card.dataset.keyCount) || null) === parseInt(term, 10);
    }
    return Object.freeze({modelTerms, normalize, isCount, forListing, matchesCard});
})();
