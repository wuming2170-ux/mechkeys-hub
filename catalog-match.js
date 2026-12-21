// Shared by the directory, brand filters and local layout filters.
window.CatalogMatch = (() => {
    const titleKey = value => value.toLowerCase().replace(/[\s‐‑–—-]+/g, ' ').trim();
    const sameTitle = (name, query) => !!name && titleKey(name) === titleKey(query);
    const words = value => value.toLowerCase().split(/[^a-z0-9%]+/).filter(Boolean);

    // Fold only recognized part numbers. In particular, BT can be part of a model.
    function models(text) {
        return text.toLowerCase()
            .replace(/[!×·]/g, ' ')
            .replace(/\bfc[\s‐‑–—-]*(\d{3})[\s‐‑–—-]*(mds|m|r)(?:[\s‐‑–—-]*(bt))?\b/g,
                (_, series, base, suffix) => 'fc' + series + base + (suffix || ''))
            .replace(/\b(k|q|v|rk|f|win|g|r|s)[\s‐‑–—-]+(\d{1,4})\b(?!\.)/g, '$1$2')
            .replace(/\b((?:k|q|v|rk|f|win|g|r|s)\d+)(he|max|pro|se)\b/g, '$1 $2');
    }

    function features(text) {
        return text.replace(/\bhall[\s‐‑–—-]*effect\b|\bmagnetic\b/g, 'he')
            .replace(/\b(?:tri|3|three)[\s‐‑–—-]*modes?\b/g, 'trimode')
            .replace(/\brapid[\s_‐‑–—-]*trigger(?:s|[ -]+mode)?\b/g, 'rapidtrigger')
            .replace(/\brt\b/g, (word, pos, input) => /\ba80[ -]+$/.test(input.slice(0, pos)) ? word : 'rapidtrigger');
    }

    function token(text, word) {
        const parts = words(text);
        if (word === 'he') return parts.includes('he') || /\b(?:hypermagnetic|magnetic|hall[ -]+effect)\b/i.test(text);
        if (word === 't68') return parts.some(t => /^t68(?:se|e)?$/.test(t));
        if (word === 't81') return parts.some(t => /^t81e?$/.test(t));
        if (word.includes('.')) return text.toLowerCase().split(/[\s,–—/()|_-]+/).includes(word);
        if (/^[a-z]+\d+$/.test(word)) return parts.some(t => t === word || t === word + 'pro' || t === word + 'se');
        return parts.includes(word);
    }

    function localQuery(value) {
        return features(models(value)).replace(/bluetooth 2\.4ghz wired/g, 'trimode');
    }

    function localToken(text, word, flags) {
        if (word === 'he') return !!flags.magnetic;
        if (word === 'rapidtrigger') return !!flags.rapidTrigger;
        if (word === 'trimode') return !!flags.trimode;
        return token(text, word);
    }

    return Object.freeze({sameTitle, models, features, token, localQuery, localToken});
})();
