// Shared by the directory, brand filters and local layout filters.
window.CatalogMatch = (() => {
    const titleKey = value => value.toLowerCase().replace(/[\s‐‑–—-]+/g, ' ').trim();
    const sameTitle = (name, query) => !!name && titleKey(name) === titleKey(query);
    const words = value => value.toLowerCase().split(/[^a-z0-9%]+/).filter(Boolean);

    // Fold whole part numbers before splitting punctuation. Keep regional variants
    // distinct and match only identifiers supplied by the reviewed record.
    function identifiers(text) {
        return text.toLowerCase()
            .replace(/[\u200e\u200f]/g, '')
            .replace(/[‐‑‒–—−]/g, '-')
            .replace(/\brz03[ -]?(\d{8})[ -]?(r3[a-z]\d)\b/g, 'rz03$1$2')
            .replace(/\bdkon2161st[ -]?([a-z0-9]{12})\b/g, 'dkon2161st$1')
            .replace(/\bch[ -]?(\d{6}[a-z])[ -]?([a-z]{2})\b/g, 'ch$1$2')
            .replace(/\b920[ -]?(\d{6})\b/g, '920$1')
            .replace(/\bhx[ -]?kb7rdx[ -]?([a-z]{2})\b/g, 'hxkb7rdx$1')
            .replace(/\b4p5p3aa(?:\s*#\s*|[ -])([a-z]{3})\b/g,
                (all, suffix) => suffix === 'aba' || all.includes('#') ? '4p5p3aa' + suffix : all)
            .replace(/\b(?:logi|logitech)[ -]*bolt(?:[ -]+receiver)?\b/g, 'bolt')
            .replace(/\b(?:usb|type)[ -]?c\b/g, 'usbc')
            .replace(/\b2\.4(?:[ -]*(?:ghz|g))?\b/g, '2.4ghz');
    }

    function partMatch(term, numbers) {
        if (!/^(?:rz03\d{8}r3[a-z]\d|dkon2161st[a-z0-9]{12}|ch\d{6}[a-z][a-z]{2}|920\d{6}|hxkb7rdx[a-z]{2}|4p5p3aa(?:[a-z]{3})?)$/.test(term)) return null;
        return Array.isArray(numbers) && numbers.some(number => identifiers(number) === term);
    }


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

    // Interpret retailer labels only when the query identifies their model.
    function variantQuery(text) {
        return text.replace(/\bblackwidow v3 tkl silent(?: switch(?:es)?)?\b/g, 'blackwidow v3 tkl yellow')
            .replace(/\b(nebula|magnetic|double[ -]rail) switch(?:es)?\b/g, '$1');
    }

    function localQuery(value) {
        return features(variantQuery(models(value))).replace(/bluetooth 2\.4ghz wired/g, 'trimode');
    }

    function localToken(text, word, flags) {
        const part = partMatch(word, (flags.mfrParts || '').split(' '));
        if (part !== null) return part;
        if (flags.keyCount && /^\d{1,3}key$/.test(word)) return word === flags.keyCount + "key";
        if (flags.inputs && ['bolt','usbc','2.4ghz','wired','bluetooth','lightspeed'].includes(word)) {
            return flags.inputs.split(' ').includes(word);
        }
        if (word === 'he') return !!flags.magnetic;
        if (word === 'rapidtrigger') return !!flags.rapidTrigger;
        if (word === 'trimode') return !!flags.trimode;
        return token(text, word);
    }

    return Object.freeze({variantQuery, identifiers, partMatch, sameTitle, models, features, token, localQuery, localToken});
})();
