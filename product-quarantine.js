// Product Trust R1-A1: identity quarantine; original records remain unchanged.
(function (root) {
    'use strict';
    const records = Object.freeze({
        // R2-C2: the catalog and another active source disagree on the model.
        B092CHWH1D: Object.freeze({status: 'QUARANTINED', reason: 'MageGee MK-Box 68-key versus K71M 107-key.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Confirm exact US listing and variant, reconcile the snapshots and obtain approval.'}),
        B0DB1YLSVR: Object.freeze({status: 'QUARANTINED', reason: 'HyperX Alloy Origins Core versus Logitech G515.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Confirm exact US listing and variant, reconcile the snapshots and obtain approval.'}),
        B0CBM8R78V: Object.freeze({status: 'QUARANTINED', reason: 'YUNZII AL65 versus RisoPhy 60%.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Confirm exact US listing and variant, reconcile the snapshots and obtain approval.'}),
        B0DNYQ9GDK: Object.freeze({status: 'QUARANTINED', reason: 'Air75 V3 versus Keychron K8 Version 2.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Confirm exact US listing and variant, reconcile the snapshots and obtain approval.'}),
        B0BSNY49QK: Object.freeze({status: 'QUARANTINED', reason: 'Ducky One 3 TKL Pure White versus Aura Black full-size.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Confirm exact US listing and variant, reconcile the snapshots and obtain approval.'}),
        B0D3LPNN9N: Object.freeze({status: 'QUARANTINED', reason: 'ProtoArc wireless versus HUO JI E-Yooso wired.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_HTTP_503', restoreWhen: 'Confirm exact US listing and variant, reconcile the snapshots and obtain approval.'}),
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
    function listingTargets(product) {
        // Check explicit ASIN and URL targets; never infer identity from internal IDs.
        const targets = [getAsin(product), String(product.asin || '').trim().toUpperCase()];
        for (const value of [product.url, product.link]) {
            if (!value) continue;
            let decoded = String(value);
            try { decoded = decodeURIComponent(decoded); } catch (_) { /* Keep original URL. */ }
            const match = decoded.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#]|$)/i);
            if (match) targets.push(match[1].toUpperCase());
        }
        return targets.filter(Boolean);
    }
    function isAllowed(product) {
        if (!product) return false;
        return !listingTargets(product).some(asin =>
            Object.prototype.hasOwnProperty.call(accessoryTypes, asin) ||
            (Object.prototype.hasOwnProperty.call(records, asin) && records[asin].status !== 'VERIFIED')
        );
    }
    // Presentation only. Preserve the source objects and their original links.
    // Brand and model evidence is recorded in CHANGELOG_AI.md (R2-C2).
    const displayFields = Object.freeze({
        B097BGS36R: ["MageGee","MageGee 87-Key Mechanical Keyboard – Blue Switches","TKL","Clicky Blue","Wired","87 keys with a dedicated function row and no number pad."],
        B098LG3N6R: ["MageGee","MageGee MK-Box 68-Key Keyboard – Red Switches","68-key","Linear Red","Wired","Compact wired keyboard with 68 keys."],
        B0DKNDPKV3: ["AULA","AULA F99 Pro Wireless Mechanical Keyboard","Compact with numpad",null,"Bluetooth / 2.4GHz / USB-C","Wireless keyboard with a control knob and number pad."],
        B0D1G53TZ2: ["Logitech","Logitech G915 X Wired – GL Red Linear","Full Size","Linear Red","Wired","Low-profile wired gaming keyboard with a number pad."],
        B004VKUSG6: ["Filco","Filco Majestouch 2 – Cherry MX Brown","Full Size","Tactile Brown","Wired","Full-size wired keyboard with tactile switches."],
        B0CQ2MSP2B: ["RK Royal Kludge","RK Royal Kludge S98 Wireless Mechanical Keyboard","98-key",null,"Bluetooth / 2.4GHz / USB-C","98 keys with a display and control knob."]
    });
    function forDisplay(product) {
        const targets = listingTargets(product);
        const asin = targets[0];
        if (!Object.prototype.hasOwnProperty.call(displayFields, asin)) return product;
        if (targets.some(target => target !== asin)) return null;
        const [brand, name, layout, switch_type, connectivity, tagline] = displayFields[asin];
        return {...product, brand, name, layout, switch_type, switch: switch_type,
            connectivity, tagline, hot_swap: null, rgb: null, pros: [], description: []};
    }
    root.ProductQuarantine = Object.freeze({records, accessoryTypes, isAllowed, forDisplay});
})(globalThis);
