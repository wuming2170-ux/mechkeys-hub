// Product Trust R1-A1: identity quarantine; original records remain unchanged.
(function (root) {
    'use strict';
    const records = Object.freeze({
        // R2-C1: homepage and search describe different products for these ASINs.
        B07HRNKTCM: Object.freeze({status: 'QUARANTINED', reason: 'HyperX Alloy Origins 60 mechanical versus Alloy Core RGB membrane.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Verify the selected US ASIN, model and variant, reconcile all surfaces and obtain restoration approval.'}),
        B0DSYD662Z: Object.freeze({status: 'QUARANTINED', reason: 'Ducky One 3 SF Aura 65% versus Mini Pro Nazca Line 8K 60%.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Verify the selected US ASIN, model and variant, reconcile all surfaces and obtain restoration approval.'}),
        B0DZGY1R6C: Object.freeze({status: 'QUARANTINED', reason: 'Keychron K2 75% versus K4 HE 96% magnetic.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Verify the selected US ASIN, model and variant, reconcile all surfaces and obtain restoration approval.'}),
        B09Y2HQQT1: Object.freeze({status: 'QUARANTINED', reason: 'Ducky One 3 TKL Mist Grey MX Brown versus Pure White MX Blue.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Verify the selected US ASIN, model and variant, reconcile all surfaces and obtain restoration approval.'}),
        B0CQ2MBCWZ: Object.freeze({status: 'QUARANTINED', reason: 'RK R75 wired 75% versus S98 wireless 96%.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Verify the selected US ASIN, model and variant, reconcile all surfaces and obtain restoration approval.'}),
        B0DGPJQV3Z: Object.freeze({status: 'QUARANTINED', reason: 'Catalog and brand card describe a surmen GT61 keyboard while search and use-case records describe a Razer-compatible silicone cover.', verifiedAt: '2026-12-17', externalResult: 'NOT_CHECKED', restoreWhen: 'Confirm the exact ASIN and variant externally, reconcile all conflicting records and explicitly approve restoration.'}),
        B08TVN6M4K: Object.freeze({status: 'QUARANTINED', reason: 'Local M98/Leopold identity conflict; Amazon response selected a different ASIN.', verifiedAt: '2026-12-14', externalResult: 'PARTIAL', restoreWhen: 'Confirm this exact ASIN and variant using sufficient external evidence; explicitly approve restoration.'}),
        B07QXVCNZZ: Object.freeze({status: 'QUARANTINED', reason: 'Local Flow2/title versus keycap URL identity conflict; external access blocked.', verifiedAt: '2026-12-14', externalResult: 'BLOCKED', restoreWhen: 'Confirm this exact ASIN and variant using sufficient external evidence; explicitly approve restoration.'}),
        B0B3SDTHC8: Object.freeze({status: 'QUARANTINED', reason: 'Local Logitech title, Leopold brand and FC660MBT URL identity conflict; external access blocked.', verifiedAt: '2026-12-14', externalResult: 'BLOCKED', restoreWhen: 'Confirm this exact ASIN and variant using sufficient external evidence; explicitly approve restoration.'})
    });
    // R1-A3: explicit product types, separate from unresolved identities.
    // These ASINs describe parts or cases, not complete keyboards.
    const accessoryTypes = Object.freeze({
        B07R39F66J: 'keycap',
        B07XDXFSBP: 'keycap',
        B096SW9S7P: 'keycap',
        B0C3H7PR1Z: 'switch',
        B0D99P16XP: 'switch',
        B0D7QW8SQ9: 'switch',
        B0CJY6RV2V: 'switch',
        B0FDQDT45R: 'switch',
        B0CBK74L29: 'switch',
        B0FCS4J3JH: 'switch',
        B09Z2SJJQ8: 'carrying-case',
        B07GCGX8Q1: 'keyboard-case',
        // R2-A: explicit accessory listings, including one catalog-only case.
        B0FRFNG9BB: 'carrying-case',
        B0CDC1NCK7: 'carrying-case',
        B0CC8ZRR1L: 'keyboard-skin',
        B09L524SVK: 'replacement-feet',
        B0F8YTDHPH: 'replacement-battery',
        B0G5G329G4: 'carrying-case',
        B0F9P27YWQ: 'carrying-case'
    });
    function getAsin(product) {
        if (!product) return '';
        return String(product.amazon_asin || '').trim().toUpperCase();
    }
    function isAllowed(product) {
        if (!product) return false;
        // Check explicit ASIN and URL targets; never infer identity from internal IDs.
        const targets = [getAsin(product), String(product.asin || '').trim().toUpperCase()];
        for (const value of [product.url, product.link]) {
            if (!value) continue;
            let decoded = String(value);
            try { decoded = decodeURIComponent(decoded); } catch (_) { /* Keep original URL. */ }
            const match = decoded.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#]|$)/i);
            if (match) targets.push(match[1].toUpperCase());
        }
        return !targets.some(asin =>
            Object.prototype.hasOwnProperty.call(accessoryTypes, asin) ||
            (Object.prototype.hasOwnProperty.call(records, asin) && records[asin].status !== 'VERIFIED')
        );
    }
    root.ProductQuarantine = Object.freeze({records, accessoryTypes, isAllowed});
})(globalThis);
