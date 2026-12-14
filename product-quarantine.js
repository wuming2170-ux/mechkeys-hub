// Product Trust R1-A1: identity quarantine; original records remain unchanged.
(function (root) {
    'use strict';
    const records = Object.freeze({
        B08TVN6M4K: Object.freeze({status: 'QUARANTINED', reason: 'Local M98/Leopold identity conflict; Amazon response selected a different ASIN.', verifiedAt: '2026-12-14', externalResult: 'PARTIAL', restoreWhen: 'Confirm this exact ASIN and variant using sufficient external evidence; explicitly approve restoration.'}),
        B07QXVCNZZ: Object.freeze({status: 'QUARANTINED', reason: 'Local Flow2/title versus keycap URL identity conflict; external access blocked.', verifiedAt: '2026-12-14', externalResult: 'BLOCKED', restoreWhen: 'Confirm this exact ASIN and variant using sufficient external evidence; explicitly approve restoration.'}),
        B0B3SDTHC8: Object.freeze({status: 'QUARANTINED', reason: 'Local Logitech title, Leopold brand and FC660MBT URL identity conflict; external access blocked.', verifiedAt: '2026-12-14', externalResult: 'BLOCKED', restoreWhen: 'Confirm this exact ASIN and variant using sufficient external evidence; explicitly approve restoration.'})
    });
    function getAsin(product) {
        if (!product) return '';
        return String(product.amazon_asin || '').trim().toUpperCase();
    }
    function isAllowed(product) {
        if (!product) return false;
        // Check explicit ASIN and URL targets; never infer identity from internal IDs.
        const targets = [getAsin(product)];
        for (const value of [product.url, product.link]) {
            if (!value) continue;
            let decoded = String(value);
            try { decoded = decodeURIComponent(decoded); } catch (_) { /* Keep original URL. */ }
            const match = decoded.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#]|$)/i);
            if (match) targets.push(match[1].toUpperCase());
        }
        return !targets.some(asin => Object.prototype.hasOwnProperty.call(records, asin) && records[asin].status !== 'VERIFIED');
    }
    root.ProductQuarantine = Object.freeze({records, isAllowed});
})(globalThis);
