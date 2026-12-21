// Product Trust R1-A1: identity quarantine; original records remain unchanged.
(function (root) {
    'use strict';
    const records = Object.freeze({
        // R2-C4-E: Search and catalog snapshots disagree for the same ASIN.
        B08LSBTTQX: Object.freeze({status: 'QUARANTINED', reason: 'K3 V2 vs Node75.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B0F9Y27M6Q: Object.freeze({status: 'QUARANTINED', reason: 'K3 QMK vs B2 Pro.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B0DCK11YRR: Object.freeze({status: 'QUARANTINED', reason: 'K17 Max vs Q6 Max.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B0BSP23T3W: Object.freeze({status: 'QUARANTINED', reason: 'Ducky One 3 Mini Aura MX Brown vs MX Blue.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B0CNP1BG1W: Object.freeze({status: 'QUARANTINED', reason: 'RK R65 vs RK61.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B09KC63YSZ: Object.freeze({status: 'QUARANTINED', reason: 'GT61 wireless vs GK61/SK61 wired.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B07W41BVHX: Object.freeze({status: 'QUARANTINED', reason: 'Anne Pro 60% vs LINGBAO K108 Pro.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B08M3CRLGW: Object.freeze({status: 'QUARANTINED', reason: 'RK84 vs RK98.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B0BHSPL274: Object.freeze({status: 'QUARANTINED', reason: 'T68SE red vs T63 blue.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Verify the exact US variant and reconcile all surfaces before separate approval.'}),
        B08CFPXPB7: Object.freeze({status: 'QUARANTINED', reason: 'K95 mechanical versus Redragon K503 membrane in Search and destination URL.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Confirm exact US listing, reconcile all surfaces and obtain restoration approval.'}),
        B0B3RJML38: Object.freeze({status: 'QUARANTINED', reason: 'TMKB T68SE versus AULA T102 keyboard and mouse set in Search and destination URL.', reviewedAt: '2026-12-17', externalResult: 'AMAZON_US_NOT_VERIFIED', restoreWhen: 'Confirm exact US listing, reconcile all surfaces and obtain restoration approval.'}),
        B07X4ZBM8J: Object.freeze({status: 'QUARANTINED', reason: 'CHERRY XTRFY MX 3.1 title conflicts with KM360 in Search and purchase URL.', reviewedAt: '2026-12-17', externalResult: 'NOT_CHECKED', restoreWhen: 'Verify exact US variant and reconcile all listings before approval.'}),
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
        B07NBJVH4G: 'one-handed-keypad',
        B07754PYFK: 'one-handed-keypad',
        B0GJRT6JWR: 'macro-keypad',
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
    // R2-C4-D: standalone mechanical keyboard lists exclude complete bundles
    // and non-mechanical models. Never infer eligibility from a word in a title.
    const outOfScope = Object.freeze({
        // Scissor keyboards found during the Search review.
        B0FG2PFBFK: true, // Keychron B2 Pro
        B0FRMHFJTC: true, // Keychron B3 Pro
        B0FZ9FPX1T: true, // Keychron B35
        B0F4D15VZK: true, // Keychron B36
        B01LZTBKBG: true, // Logitech K780
        B0FRM8STLW: true, // Keychron B3 Pro
        // Keyboard and mouse bundles (including mechanical keyboards sold in sets).
        B0BBFWTD7T: true,
        B0BKVY4WKT: true,
        B0FPQN7TN9: true,
        B0DSL67F2B: true,
        B0CP5NTTKL: true,
        B0FCMLLNPD: true,
        B0CVFH3VRX: true,
        B0FMHWV6Y8: true,
        B0FBR4Y11Y: true,
        B09N9FR2FH: true,
        B00NLZUM36: true,
        B0G62P1X7X: true,
        B09W4X9BMV: true,
        B0F36RKWDH: true,
        B0BTNXW6W2: true,
        B0FLVGY5HZ: true,
        B0C98JSS73: true,
        B0C98KSYHV: true,
        B0C98LGD81: true,
        // Membrane, scissor, and mechanical-feel models.
        B0BXX2DHY2: true,
        B0BKW3LB2B: true,
        B07QGHK6Q8: true,
        B0D3CZYCH2: true,
        B0FFMRHG3N: true,
        B0B4ZWZ89X: true,
        B0DCNSNM6P: true,
        B0DRFGNWV1: true,
        B07ZV2CKH4: true,
        B09FTNMT84: true,
        B07ZGDPT4M: true,
        B0D9M75HS5: true,
        B0GLGF9MGK: true,
        B0CCZWCPRQ: true,
        B0898R8DTH: true,
        B09X6FKCBD: true,
        B098JPSVKY: true,
    });
    function isAllowed(product) {
        if (!product) return false;
        return !listingTargets(product).some(asin =>
            Object.prototype.hasOwnProperty.call(outOfScope, asin) ||
            Object.prototype.hasOwnProperty.call(accessoryTypes, asin) ||
            (Object.prototype.hasOwnProperty.call(records, asin) && records[asin].status !== 'VERIFIED')
        );
    }
    // Presentation only. Preserve the source objects and their original links.
    // Brand and model evidence is recorded in CHANGELOG_AI.md (R2-C2).
    const displayFields = Object.freeze({
        B097BGS36R: ["MageGee","MageGee 87-Key Mechanical Keyboard – Blue Switches","TKL","Clicky Blue","Wired","87 keys with a dedicated function row and no number pad."],
        B098LG3N6R: ["MageGee","MageGee MK-Box 68-Key Keyboard – Red Switches","68-key","Linear Red","Wired","Compact wired keyboard with 68 keys."],
        B0DKNDPKV3: ["AULA","AULA F99 Pro Wireless Mechanical Keyboard","Compact with numpad",null,"Bluetooth / 2.4 GHz / USB-C wired","Wireless keyboard with a control knob and number pad."],
        B0D1G53TZ2: ["Logitech","Logitech G915 X Wired – GL Red Linear","Full Size","Linear Red","Wired","Low-profile wired gaming keyboard with a number pad."],
        B004VKUSG6: ["Filco","Filco Majestouch 2 – Cherry MX Brown","Full Size","Tactile Brown","Wired","Full-size wired keyboard with tactile switches."],
        B0CQ2MSP2B: ["RK Royal Kludge","RK Royal Kludge S98 Wireless Mechanical Keyboard","98-key",null,"Bluetooth / 2.4 GHz / USB-C wired","98 keys with a display and control knob."]
    });
    // R2-C3: reviewed display corrections only. Do not infer a switch from a case color.
    const listingCorrections = Object.freeze({
        B079HTZQYV: {"switch_type":"Tactile Brown"},
        B07SRCSML4: {"switch_type":"Clicky Blue"},
        B07WS7KSGT: {"switch_type":"Tactile Brown"},
        B07XVCP7F5: {"brand":"RK Royal Kludge","name":"RK Royal Kludge S108 Wired Typewriter Keyboard","layout":"Full Size"},
        B088KRJ28T: {"switch_type":"Clicky Blue"},
        B089YFHYYS: {"switch_type":"Tactile Brown"},
        B08CNBBHQ1: {"switch_type":"Tactile Brown"},
        B08CNDQJDN: {"switch_type":"Tactile Brown"},
        B08HR68MQZ: {"switch_type":"Linear Speed RGB Silver"},
        B08JCVPZPQ: {"switch_type":"Tactile Brown"},
        B08LYMDYV9: {"switch_type":"Tactile Brown"},
        B08MKSNYJD: {"switch_type":"Tactile Brown"},
        B08PB61J5F: {"switch_type":"Clicky Blue"},
        B08WQX1XS3: {"switch_type":"Clicky Purple"},
        B08YRRLV25: {"switch_type":"Linear Silent Red"},
        B09DK9CSTQ: {"switch_type":"Clicky Blue"},
        B09JG7KRC7: {"switch_type":"Tactile Brown"},
        B09LK63PKB: {"switch_type":"Tactile Quiet"},
        B09NVG5JPR: {"switch_type":"Kailh White"},
        B09NVKW45T: {"switch_type":"Tactile Brown"},
        B09RLXG4KW: {"switch_type":"Linear Silent Red"},
        B09RYHRD5S: {"switch_type":"Linear Black"},
        B09RYS2BCB: {"switch_type":"Linear Silent Red"},
        B09RYS67W9: {"switch_type":"Clicky Blue"},
        B09RYVRTFS: {"switch_type":"Tactile Brown"},
        B09RYVRTHC: {"layout":"Full Size"},
        B09RYYLRDQ: {"switch_type":"Linear Silent Red"},
        B09Y2F7CQ2: {"switch_type":"Tactile Brown"},
        B09Y2JNTPS: {"switch_type":"Linear Speed Silver"},
        B09Y36RQF1: {"switch_type":"Linear Silent Red"},
        B0B2DMCFZD: {"switch_type":"Tactile Brown"},
        B0B2DMKFM5: {"switch_type":"Tactile Brown"},
        B0B2DMMMG2: {"switch_type":"Tactile Brown"},
        B0B2DP88SD: {"switch_type":"Tactile Brown"},
        B0B3SB6RSC: {"switch_type":"Tactile Brown"},
        B0B3Y99WSZ: {"switch_type":"Tactile Brown"},
        B0B87RCDLZ: {"brand":"RK Royal Kludge","name":"RK Royal Kludge RK98 Wireless Mechanical Keyboard","switch_type":"Linear"},
        B0B8FTS1WW: {"switch_type":"Tactile Brown"},
        B0B8JZ43XX: {"switch_type":"Clicky Blue"},
        B0B8JZCMJG: {"switch_type":"Clicky Blue"},
        B0BBV1SSW8: {"switch_type":"Tactile Brown"},
        B0BBV4625G: {"switch_type":"Tactile Brown"},
        B0BGKS273R: {"switch_type":"Tactile Brown"},
        B0BLG3G54L: {"switch_type":"Tactile Brown"},
        B0BSNYZ9CH: {"switch_type":"Clicky Blue"},
        B0BSP4RDYL: {"switch_type":"Linear Silent Red"},
        B0BW25LPV6: {"switch_type":"Tactile Brown"},
        B0BW4Q8QC1: {"switch_type":"Tactile Brown"},
        B0BW4QFGYW: {"switch_type":"Tactile Brown"},
        B0BWJPHNMF: {"switch_type":"Cherry Silver"},
        B0C49N4MKS: {"switch_type":"Tactile Brown"},
        B0C7C34Y6F: {"switch_type":"Tactile Brown"},
        B0CD31TDHZ: {"switch_type":"Linear Red"},
        B0CHQJK59Y: {"switch_type":"Tactile Brown"},
        B0CJ2Q799Z: {"switch_type":"Tactile Brown"},
        B0CLH96LY4: {"switch_type":"Linear Silent Red"},
        B0CN1MS518: {"switch_type":"Tactile Quiet"},
        B0CR14LGX6: {"switch_type":"Tactile Brown"},
        B0CR17L7C4: {"switch_type":"Tactile Brown"},
        B0CSXXJLVC: {"switch_type":"Tactile Brown"},
        B0CSYD3W8W: {"switch_type":"Tactile Brown"},
        B0CXY7ZKSG: {"switch_type":"Cherry MX Silver"},
        B0CXY9B7Y5: {"switch_type":"Tactile Brown"},
        B0CXYB18QT: {"switch_type":"Clicky Blue"},
        B0CXYBHG24: {"switch_type":"Linear Silent Red"},
        B0CYCMKGXZ: {"switch_type":"Tactile Brown"},
        B0CYCNP4GZ: {"switch_type":"Linear Silent Red"},
        B0CYCPSVN2: {"switch_type":"Clicky Blue"},
        B0CZPRDYV2: {"switch_type":"Clicky Blue"},
        B0D14L7VZ6: {"switch_type":"Tactile Brown"},
        B0D1G3NYJJ: {"switch_type":"Tactile Brown"},
        B0D437TXFM: {"switch_type":"Tactile Brown"},
        B0D47V71DS: {"switch_type":"Linear Speed Silver"},
        B0D8R1GGFS: {"switch_type":"Cherry Silver"},
        B0D9W9KBT3: {"switch_type":"Tactile MLX Fusion"},
        B0D9XGS2CF: {"switch_type":"Linear Silent Red"},
        B0DCH5GHVR: {"switch_type":"Hall Effect"},
        B0DCVSBSQG: {"switch_type":"Hall Effect"},
        B0DCZYQ5XL: {"switch_type":"Clicky Blue"},
        B0DD4Z4PMG: {"switch_type":"Tactile Brown"},
        B0DFWSHKHY: {"layout":"Compact with numpad","switch_type":"Linear Black"},
        B0DHW5D8LM: {"switch_type":"Tactile Brown"},
        B0DMCXJ9VB: {"switch_type":"Linear Silent Red"},
        B0DQRCRS1G: {"switch_type":"Tactile Orange"},
        B0DQXVG7B2: {"switch_type":"Clicky Blue"},
        B0DT3F35D4: {"switch_type":"Linear Silent Red"},
        B0DT43NNNF: {"switch_type":"Hall Effect"},
        B0DXZF4D4S: {"switch_type":"Hall Effect"},
        B0DXZPH1GN: {"switch_type":"Hall Effect"},
        B0DZ23N8C2: {"switch_type":"Clicky Blue"},
        B0F191HYH2: {"switch_type":"Hall Effect"},
        B0F1D8Y8G6: {"switch_type":"Hall Effect"},
        B0F1MWG455: {"switch_type":"Hall Effect"},
        B0F2FC8HSZ: {"switch_type":"Linear Silent Red"},
        B0F8RCNXDJ: {"switch_type":"Linear Speed Silver"},
        B0FCVB8QNR: {"switch_type":"Clicky Green"},
        B0FDW2GSDD: {"switch_type":"Tactile Brown"},
        B0FGJ6MHCT: {"switch_type":"Clicky Blue"},
        B0FJRGTFF3: {"brand":"TMKB","name":"TMKB 60% Hall Effect Gaming Keyboard","switch_type":"Hall Effect"},
        B0FKHNFR8G: {"switch_type":"Tactile MLX Fusion"},
        B0FKHPRZ45: {"switch_type":"Hall Effect"},
        B0FMK2JP7V: {"brand":"TMKB","name":"TMKB T81E 75% Wired Mechanical Keyboard","switch_type":null},
        B0FZMMNZ95: {"switch_type":"Tactile Quiet"},
        B0G13KDQRW: {"switch_type":"Tactile Brown"},
        B0G13L834L: {"switch_type":"Tactile Brown"},
        B0G3FRLCXW: {"switch_type":"Tactile Brown"},
        B0G492WCX4: {"switch_type":"Tactile Brown"},
        B0G4TFGJC3: {"switch_type":"Hall Effect"},
        B0G4TZN7NJ: {"switch_type":"Hall Effect"}
    });
    // R2-C4-A: only the six reconciled ASINs. Keep original titles searchable
    // and leave the source URLs (including non-purchasable search rows) untouched.
    const reconciledListings = Object.freeze({
        B0FVDVR1PC: {"brand":"Keymatic","layout":"96%","switch_type":null,"connectivity":"Wireless"},
        B0FZSYY892: {"brand":"SOLAKAKA","layout":null,"switch_type":null,"connectivity":"Wireless"},
        B0F1XS3JCQ: {"brand":"RK Royal Kludge","layout":"Compact with numpad","switch_type":"Linear","connectivity":"Wireless"},
        B0FKLTZL13: {"brand":"LOFREE","layout":"100-key","switch_type":"Void Linear","connectivity":"Wireless"},
        B0F2MNWCB6: {"brand":"AULA","layout":"Full Size","switch_type":null,"connectivity":"Wireless"},
        B0FFG49DGP: {"brand":"NuPhy","layout":"75%","switch_type":null,"connectivity":"Wireless"}
    });
    // R2-C4-B: keyboard brands, independent of switch maker and keycap profile.
    const keyboardListings = Object.freeze({
        B0CXY7Q7F1: {"brand":"Ducky","name":"Ducky Origin Black Double Shot PBT (Cherry MX Red)"},
        B0D8R1GGFS: {"brand":"Ducky","name":"Ducky One 2 Pro Mini White Edition, RGB LED - Cherry Silver (US)"},
        B0BSP1Y7L4: {"brand":"Ducky","name":"Ducky One 3 Mini Aura 60% – Black, Silent Red"},
        B0BGKS273R: {"brand":"Filco","name":"Filco Majestouch 3 Ninja TKL Laser Engraved PBT (Cherry MX Brown)"},
        B07MNNC2VJ: {"brand":"Filco","name":"Filco Stingray Ninja Low Profile Cherry MX Low Profile Red"},
        B0DTG6KXDB: {"brand":"HITIME x XVX","name":"HITIME x XVX H61 60% – Wired, Kanagawa"},
        B0CXYB18QT: {"brand":"Ducky","name":"Ducky Origin Black Double Shot PBT (Cherry MX Blue)"},
        B0BSP3HV18: {"brand":"Ducky","name":"Ducky One 3 Mini Aura 60% – White, Red"},
        B0D437TXFM: {"brand":"Leopold","name":"Leopold FC630MBT Blue/Grey 60% Bluetooth (Cherry MX2A Brown)"},
        B0CXYBHG24: {"brand":"Ducky","name":"Ducky Origin Black Double Shot PBT (Cherry MX Silent Red)"},
        B0BSNZPB6V: {"brand":"Ducky","name":"Ducky One 3 SF Aura 65% – Black, Silent Red"},
        B0BSP35VRY: {"brand":"Ducky","name":"Ducky One 3 Mini Aura 60% – Black, Red"},
        B0BDMLY69R: {"brand":"Corsair","name":"Corsair K100 AIR Wireless RGB – Black"},
        B09GTRMJXY: {"brand":"Corsair","name":"Corsair K65 RGB MINI 60% – White, MX Speed"},
        B09RYS2BCB: {"brand":"Ducky","name":"Ducky One 3 TKL Matcha Hotswap Double Shot PBT Quack (Cherry MX Silent Red)"},
        B09Y36RQF1: {"brand":"Ducky","name":"Ducky One 3 White 60% – Silent Red"},
        B09RYYLRDQ: {"brand":"Ducky","name":"Ducky One 3 Matcha Full-Size Keyboard (Cherry MX Silent Red)"},
        B0BBV4625G: {"brand":"Filco","name":"Filco Majestouch 3 Full Size Double Shot PBT Cherry MX Brown"},
        B08HR68MQZ: {"brand":"Corsair","name":"Corsair K100 RGB – Black, MX Speed Silver","layout":"Full Size"},
        B0CYCMKGXZ: {"brand":"Ducky","name":"Ducky Origin Vintage Double Shot PBT (Cherry MX Brown)"},
        B0CYCPSVN2: {"brand":"Ducky","name":"Ducky Origin Vintage Double Shot PBT (Cherry MX Blue)"},
        B0CYCNP4GZ: {"brand":"Ducky","name":"Ducky Origin Vintage Double Shot PBT (Cherry MX Silent Red)"},
        B0BWJPHNMF: {"brand":"Ducky","name":"Ducky One 2 Pro Mini, RGB LED - Cherry Silver (US)"},
        B0DHW4GW5V: {"brand":"Ducky","name":"Ducky Zero 6108 Classic Black Hotswap Bluetooth RGB - Cherry MX2A Red"},
        B0BBV2HY6F: {"brand":"Filco","name":"Filco Majestouch 3 TKL Double Shot PBT Cherry MX Red"},
        B0BBV1SSW8: {"brand":"Filco","name":"Filco Majestouch 3 TKL Double Shot PBT Cherry MX Brown"},
        B09Y2GGNFN: {"brand":"Ducky","name":"Ducky One 3 TKL Pure White Hotswap RGB (Cherry MX Red)"},
        B0D9XGS2CF: {"brand":"Leopold","name":"Leopold FC630MBT Coral/Blue 60% Bluetooth (Cherry MX2A Silent Red)"},
        B0DHW5D8LM: {"brand":"Ducky","name":"Ducky Zero 6108 Pure White Hotswap Bluetooth RGB - Cherry MX2A Brown"},
        B0DZ23N8C2: {"brand":"Ducky","name":"Ducky One 2 Pro RGB Pudding - Cherry MX2A Blue Switch"},
        B0BSNYZ9CH: {"brand":"Ducky","name":"Ducky One 3 Aura 100% – Black, Blue switches"},
        B0CXY9B7Y5: {"brand":"Ducky","name":"Ducky Origin Black Double Shot PBT (Cherry MX Brown)"},
        B0D47V71DS: {"brand":"Ducky","name":"Ducky One 3 Pro Nazca 8K Hotswap RGB Triple Shot PBT - Cherry MX2A Speed Silver"},
        B0C7C34Y6F: {"brand":"Ducky","name":"Ducky One 3 Pro Nazca 8K – MX2A Brown"},
        B0CXY7ZKSG: {"brand":"Ducky","name":"Ducky Origin Black Double Shot PBT (Cherry MX Silver)"},
        B0B3SB6RSC: {"brand":"Leopold","name":"Leopold x MK FC660MBT Vapor 65% Double Shot PBT Wireless/Bluetooth (Cherry MX Brown)"},
        B0B3Y99WSZ: {"brand":"Leopold","name":"Leopold x MK FC660M Vapor 65% Double Shot PBT (Cherry MX Brown)"},
        B0B8JZCMJG: {"brand":"Leopold","name":"Leopold FC650MDS Blue/Grey PD 65% Double Shot PBT (Cherry MX Blue)"},
        B0B8JZ43XX: {"brand":"Leopold","name":"Leopold FC650MDSBT Bluetooth Blue/Grey PD 65% Double Shot PBT (Cherry MX Blue)"},
        B0BW25LPV6: {"brand":"Leopold","name":"Leopold FC750RBT Navy Blue TKL Bluetooth PD Double Shot PBT Cherry MX Brown"},
        B0B8FTS1WW: {"brand":"Leopold","name":"Leopold FC650MDS White/Pink PD 65% Double Shot PBT (Cherry MX Brown)"},
        B0FDW2GSDD: {"brand":"Filco","name":"Filco Majestouch 3 HAKUA TKL Keyboard (Cherry MX Brown)"},
        B0BGKR52NX: {"brand":"Filco","name":"Filco Majestouch 3 Ninja Laser Engraved PBT (Cherry MX Red)"}
    });
    // R2-C4-C: manufacturer evidence is scoped to individual listings, never model substrings.
    const otherCorrections = Object.freeze({
        // R2-C4-E: preserve the complete indexed title for matched catalog rows.
        B0F5W7VRSQ: {"brand":"AULA","name":"AULA F99 Pro Mechanical Keyboard, Wireless Gaming Keyboards RGB Backlit Hot Swappable Custom Creamy Bluetooth Computer Keyboard, Tri-Mode BT5.0/2.4GHz/USB-C, Pre-lubed Switches PBT Keycaps","layout":"96%"},
        B0DPWX3WTL: {"brand":"AULA","name":"EPOMAKER x AULA F75 MAX Wireless Mechanical Keyboard with TFT Screen and Knob, Gasket Gaming Keyboard in 75% Layout, Hot Swappable, RGB Backlight, for PC/Mac/Linux (Black Gradient)","layout":"75%"},
        B0CNT61VMZ: {"brand":"AULA","name":"EPOMAKER x AULA F75 Gasket Mechanical Keyboard, 75% Wireless Hot Swappable Gaming Keyboard with Five-Layer Padding&Knob, BT/2.4GHz/USB-C, RGB (Light Blue, LEOBOG Reaper Switch)","switch_type":"LEOBOG Reaper","layout":"75%"},
        B0D3F69XSP: {"brand":"AULA","name":"EPOMAKER x AULA F75 Gasket Mechanical Keyboard, 75% Wireless Hot Swappable Gaming Keyboard with Five-Layer Padding&Knob, BT/2.4GHz/USB-C, RGB (Black Gradient, LEOBOG Reaper Switch)","switch_type":"LEOBOG Reaper","layout":"75%"},
        B00NATU530: {"brand":"i-rocks"},
        B0G24YWPPM: {"brand":"NuPhy"},
        B0FLD91DCH: {"brand":"YUNZII","name":"YUNZII B75 PRO Wireless Mechanical Keyboard,75% Layout with Knob,Hot Swap Gasket Structure,Creamy Pre-lubed Switches,RGB Backlit,Bluetooth/Type-C/2.4G for Win/Mac (Dark Grey, Milk Switch)","switch_type":"Milk"},
        B0FY6QGKQM: {"brand":"YUNZII"},
        B0D83TJ5RB: {"brand":"Corsair","name":"Corsair K70 PRO TKL RGB Tenkeyless Mechanical Wired Gaming Keyboard – Pre-Lubed Hall Effect MGX Hyperdrive Adjustable Switches, Simultaneous SOCD and Rapid Trigger, ABS Double-Shot, QWERTY NA – Black"},
        B0D7J5XVXG: {"brand":"Corsair","name":"Corsair K70 CORE TKL RGB Tenkeyless Mechanical Wired Gaming Keyboard – Pre-Lubed MLX Red v2 Linear Switches, SOCD, ABS Double-Shot Keycaps, Sound Dampening, 1000Hz Polling, QWERTY NA – Black","switch_type":"MLX Red v2"},
        B0DH27NBTB: {"brand":"Womier","name":"Womier 60% Percent Keyboard Gaming, WK61 V2 Creamy Mechanical Wired Keyboard Anime, Hot-Swappable RGB Key Board with PBT Keycaps for Windows PC Gamers - POM Linear Red Switch(Black Kanagawa)"},
        B0D96H4TSK: {"brand":"Lenovo","name":"Lenovo Legion K510 Mini Pro Wired Mechanical Gaming Keyboard - 75% Compact Design, RGB Illumination, Hot-Swappable Mechanical Switches, Programable Keys"},
        B0FQBTRTFY: {"brand":"Redragon","name":"Redragon K617 HE Rapid Trigger Gaming Keyboard, 60% 61 Keys Wired Mechanical Keyboard w/Hyper-Fast Actuation, Dedicated Hall Effect Magnetic Switch, Actuation Point Adjustable, Strap Version"},
        B0B148M3TC: {"brand":"surmen"},
        B0DRHV9BGN: {"brand":"YUNZII"},
        B096S17LLZ: {"brand":"GTSP"},
        B0G3TGDDNW: {"brand":"ProtoArc"},
        B07M66R9DG: {"brand":"Anne Pro","name":"Anne Pro 2 Mechanical Gaming Keyboard","layout":"60%"},
        B0CZ6SMBR4: {"brand":"Redragon","name":"Redragon K686 PRO 98 Keys Wireless Gasket RGB Gaming Keyboard, 3-Mode Win/Mac Mechanical Keyboard w/5-Layer Noise Dampening, Dedicated Knob Control & Hot-Swap in Linear Red Switch, Blue Himmel Color"},
        B08M3KPXV5: {"brand":"RK Royal Kludge","name":"RK Royal Kludge RK84 Wireless RGB 75% Triple Mode BT5.0/2.4G/USB-C Hot Swappable Mechanical Keyboard, 84 Keys Wireless Gaming Keyboard w/High-Capacity Battery, Tactile Brown Switch"},
        B0DPKQZZ5X: {"brand":"AULA","name":"AULA F98 Pro V3 Wireless Mechanical Keyboard with Transparent Keycaps,Hot-swappable,Pre-lubed Linear Switches,Gasket Structure,RGB Backlit,TFT Screen,BT5.0/2.4G/USB-C Wired Computer Keyboard","switch_type":"Linear","layout":"98-key"},
        B0CLG95X4G: {"brand":"Redragon","name":"Redragon K673 PRO 75% Wireless Gasket RGB Gaming Keyboard, 3-Modes 81 Keys Compact Mechanical Keyboard w/Hot-Swap Socket, Dedicated Knob Control & Sound Absorbing Pads, Linear Red Switch"},
        B0C9THQ36P: {"brand":"Womier"},
        B0CP5SZ2JB: {"brand":"DIERYA"},
        B0DRNHQG82: {"brand":"RedThunder"},
        B0FF9WN7R1: {"brand":"YUNZII","name":"YUNZII B75 PRO Wireless Mechanical Keyboard,75% Layout with Knob,Hot Swap Gasket Structure,Creamy Pre-lubed Switches,RGB Backlit,Bluetooth/Type-C/2.4G for Win/Mac (Matcha Green, Cocoa Cream V2 Switch)","switch_type":"Cocoa Cream V2"},
        B0G3PTHM36: {"brand":"AULA","name":"AULA F75 75% Wireless Mechanical Keyboard, Hot Swappable Creamy Keyboard, Pre-lubed Linear Switches, 2.4GHz/Type-C/BT5.0, RGB Backlit Gaming Keyboards(White&Brown)"},
        B0FLX7FFY5: {"brand":"YUNZII","name":"YUNZII C75 Wireless Mechanical Keyboard,75% Layout, Hot-Swappable NKRO,BT5.0/2.4G/USB-C Mode,Dye-Sub PBT MOA Keycaps,RGB Gasket Mount,Cute Cake Design for Mac/Win/Gaming (Beige, Milk V2 Switch)","switch_type":"Milk V2"},
        B0FBRV9WZX: {"brand":"DAREU","name":"DAREU EK75 Wired Mechanical Keyboard,75% Keyboard with Volume Knob,Gasket Mount Mechanical Gaming Keyboards,81 Keys Rainbow Backlit,PBT Keycaps,Linear Dream Switch for PC Laptop Windows(Black-White)"},
        B0GJ4WYQ5B: {"brand":"AOC","name":"AOC GK330 Gaming Keyboard, Hot Swappable Wireless Mechanical Keyboard Support BT/2.4GHz/USB-C, RGB Backlit, Pre-lubed Reaper Switches, Anti-ghosting, 75% Gasket Custom Keyboard with Five-Layer Padding","switch_type":"Reaper"},
        B0CJ8Z2FY5: {"brand":"YUNZII","name":"YUNZII C68 Wireless Mechanical Keyboard,65% Layout,Hot Swap,Triple Mode BT5.0/2.4G/Wired, RGB Backlit NKRO,Cute Cat Silicone Ergonomic Design for Win/Mac (Pink, Milk Switch)","switch_type":"Milk"},
        B0BGYMYPDB: {"brand":"DIERYA","name":"DIERYA T68SE 60% Gaming Mechanical Keyboard,Ultra Compact Mini 68 Key with Blue Switches Wired Keyboard,Anti-Ghosting Keys, for Windows Laptops and PC Gamers,White"},
        B0FR55BYWP: {brand: "Other"}, // K108 Pro listing and seller labels disagree.
        B0C9ZJHQHM: {brand: 'Womier'},
        B0C77GZYP6: {brand: 'Geeky'},
        B0FLVJQ66S: {brand: 'Gegago'},
        B0FYDG91JK: {brand: 'Keychron', switch_type: 'Linear Red'},
        B0GJ66LNQQ: {"brand":"Keychron","layout":"96%"},
        B0G13L834L: {"brand":"Keychron"},
        B0C49N4MKS: {"brand":"Keychron"},
        B0G5F43GXK: {"brand":"Keychron","switch_type":"Magnetic"},
        B0DJQZ9S92: {"brand":"Keychron"},
        B0C49KC6P2: {"brand":"Keychron"},
        B0F43XFV36: {"brand":"Keychron"},
        B0CR165Y3J: {"brand":"Keychron","layout":"96%"},
        B0G3FRLCXW: {"brand":"Keychron"},
        B0DYNTXNYN: {"brand":"Keychron"},
        B0GD7FLJFF: {"brand":"Keychron"},
        B08CNBBHQ1: {"brand":"Keychron"},
        B0G3FWCFPP: {"brand":"Keychron"},
        B0CMTR3VJC: {"brand":"Keychron"},
        B0F2FC8HSZ: {"brand":"Keychron"},
        B08CNDQJDN: {"brand":"Keychron"},
        B0DCVSBSQG: {"brand":"Keychron"},
        B0G492WCX4: {"brand":"Keychron"},
        B0DMCXJ9VB: {"brand":"Keychron"},
        B0DXZ97PCG: {"brand":"Keychron"},
        B0DXZPH1GN: {"brand":"Keychron"},
        B07QBPCGY2: {"brand":"Keychron"},
        B08LYMDYV9: {"brand":"Keychron"},
        B0DXZF4D4S: {"brand":"Keychron"},
        B0CSYD3W8W: {"brand":"Keychron"},
        B0CR14LGX6: {"brand":"Keychron"},
        B0F2FF1J8K: {"brand":"Keychron"},
        B0CR14G15Q: {"brand":"Keychron"},
        B0DT3HZYVZ: {"brand":"Keychron"},
        B0CSYGRQ5Q: {"brand":"Keychron"},
        B0CSXXJLVC: {"brand":"Keychron"},
        B0D14L7VZ6: {"brand":"Keychron"},
        B0F47NZ6DM: {"brand":"Keychron"},
        B0CR16KS3F: {"brand":"Keychron"},
        B0C49H3BN1: {"brand":"Keychron"},
        B0CR17L7C4: {"brand":"Keychron"},
        B0G13KFDFQ: {"brand":"Keychron"},
        B0G13KDQRW: {"brand":"Keychron"},
        B0BLG3G54L: {"brand":"Keychron"},
        B0GK8ZFLVJ: {"brand":"Keychron"},
        B0CDJFK7WG: {"brand":"Ducky"},
        B0GKCS2WFP: {"brand":"Ducky"},
        B0GKCP6CG1: {"brand":"Ducky"},
        B0GKCCP1MD: {"brand":"Ducky"},
        B0GKDM7FRJ: {"brand":"Ducky"},
        B0FP55LLSJ: {"brand":"NuPhy"},
        B0FZMMNZ95: {"brand":"Logitech"},
        B0FMD1DGS8: {"brand":"Logitech"},
        B09LK63PKB: {"brand":"Logitech"},
        B0FGGZK4X7: {"brand":"ASUS","switch_type":"ROG NX Snow V2"},
        B0F191HYH2: {"brand":"AULA"},
        B0DKNFPVT9: {"brand":"AULA"},
        B0F7RTZ5SS: {"brand":"AULA"},
        B0DGZLHN8G: {"brand":"SteelSeries","switch_type":"OmniPoint 3.0"},
        B07SVJJCP3: {"brand":"SteelSeries","switch_type":"HyperMagnetic"},
        B07SRCSML4: {"brand":"SteelSeries"},
        B07TGQ7CNF: {"brand":"SteelSeries"},
        B07SWNSXQN: {"brand":"SteelSeries"},
        B0B169JSRT: {"brand":"SteelSeries","switch_type":"Optical"},
        B0D4RKYZJ5: {"brand":"SteelSeries","switch_type":"OmniPoint 3.0"},
        B0B16JFF54: {"brand":"SteelSeries","switch_type":"OmniPoint 2.0"},
        B08Y8RSC1Q: {"brand":"Redragon"},
        B08Y8NKX6Z: {"brand":"Redragon"},
        B09BVCVTBC: {"brand":"Redragon"},
        B08QRG6X3V: {"brand":"Filco"},
        B0CQ2L9PCB: {"brand":"RK Royal Kludge"},
        B0BBWL8WX7: {"brand":"Corsair","switch_type":"OPX"},
        B0D9W9KBT3: {"brand":"Corsair"},
        B0D7J3T8LH: {"brand":"Corsair","switch_type":"MLX Red v2"},
        B0FKJBZHTW: {"brand":"Corsair","switch_type":"MLX Plasma","layout":"96%"},
        B0FKHNFR8G: {"brand":"Corsair","layout":"96%"},
        B0G3PN1VS4: {"brand":"Corsair","switch_type":"MLX Pulse","layout":"Custom / Stream Deck"},
        B0FKHPRZ45: {"brand":"Corsair","layout":"96%"},
        B0GNSBL1H3: {"brand":"Corsair","layout":"96%"},
        B0FCVB8QNR: {"brand":"Razer"},
        B0FH7QJ6QQ: {"brand":"Razer","switch_type":"Orange"},
        B0FH7V1TRN: {"brand":"Razer","switch_type":"Yellow"},
        B0FRPGVP9G: {"brand":"Razer","switch_type":"Analog Optical Gen 2"},
        B0FKVBZ2PD: {"brand":"Glorious"},
        B0DCH5GHVR: {"brand":"Glorious"},
        B08PB61J5F: {"brand":"Leopold"},
        B0F1D8Y8G6: {"brand":"MCHOSE"},
        B0F1MWG455: {"brand":"MCHOSE"},
        B0DHV3MG2N: {"brand":"LEOBOG"},
        B0G4TZN7NJ: {"brand":"LEOBOG"},
        B0FSKC87NC: {"brand":"LEOBOG"},
        B0GL6Y4MVQ: {"brand":"LEOBOG"},
        B0FLX6H62D: {"brand":"YUNZII"},
        B0DT72GPXF: {"brand":"YUNZII"},
        B0D9Y4NY7F: {"brand":"YUNZII"},
        B0DBZGH5XM: {"brand":"Kisnt"},
        B0BVVYW6L6: {"brand":"Womier"},
        B0F598Z1QQ: {"brand":"Womier"},
        B0FPWR96KY: {"brand":"Keymatic"},
        B0D3L31BD1: {"brand":"surmen"},
        B0CVFH3VRX: {"brand":"Logitech"},
        B098JPSVKY: {"brand":"Logitech"},
        B09W4X9BMV: {"brand":"Logitech"},
        B0F36RKWDH: {"brand":"Logitech"},
        B0BTNXW6W2: {"brand":"Logitech"},
        B0FR54RGQN: {"brand":"LINGBAO"},
        B0DQXVG7B2: {"brand":"RisoPhy"},
        B09TR4Y91J: {"brand":"RisoPhy"},
        B079HTZQYV: {"brand":"TECWARE"},
        B079HQM71L: {"brand":"TECWARE"},
        B0BGXZF1MD: {"brand":"DIERYA"},
        B0F6N6X2MQ: {"brand":"abucow"},
        B0FK55ZMXK: {"brand":"EPOMAKER"},
        B0BQJF5G4X: {"brand":"EPOMAKER"},
        B0FMHWV6Y8: {"brand":"MOFII"},
        B0FGXKKG32: {"brand":"MOFII"},
        B0FGXHQR8S: {"brand":"MOFII"},
        B0DF2KPGJ3: {"brand":"FL·ESPORTS"},
        B0GKB2HVGC: {"brand":"FL·ESPORTS"},
        B09N9FR2FH: {"brand":"RedThunder"},
        B00NLZUM36: {"brand":"Redragon"},
        B0DRFGNWV1: {"brand":"Redragon"},
        B09X6FKCBD: {"brand":"Razer"},
        B0B1TMSGQ4: {"brand":"iLovBee"},
        B09KC63YSZ: {"brand":"GTSP"},
        B0BZ4CZNNZ: {"brand":"Owpkeenthy"},
        B0BC8S7229: {"brand":"Owpkeenthy"},
        B0FGJ6MHCT: {"brand":"wegear"},
        B0FDW8TNWL: {"brand":"GEEZER"},
        B0DP2W7BRF: {"brand":"LOFREE"},
        B0CCZWCPRQ: {"brand":"Rii"},
        B0FH6MV5VY: {"brand":"Gurjot"},
        B09DK9CSTQ: {"brand":"Camiysn"},
        B0CJ2Q799Z: {"brand":"Merdia"},
        B0CHQJK59Y: {"brand":"HK GAMING"},
        B0F3SH26P9: {"brand":"be quiet!"},
        B0F3SCQ658: {"brand":"be quiet!"},
        B0FNWWKG4N: {"brand":"Ajazz"},
        B0CZPRDYV2: {"brand":"Adesso"},
        B0D1G3HPSH: {"brand":"YOUSUOMASTER"},
        B0CT4SP53Y: {"brand":"iTastatur"},
        B0CRTQDQ9R: {"brand":"Ussixchare"},
        B0D3CZYCH2: {"brand":"GEODMAER"},
        B0FGYBW71Y: {"brand":"Meidosa"},
        B0FBR4Y11Y: {"brand":"RECCAZR"},
    });
    const repeatedOther = new Set(['B0FZMMNZ95', 'B0CR165Y3J', 'B0FR54RGQN']);

    // Only the two audited pairs. Preserve every other field, including URLs,
    // images and switch options. The C2 title sometimes omits the brand.
    function keychronIdentity(row) {
        if (getAsin(row) !== 'B09JG7KRC7') return JSON.stringify(row);
        return JSON.stringify({...row, name: (row.name || '').replace(/^Keychron /, '')});
    }

    function reconcileListing(product, index, rows) {
        const targets = listingTargets(product);
        const asin = targets[0];
        if ((asin === 'B0B2DMMMG2' || asin === 'B09JG7KRC7') &&
            getAsin(product) === asin && Array.isArray(rows) &&
            rows.slice(0, index).some(row => getAsin(row) === asin &&
                keychronIdentity(row) === keychronIdentity(product))) return null;
        const other = targets.find(key => Object.prototype.hasOwnProperty.call(otherCorrections, key));
        if (other) {
            if (targets.some(target => target !== other)) return null;
            // Compare unmodified rows so another variant or a different destination survives.
            if (repeatedOther.has(other) && Array.isArray(rows) &&
                rows.slice(0, index).some(row => getAsin(row) === other &&
                    JSON.stringify(row) === JSON.stringify(product))) return null;
            const fields = otherCorrections[other];
            const title = other === 'B0FLVJQ66S' ? (product.name || '').replace('keybaord', 'keyboard') : (product.name || '');
            const name = fields.name || (fields.brand === 'Other' || title.toLowerCase().startsWith(fields.brand.toLowerCase() + ' ')
                ? title : (fields.brand + ' ' + title).trim());
            product = {...product, ...fields, name};
            if (fields.switch_type) product.switch = fields.switch_type;
        }
        const keyboard = targets.find(key => Object.prototype.hasOwnProperty.call(keyboardListings, key));
        if (keyboard) {
            if (targets.some(target => target !== keyboard)) return null;
            const fields = keyboardListings[keyboard];
            // Retain full search terms where the index has a more detailed title.
            const title = product.name || '';
            const name = !product.amazon_asin && !product.asin && title
                ? (title.startsWith(fields.brand + ' ') ? title : fields.brand + ' ' + title)
                : fields.name;
            product = {...product, ...fields, name};
        }
        const matched = targets.find(key => Object.prototype.hasOwnProperty.call(reconciledListings, key));
        if (matched) {
            if (targets.some(target => target !== matched)) return null;
            // F108 PRO has an identical second row. Never match by internal ID.
            if (matched === 'B0F2MNWCB6' && Array.isArray(rows) &&
                rows.slice(0, index).some(row => getAsin(row) === matched && row.url === product.url &&
                    row.image === product.image && row.name === product.name)) return null;
            const fields = reconciledListings[matched];
            const title = product.name || '';
            const name = title.startsWith(fields.brand + ' ') ? title : fields.brand + ' ' + title;
            return {...product, ...fields, name, switch: fields.switch_type, hot_swap: null, rgb: null};
        }
        const corrected = targets.find(key => Object.prototype.hasOwnProperty.call(listingCorrections, key));
        if (corrected) {
            if (targets.some(target => target !== corrected)) return null;
            const fields = listingCorrections[corrected];
            const result = {...product, ...fields};
            if ('switch_type' in fields) result.switch = fields.switch_type;
            return result;
        }
        if (!Object.prototype.hasOwnProperty.call(displayFields, asin)) return product;
        if (targets.some(target => target !== asin)) return null;
        const [brand, name, layout, switch_type, connectivity, tagline] = displayFields[asin];
        return {...product, brand, name, layout, switch_type, switch: switch_type,
            connectivity, tagline, hot_swap: null, rgb: null, pros: [], description: []};
    }

    // R2-D1: original import flags conflate missing with false and backlit with RGB.
    // Snapshot keyed by exact listing, shared by full and shortened titles. Use explicit
    // switch hot-swap and RGB/ARGB claims from displayed listing titles, plus GMMK 2
    // editorial copy. Filco "No" and Matcha "no RGB" are explicit negatives.
    // No inference from a related model, replaceable keycaps or generic lighting.
    const listingFeatures = new Map();
    function registerFeatures(hot_swap, rgb, asins) {
        for (const asin of asins.trim().split(/\s+/)) listingFeatures.set(asin, {hot_swap, rgb});
    }
    registerFeatures(true, true, `
        B01MSVHZTT B01NAI2TXC B07VPVFJDD B089GN2KBT B08G4H448Q B08JCVPZPQ B08KGQM8D6 B08M3KPXV5
        B08QV9D8WN B096S17LLZ B098Q6CF65 B098Q6SHS8 B09BVCVTBC B09RLXG4KW B09RYHRD5S B09Y2D5BBR
        B09Y2F7CQ2 B09Y2GGNFN B09Y2GV7LM B09Y2JNTPS B09Y2KY2NV B09YZ3BNYP B0B148M3TC B0B169JSRT
        B0B1TMSGQ4 B0B87N1714 B0BGPZ66VC B0BSNZ37C9 B0BSP3XGQY B0BSP4RDYL B0BTDGXZ9V B0BVVYW6L6
        B0BWZLQFL4 B0BX6B4K6S B0BXW81W3W B0C3GDTYNJ B0C77GZYP6 B0C7KFZ5TL B0C9THQ36P B0C9ZJHQHM
        B0CDWP1D58 B0CDX5XGLK B0CF1Q4WHT B0CHQJK59Y B0CJ4QSX9T B0CJ8Z2FY5 B0CLG95X4G B0CLLHSWRL
        B0CLP634KF B0CNT61VMZ B0CP6J59XB B0CQ4TBV2N B0CQ53BKWT B0CR14G15Q B0CR14LGX6 B0CR165Y3J
        B0CR16KS3F B0CR17L7C4 B0CS68QV83 B0CSXXJLVC B0CSXYG85H B0CSYD3W8W B0CSYGRQ5Q B0CVCFFN7X
        B0CX4SCGT3 B0CYZHC69C B0CZ6SMBR4 B0D14L7VZ6 B0D14N2QZF B0D1G3HPSH B0D2XPQ9KB B0D3F69XSP
        B0D47V71DS B0D4YKXSPD B0D5LKZD3J B0D5PWYM8X B0D62Z6BJY B0D631D7N9 B0D83KCLPR B0D96H4TSK
        B0D9W9KBT3 B0D9Y4NY7F B0DBV65LH9 B0DBZGH5XM B0DDBYZG2M B0DG2SYQKR B0DH27NBTB B0DHV3MG2N
        B0DHW4GW5V B0DHW5D8LM B0DJNYH3X2 B0DK8WN5B7 B0DKN46FXP B0DKNFPVT9 B0DKNLMD9D B0DKNSSKQT
        B0DKNWS8X6 B0DMCXJ9VB B0DP42TFQL B0DPKQZZ5X B0DPWX3WTL B0DRHV9BGN B0DRNHQG82 B0DS7SF7BJ
        B0DSMWJD6M B0DT6CKGT4 B0DTG6KXDB B0DWMX5TXV B0DXZ97PCG B0DXZF4D4S B0DXZPH1GN B0DY17T591
        B0DY1BYPHH B0DY1DXBW4 B0DYHH8ZXC B0DYNTXNYN B0DZMLL649 B0F1C924S2 B0F1CGBP44 B0F1D8Y8G6
        B0F1MWG455 B0F1T7D29Q B0F1XS3JCQ B0F2FC8HSZ B0F2FF1J8K B0F2MNWCB6 B0F3SCQ658 B0F3SH26P9
        B0F43V6CW1 B0F43XFV36 B0F47NZ6DM B0F598Z1QQ B0F5W7VRSQ B0F62XJWMF B0F6376QK8 B0F7RTZ5SS
        B0F8H61968 B0F8PYRDBF B0F93FMYD5 B0F9YFY3BF B0FDKPF9QJ B0FF9WN7R1 B0FFFZ7R2K B0FFG49DGP
        B0FFGSRLR2 B0FGGZK4X7 B0FH6MV5VY B0FKBJ5L2Y B0FLD91DCH B0FLDHKMWX B0FLX6H62D B0FLX7FFY5
        B0FMFBZCVT B0FN3FZX1S B0FP55LLSJ B0FPQ6MTV5 B0FPQ8GRMB B0FQJ3HBBW B0FR54RGQN B0FR55BYWP
        B0FSKC87NC B0FWCG4NDG B0FZSYY892 B0G13JTSY9 B0G13KDQRW B0G13KFDFQ B0G13L834L B0G1M6QL9M
        B0G1Y9TPQN B0G24YWPPM B0G3FRLCXW B0G3FWCFPP B0G3PN1VS4 B0G3PTHM36 B0G492WCX4 B0G4M99132
        B0G4TFGJC3 B0GD7FLJFF B0GGGD5KJR B0GHZ3PHXD B0GJ4WYQ5B B0GJ66LNQQ B0GKCCP1MD B0GKCP6CG1
        B0GKCS2WFP B0GKDM7FRJ B0GL1TWXTF B0GL6Y4MVQ B0GNSBL1H3
    `);
    registerFeatures(null, null, `
        B004VKUSG6 B016MAK38U B07CVDLPJG B07KXS9N69 B07M66R9DG B07MNNC2VJ B07QBPCGY2 B07QBPDWLS
        B07RWDX9TW B07VFK33Q6 B07WS7KSGT B07XVCP7F5 B07YMHGP86 B07ZT7W5FP B086YD9Z2X B0877DQJJR
        B088KRJ28T B089YFHYYS B08B5WHYTT B08CNDQJDN B08LSJ4RHH B08MKSNYJD B08MLJMDNN B08PB61J5F
        B08QRG6X3V B08Z6X4NK3 B08Z7J4KV3 B097BGS36R B098LG3N6R B09DKQWTNC B09JG7KRC7 B09JG81YRT
        B09LJTPXCF B09LJWWX4Y B09LK1P1RD B09LK2Q3HL B09LK3JCHX B09LK63PKB B09RYYLRDQ B09Y36RQF1
        B0B16JFF54 B0B3SB6RSC B0B3Y99WSZ B0B87RCDLZ B0B8FTS1WW B0B8JZ43XX B0B8JZCMJG B0BBV1SSW8
        B0BBV2HY6F B0BBV4625G B0BGKR52NX B0BGKS273R B0BGXZF1MD B0BGYMYPDB B0BHSSZ8NJ B0BLG3G54L
        B0BSNYZ9CH B0BSNZPB6V B0BSP1Y7L4 B0BSP35VRY B0BSP3HV18 B0BVX8YJ37 B0BW25LPV6 B0BW4Q8QC1
        B0BW4QFGYW B0BW4TR6KM B0C7C34Y6F B0CD31TDHZ B0CDJFK7WG B0CG7BWG7J B0CG7FQML2 B0CLH89X2K
        B0CLH96LY4 B0CLHC34YW B0CN1MS518 B0CQ2MSP2B B0CRTQDQ9R B0CT4SP53Y B0CXY7Q7F1 B0CXY7ZKSG
        B0CXY9B7Y5 B0CXYB18QT B0CXYBHG24 B0CYCMKGXZ B0CYCNP4GZ B0CYCPSVN2 B0CZPRDYV2 B0D1DN9GR2
        B0D1G53TZ2 B0D3L31BD1 B0D437TXFM B0D82LCXWP B0D9XGS2CF B0DD4Z4PMG B0DFWSHKHY B0DKHHWJT3
        B0DKNDPKV3 B0DLHK9BDB B0DP2W7BRF B0DT3F35D4 B0DT3HZYVZ B0DT3LPDGP B0DZ28ZGYL B0F1ZW5BGT
        B0F3MKVPPT B0F6N6X2MQ B0F8RCNXDJ B0FBRV9WZX B0FDW2GSDD B0FDW8TNWL B0FG2MWXCJ B0FGXHQR8S
        B0FGXKKG32 B0FGYBW71Y B0FH7QJ6QQ B0FH7V1TRN B0FJRGTFF3 B0FKHNFR8G B0FKHPRZ45 B0FKJBZHTW
        B0FKLTZL13 B0FLVJQ66S B0FMD1DGS8 B0FMD2Z3N2 B0FMK2JP7V B0FPWR96KY B0FQBTRTFY B0FRPGVP9G
        B0FZMMNZ95 B0G3TGDDNW
    `);
    registerFeatures(null, true, `
        B00NATU530 B079HQM71L B079HTZQYV B07G11G2X8 B07KCRTN9Q B07NZX84HB B07QQB9VCV B07SRCSML4
        B07SVJJCP3 B07SWNSXQN B07TGQ7CNF B07W3KPM97 B07W86N3JV B07Z4Z35D3 B07ZGDD6B1 B0891L5SS3
        B08B5WFP9S B08FQTGFT5 B08HMNS8B3 B08HR68MQZ B08HR74WV4 B08LYMDYV9 B08M38ZWPS B08QTXDBJ8
        B08WQX1XS3 B08Y8NKX6Z B08Y8RSC1Q B08YRRLV25 B095ST5TSW B09698GFZJ B098785CL3 B098J8XTLG
        B09963YS4P B09966HJT6 B09DK9CSTQ B09G9SZTZZ B09GTRMJXY B09NVG5JPR B09NVKW45T B09RB7XB8Q
        B09TR4Y91J B09WRSX7JX B09YZ3WTZ8 B09YZ538FY B0B1F47J8W B0B8FR938D B0BBWL8WX7 B0BC8S7229
        B0BDMLY69R B0BV3T6FSV B0BWJPHNMF B0BZ4CZNNZ B0BZWLX9VN B0C5XH23ZK B0C6RK64Z2 B0C8QTMK43
        B0C8QYB8W6 B0CH3MRGK7 B0CJ2Q799Z B0CK43NCL2 B0CMXC46KH B0CMYYKJFN B0CMYYQDST B0CP5SZ2JB
        B0CRKQ1BQ9 B0D1G3NYJJ B0D4NMMFXB B0D4RKYZJ5 B0D7J3T8LH B0D7J5XVXG B0D83TJ5RB B0D8R1GGFS
        B0DB1WY5L9 B0DCVPGB9N B0DCVQBMVP B0DCVSBSQG B0DCZYQ5XL B0DGZLHN8G B0DJNMXZXF B0DJQZ9S92
        B0DM8QFPWG B0DP9V3VBC B0DP9VC6SL B0DP9X3FQT B0DQXVG7B2 B0DT43NNNF B0DZ23N8C2 B0F191HYH2
        B0F2GVF5HC B0FCVB8QNR B0FFJDH7GM B0FGJ6MHCT B0FKVBZ2PD B0FNWWKG4N B0FYDFJGHK B0FYDG91JK
        B0G1SJCCP9 B0G4TZN7NJ B0G5F43GXK B0GMLLY8FK B0GMR9V158
    `);
    registerFeatures(true, null, `
        B08CNBBHQ1 B09GG1ZD6V B09JG8H5R8 B09RYS2BCB B09RYS67W9 B09RYVRTFS B09YV3S2RT B09YZ48RQH
        B09YZ4L8SJ B0B2DMCFZD B0B2DMKFM5 B0B2DMMMG2 B0B2DP88SD B0B2DQHV7Z B0BQJF5G4X B0C49H3BN1
        B0C49KC6P2 B0C49N4MKS B0CF3VGQFL B0CMTR3VJC B0CQ2L9PCB B0CQ2MSKJM B0CWGR5KM9 B0D9NZNLYF
        B0DCGT7P3H B0DCH5GHVR B0DCHKHZNS B0DCHKYNWF B0DCHP3ZSD B0DCHR635V B0DDR3YLQS B0DF2KPGJ3
        B0DGQ4XG27 B0DPZL65J8 B0DQRCRS1G B0DT72GPXF B0F58SM5BT B0FK55ZMXK B0FL19HHYS B0FVDVR1PC
        B0FX4BTD9T B0FY6QGKQM B0GK8ZFLVJ B0GKB2HVGC
    `);
    registerFeatures(true, false, `
        B09RYVRTHC
    `);
    registerFeatures(false, false, `
        B07KFHQX8L B08CGNI2K3
    `);

    function featureValue(value) {
        if (typeof value === 'string') value = value.trim().toLowerCase();
        if ([true, 1, '1', 'true', 'yes'].includes(value)) return true;
        if ([false, 0, '0', 'false', 'no'].includes(value)) return false;
        return null;
    }


    // R2-D2. Exact ASIN overrides for imported listings. A null entry explicitly
    // withdraws a suspect default. Do not infer size from a model number or a
    // switch from a case colour. Use the same fields for search, badges and filters.
    const barebones = new Set('B0FLDHKMWX B09YZ3WTZ8 B09YZ538FY B09963YS4P B01MSVHZTT B09966HJT6 B0DCGT7P3H B0CSYGRQ5Q'.split(' '));
    function specIndex(groups) {
        const index = new Map();
        for (const [value, keys] of groups) {
            for (const key of keys.split(' ')) index.set(key, value);
        }
        return index;
    }
    // Confirmed input modes by listing. Legacy connectivity and port names
    // alone are not evidence. Omitted modes are unverified, not unsupported.
    const connectionModes = specIndex([
        ['Wired', 'B08FQTGFT5 B0C6RK64Z2 B0C8QTMK43 B0F3SH26P9 B0F3SCQ658 B09GTRMJXY B0FCVB8QNR'],
        ['Bluetooth / Logi Bolt', 'B0FMD2Z3N2 B0FMD1DGS8'],
        ['Bluetooth / 2.4 GHz / USB wired', 'B0BDMLY69R B0D9W9KBT3 B0GNSBL1H3'],
        ['Bluetooth / 2.4 GHz / USB-C wired', 'B0D631D7N9 B0D62Z6BJY B0D14L7VZ6 B0DMCXJ9VB B08M3KPXV5 B098Q6CF65 B098Q6SHS8 B0B87N1714 B0BGPZ66VC B0BQJF5G4X B0C9THQ36P B0CDX5XGLK B0CJ2Q799Z B0CLG95X4G B0CLLHSWRL B0CLP634KF B0CMXC46KH B0CMYYKJFN B0CMYYQDST B0CNT61VMZ B0CQ2L9PCB B0CQ2MSKJM B0CQ2MSP2B B0CQ4TBV2N B0CQ53BKWT B0CS68QV83 B0CSXXJLVC B0CSXYG85H B0CSYD3W8W B0CSYGRQ5Q B0CYZHC69C B0CZ6SMBR4 B0D14N2QZF B0D3F69XSP B0D5LKZD3J B0D5PWYM8X B0D83KCLPR B0D9NZNLYF B0D9Y4NY7F B0DCVPGB9N B0DCVQBMVP B0DCVSBSQG B0DD4Z4PMG B0DDBYZG2M B0DGQ4XG27 B0DKN46FXP B0DKNDPKV3 B0DKNFPVT9 B0DKNLMD9D B0DKNSSKQT B0DKNWS8X6 B0DP9V3VBC B0DP9VC6SL B0DP9X3FQT B0DPKQZZ5X B0DRHV9BGN B0DRNHQG82 B0DS7SF7BJ B0DT6CKGT4 B0DT72GPXF B0DXZ97PCG B0DXZF4D4S B0DYHH8ZXC B0DYNTXNYN B0DZ28ZGYL B0DZMLL649 B0F1C924S2 B0F1CGBP44 B0F1T7D29Q B0F5W7VRSQ B0F8H61968 B0F8PYRDBF B0F93FMYD5 B0FF9WN7R1 B0FFFZ7R2K B0FFG49DGP B0FFGSRLR2 B0FH6MV5VY B0FK55ZMXK B0FL19HHYS B0FLD91DCH B0FLX6H62D B0FLX7FFY5 B0FP55LLSJ B0FPQ6MTV5 B0FPQ8GRMB B0FSKC87NC B0FVDVR1PC B0FX4BTD9T B0FY6QGKQM B0FYDFJGHK B0FYDG91JK B0FZSYY892 B0G1M6QL9M B0G1Y9TPQN B0G24YWPPM B0G3PTHM36 B0GGGD5KJR B0GHZ3PHXD B0GJ4WYQ5B B0GKCCP1MD B0GKCP6CG1 B0GKCS2WFP B0GKDM7FRJ B0GL1TWXTF B0GL6Y4MVQ'],
        ['Bluetooth / 2.4 GHz / Wired', 'B08JCVPZPQ B08QV9D8WN B098785CL3 B0B87RCDLZ B0C7KFZ5TL B0CJ8Z2FY5 B0CP5SZ2JB B0CP6J59XB B0CR14G15Q B0CR14LGX6 B0CR165Y3J B0CR16KS3F B0CR17L7C4 B0CRKQ1BQ9 B0D2XPQ9KB B0DBZGH5XM B0DJNYH3X2 B0DK8WN5B7 B0DLHK9BDB B0DP2W7BRF B0DPWX3WTL B0DXZPH1GN B0DY17T591 B0DY1BYPHH B0DY1DXBW4 B0F1XS3JCQ B0FNWWKG4N B0G13JTSY9 B0G13KDQRW B0G13KFDFQ B0G13L834L B0G3FWCFPP B0G492WCX4 B0G4M99132 B0GMR9V158'],
        ['Wired', 'B004VKUSG6 B01NAI2TXC B07XVCP7F5 B086YD9Z2X B088KRJ28T B089GN2KBT B089YFHYYS B08CNBBHQ1 B08CNDQJDN B08G4H448Q B08HR74WV4 B08WQX1XS3 B08Y8NKX6Z B08Y8RSC1Q B08YRRLV25 B097BGS36R B098LG3N6R B09BVCVTBC B09DK9CSTQ B09DKQWTNC B09JG7KRC7 B09JG81YRT B09JG8H5R8 B09TR4Y91J B09YZ3BNYP B0B1F47J8W B0B1TMSGQ4 B0B2DMCFZD B0B2DMKFM5 B0B2DMMMG2 B0B8FR938D B0BBWL8WX7 B0BC8S7229 B0BGXZF1MD B0BGYMYPDB B0BHSSZ8NJ B0BLG3G54L B0BV3T6FSV B0BVVYW6L6 B0BX6B4K6S B0BXW81W3W B0BZ4CZNNZ B0BZWLX9VN B0C3GDTYNJ B0C5XH23ZK B0C9ZJHQHM B0CDWP1D58 B0CF3VGQFL B0CH3MRGK7 B0CLH89X2K B0CLH96LY4 B0CLHC34YW B0CRTQDQ9R B0CT4SP53Y B0CWGR5KM9 B0D1G3HPSH B0D1G3NYJJ B0D1G53TZ2 B0D3L31BD1 B0D4NMMFXB B0D7J5XVXG B0D83TJ5RB B0D96H4TSK B0DCZYQ5XL B0DH27NBTB B0DJNMXZXF B0DP42TFQL B0DPZL65J8 B0DQXVG7B2 B0DSMWJD6M B0DT43NNNF B0DTG6KXDB B0DWMX5TXV B0F191HYH2 B0F1D8Y8G6 B0F1MWG455 B0F1ZW5BGT B0F2FC8HSZ B0F2FF1J8K B0F3MKVPPT B0F43V6CW1 B0F43XFV36 B0F47NZ6DM B0F58SM5BT B0F598Z1QQ B0F62XJWMF B0F6N6X2MQ B0FBRV9WZX B0FDW8TNWL B0FGGZK4X7 B0FGJ6MHCT B0FGXHQR8S B0FGXKKG32 B0FGYBW71Y B0FKBJ5L2Y B0FKHNFR8G B0FKHPRZ45 B0FKJBZHTW B0FLVJQ66S B0FMFBZCVT B0FMK2JP7V B0FQBTRTFY B0G1SJCCP9 B0G3FRLCXW B0G3PN1VS4 B0G4TFGJC3 B0G4TZN7NJ B0G5F43GXK B0GD7FLJFF B0GJ66LNQQ'],
        ['Wireless (mode unspecified)', 'B0B16JFF54 B0CX4SCGT3 B0D7J3T8LH B0DG2SYQKR B0DKHHWJT3 B0F2MNWCB6 B0F6376QK8 B0F7RTZ5SS B0FDKPF9QJ B0FKLTZL13 B0FQJ3HBBW B0FR54RGQN B0FR55BYWP B0FWCG4NDG'],
        ['Bluetooth / Logi Bolt', 'B09LJTPXCF B09LJWWX4Y B09LK1P1RD B09LK2Q3HL B0FZMMNZ95'],
        ['Bluetooth', 'B09LK3JCHX B09LK63PKB B0B3SB6RSC B0B8JZ43XX B0BVX8YJ37 B0BW25LPV6 B0BW4Q8QC1 B0BW4QFGYW B0BW4TR6KM B0CD31TDHZ B0CN1MS518 B0D437TXFM B0D9XGS2CF B0DFWSHKHY B0DHW4GW5V B0DHW5D8LM B0DQRCRS1G B0F8RCNXDJ'],
        ['Bluetooth / LIGHTSPEED / Wired', 'B0D1DN9GR2 B0DB1WY5L9'],
        ['Bluetooth / USB-C wired', 'B07QBPCGY2 B07QBPDWLS B07Z4Z35D3 B07ZT7W5FP B08B5WFP9S B08B5WHYTT B08LSJ4RHH B08MKSNYJD B08MLJMDNN B09GG1ZD6V B09YV3S2RT B0C49H3BN1 B0C49KC6P2 B0C49N4MKS B0CMTR3VJC B0DBV65LH9 B0DM8QFPWG B0DT3F35D4 B0DT3HZYVZ B0DT3LPDGP B0F9YFY3BF B0FG2MWXCJ B0FN3FZX1S'],
        ['Bluetooth / 2.4 GHz', 'B0D4YKXSPD B0DDR3YLQS B0FH7QJ6QQ B0FH7V1TRN B0G3TGDDNW B0GK8ZFLVJ'],
        ['USB-C wired', 'B01MSVHZTT B079HQM71L B079HTZQYV B0GMLLY8FK'],
        ['Bluetooth / Wired', 'B07KFHQX8L B07W3KPM97 B07WS7KSGT B08LYMDYV9 B0B148M3TC B0B2DP88SD B0B2DQHV7Z'],
        ['Bluetooth / USB-C wired', 'B0DJQZ9S92']
    ]);

    const layoutOverrides = specIndex([
        // WIN68 HE: AULA specifies 65%, verified against the 68-key listing photo.
        ["65%", 'B0DT43NNNF'],
        // AK96 key count is known. Neither percentage layout follows from it.
        ['96-key', 'B0FDW8TNWL B0FGYBW71Y'],
        ['96%', 'B09YZ3BNYP B08JCVPZPQ'],
        ["Compact with numpad", 'B0DKNWS8X6 B0DKNSSKQT B0CJ4QSX9T B0F8PYRDBF B0DKN46FXP B0F93FMYD5 B0DS7SF7BJ'],
        ["Compact with numpad", 'B0G4TFGJC3 B0GL6Y4MVQ'],
        ["Full Size", 'B0CLH89X2K B0CLHC34YW B0CLH96LY4 B0CH3MRGK7 B09LK1P1RD B09LK2Q3HL B0CDWP1D58'],
        ["Full Size", 'B0DJNMXZXF B08WQX1XS3 B08G4H448Q B0F7RTZ5SS B0FDKPF9QJ B0BXW81W3W B07KCRTN9Q'],
        ["Full Size", 'B09DK9CSTQ B0BSNYZ9CH B0CSYGRQ5Q B0DCH5GHVR B08YRRLV25 B0BV3T6FSV B0B8FR938D'],
        ["Full Size", 'B0DCHKYNWF B0DCHR635V B0DCGT7P3H B0G13JTSY9 B0D631D7N9 B0FG2MWXCJ'],
        ["Full Size", 'B08Z6X4NK3 B086YD9Z2X B0C5XH23ZK B01NAI2TXC B0DK8WN5B7 B0FKBJ5L2Y B0CS68QV83'],
        ["Full Size", 'B00NATU530 B0CSXYG85H B0G3TGDDNW B0FR55BYWP'],
        ["75%", 'B0DCVQBMVP B0DCVPGB9N B0D4YKXSPD B0DM8QFPWG B08LSJ4RHH B0DGQ4XG27 B0DCVSBSQG'],
        ["75%", 'B0GK8ZFLVJ B0CF1Q4WHT B0DJNYH3X2 B0FLD91DCH B0CVCFFN7X B0FLDHKMWX B0CLG95X4G'],
        ["75%", 'B08M3KPXV5 B0D83KCLPR B0F1C924S2 B0CYZHC69C B0D14N2QZF B0F1T7D29Q B0DCHKHZNS'],
        ["75%", 'B09963YS4P B09WRSX7JX B0DCHP3ZSD B0DDR3YLQS B0D96H4TSK B0F9YFY3BF B09YV3S2RT'],
        ["75%", 'B07QBPDWLS B09GG1ZD6V B0G4M99132 B0FN3FZX1S B0DZMLL649 B0CMYYKJFN B0CMXC46KH'],
        ["75%", 'B0CMYYQDST B0D5PWYM8X B0FFFZ7R2K B0FFGSRLR2 B0C9ZJHQHM B0FMK2JP7V B0CDX5XGLK'],
        ["75%", 'B0C3GDTYNJ B0BGPZ66VC B098Q6SHS8 B098Q6CF65 B0GL1TWXTF B0GHZ3PHXD B0GJ4WYQ5B'],
        ["75%", 'B0FLX7FFY5 B0FPQ8GRMB B0FPQ6MTV5 B0FF9WN7R1 B0G3PTHM36 B0FBRV9WZX B0DBV65LH9'],
        ["75%", 'B07Z4Z35D3 B0G24YWPPM B0FY6QGKQM B0C9THQ36P B0CWGR5KM9'],
        ["65%", 'B07ZT7W5FP B0D3L31BD1 B0CRTQDQ9R B0BZ4CZNNZ B0BC8S7229 B0BX6B4K6S B0DDBYZG2M'],
        ["65%", 'B09NVKW45T B09NVG5JPR B0B1F47J8W B0D2XPQ9KB B09RLXG4KW B09YZ48RQH B09YZ3WTZ8'],
        ["65%", 'B09YZ538FY B09RB7XB8Q B0CT4SP53Y B0F6N6X2MQ B0CJ8Z2FY5 B0BSP3XGQY'],
        ["60%", 'B0D8R1GGFS B0BWJPHNMF B07W3KPM97 B0DSMWJD6M B0FX4BTD9T B0DTG6KXDB B0BSP4RDYL'],
        ["60%", 'B09Y2D5BBR B09Y2JNTPS B08KGQM8D6 B0FQBTRTFY B0DH27NBTB B08QV9D8WN B0FJRGTFF3'],
        ["60%", 'B0BVVYW6L6 B0D1G3HPSH B0C77GZYP6 B0F598Z1QQ B0B1TMSGQ4 B0CHQJK59Y B0F2GVF5HC'],
        ["60%", 'B0FFJDH7GM B0FL19HHYS B0DP9V3VBC B0FMFBZCVT B0DP9VC6SL B089GN2KBT B0F62XJWMF'],
        ["60%", 'B095ST5TSW B0B148M3TC B0DRHV9BGN B096S17LLZ B0CP5SZ2JB B0DP9X3FQT'],
        ["96%", 'B0C7KFZ5TL B0G1Y9TPQN B0F1CGBP44 B0CLLHSWRL B0D9NZNLYF B0CQ4TBV2N B0D5LKZD3J'],
        ["96%", 'B0GGGD5KJR B0CX4SCGT3 B0CRKQ1BQ9 B0DWMX5TXV B07WS7KSGT B0FSKC87NC B0CQ2L9PCB'],
        ["96%", 'B0CQ2MSKJM B0C49N4MKS B0C49KC6P2 B0CMTR3VJC B0F6376QK8 B08LYMDYV9 B0C49H3BN1'],
        ["96%", 'B0CR17L7C4'],
        ["98%", 'B0FPWR96KY B0D9Y4NY7F B0B87N1714'],
        ["99%", 'B0GMR9V158'],
        ["68-key", 'B0DPZL65J8 B0BGXZF1MD B0G1SJCCP9 B0BGYMYPDB B0BHSSZ8NJ'],
        ["95-key", 'B0DKHHWJT3'],
        ["97-key", 'B0BQJF5G4X'],
        ["98-key", 'B0DT6CKGT4 B0FLVJQ66S B0CZ6SMBR4 B0B87RCDLZ B0DG2SYQKR'],
        ["100-key", 'B0CJ2Q799Z'],
        ["TKL", 'B079HQM71L B0DF2KPGJ3 B079HTZQYV B0DLHK9BDB B09RYVRTFS B0BSNZ37C9 B09Y2F7CQ2'],
        ["TKL", 'B01MSVHZTT B0D83TJ5RB B0D7J5XVXG B0DY1BYPHH B0DY17T591 B0DY1DXBW4 B08B5WHYTT'],
        ["TKL", 'B08B5WFP9S B0F43V6CW1 B0DT3F35D4 B0DYHH8ZXC B0BVX8YJ37 B08Z7J4KV3 B07QQB9VCV'],
        ["TKL", 'B098J8XTLG B09698GFZJ B016MAK38U B0BTDGXZ9V B09Y2KY2NV B08HMNS8B3'],
        ["Compact", 'B0877DQJJR B09LK3JCHX B09LJTPXCF B07W86N3JV B09LK63PKB B0CN1MS518 B0891L5SS3'],
        ["Detachable numpad", 'B0F3SH26P9 B0F3SCQ658'],
        [null, 'B09DKQWTNC B0DD4Z4PMG B0BZWLX9VN B09G9SZTZZ B09RYS67W9 B08FQTGFT5 B07NZX84HB'],
        [null, 'B08M38ZWPS B0C8QYB8W6 B08QTXDBJ8 B0C6RK64Z2 B0D4NMMFXB B0C8QTMK43 B0CK43NCL2'],
        [null, 'B07G11G2X8 B07VPVFJDD B0CF3VGQFL B098785CL3 B0G1M6QL9M B07ZGDD6B1 B09Y2GV7LM'],
        [null, 'B0F3MKVPPT B0DRNHQG82'],
    ]);
    const switchOverrides = specIndex([
        // Sound descriptors are not switch types. Meidosa sources disagree.
        ['Linear Red', 'B0FDW8TNWL'],
        [null, 'B0FGYBW71Y'],
        [null, 'B0D2XPQ9KB B0CJ4QSX9T B07M66R9DG B0F5W7VRSQ B0DPWX3WTL B0DKN46FXP B0F1T7D29Q'],
        [null, 'B0D9NZNLYF B0D5LKZD3J B0DZ28ZGYL B0DCHKYNWF B0DCHKHZNS B0DCHR635V B0DCHP3ZSD'],
        [null, 'B0877DQJJR B0DDR3YLQS B0D96H4TSK B0DM8QFPWG B07QQB9VCV B098J8XTLG B0F58SM5BT'],
        [null, 'B0D5PWYM8X B0DBZGH5XM B0C9ZJHQHM B0FPWR96KY B0F598Z1QQ B07G11G2X8 B0DJNMXZXF'],
        [null, 'B0GL1TWXTF B0GHZ3PHXD B0FPQ8GRMB B0FPQ6MTV5 B0G1M6QL9M B0G24YWPPM B0FR55BYWP'],
        [null, 'B0C9THQ36P'],
        ["Rosewood", 'B0DJNYH3X2'],
        ["Piano", 'B0DKNWS8X6'],
        ["Kailh Ice Cream Pink", 'B0DKNSSKQT'],
        ["Creamy Blue", 'B0CVCFFN7X'],
        ["Gateron Red", 'B07W3KPM97 B0CR165Y3J'],
        ["ROG NX Snow Linear", 'B0C7KFZ5TL B0CP6J59XB'],
        ["Linear", 'B0G1Y9TPQN B0D83KCLPR B0F1CGBP44 B0F8PYRDBF B0CLLHSWRL B0CQ4TBV2N B0DTG6KXDB'],
        ["Linear", 'B09YZ48RQH B09YZ3BNYP B09LK2Q3HL B0F93FMYD5 B0DDBYZG2M B0DK8WN5B7 B0FKBJ5L2Y'],
        ["Linear", 'B0DG2SYQKR B0DWMX5TXV B0G3PTHM36 B0GGGD5KJR B0DKNFPVT9 B0CLP634KF B0CX4SCGT3'],
        ["Linear", 'B0DKNLMD9D B0DKHHWJT3'],
        ["Reaper", 'B0F1C924S2 B0D14N2QZF B0CQ53BKWT'],
        ["Greywood", 'B0CYZHC69C'],
        ["Linear Silent Red", 'B0CLH89X2K B0BSP1Y7L4 B0BSNZPB6V B0F3MKVPPT'],
        ["Cross Linear Viola", 'B0BZWLX9VN'],
        ["MX Low Profile Speed", 'B09G9SZTZZ'],
        ["MLX Red Linear", 'B0CH3MRGK7'],
        ["Fox", 'B09WRSX7JX'],
        ["Banana", 'B0F9YFY3BF'],
        ["Silk POM Banana", 'B0G13JTSY9'],
        ["Super Banana", 'B0D631D7N9 B0F47NZ6DM B0DJQZ9S92'],
        ["Milk POM", 'B0FG2MWXCJ'],
        ["Optical Red", 'B09YV3S2RT'],
        ["Super Switch", 'B07QBPDWLS'],
        ["Optical Brown", 'B09GG1ZD6V B0FN3FZX1S'],
        ["Tactile", 'B08Z7J4KV3 B08Z6X4NK3'],
        ["Tactile Quiet", 'B09LK3JCHX B09LK1P1RD'],
        ["Clicky", 'B09LJTPXCF'],
        ["Blush Nano", 'B0DZMLL649 B0FFFZ7R2K B0FFG49DGP'],
        ["Red Nano", 'B0FFGSRLR2'],
        ["Gateron Aloe", 'B0CMYYKJFN'],
        ["Gateron Moss", 'B0DGQ4XG27'],
        ["Clicky Green", 'B08FQTGFT5 B07NZX84HB B08M38ZWPS B0C6RK64Z2 B0C8QTMK43 B0CK43NCL2'],
        ["Linear Yellow", 'B09698GFZJ B0C8QYB8W6 B0CF1Q4WHT B0BGPZ66VC'],
        ["Linear Optical", 'B0F2GVF5HC B0FFJDH7GM'],
        ["Analog Optical", 'B08QTXDBJ8 B0CG7BWG7J B0CG7FQML2'],
        ["Tactile Orange", 'B0D4NMMFXB'],
        ["Cream", 'B0FL19HHYS'],
        ["Linear Dream", 'B0FBRV9WZX'],
        ["Hybrid Blue", 'B07ZGDD6B1'],
        ["Blueberry", 'B0FMFBZCVT'],
        ["Magnetic/Hall Effect", 'B0DXZ97PCG B0F62XJWMF B0DSMWJD6M B0FX4BTD9T B0FQBTRTFY B0D83TJ5RB B0DCVQBMVP'],
        ["Magnetic/Hall Effect", 'B0DY1BYPHH B0DY17T591 B0DCVPGB9N B0DY1DXBW4 B0D4YKXSPD B0G1SJCCP9'],
        ["Linear Red", 'B0F1ZW5BGT B089GN2KBT B0F43XFV36 B0D62Z6BJY B0CXY7Q7F1 B08G4H448Q B0B2DQHV7Z'],
        ["Linear Red", 'B0DYNTXNYN B09JG8H5R8 B0G3FWCFPP B0CMTR3VJC B07QBPCGY2 B08Y8RSC1Q B08Y8NKX6Z'],
        ["Linear Red", 'B0BSP35VRY B0BXW81W3W B0FLVJQ66S B09Y2GGNFN B0BSP3HV18 B07KCRTN9Q B09BVCVTBC'],
        ["Linear Red", 'B09JG81YRT B08MLJMDNN B0FYDFJGHK B0BBV2HY6F B0BGKR52NX B07SWNSXQN B07TGQ7CNF'],
        ["Linear Red", 'B0CZ6SMBR4 B0CLG95X4G B0BV3T6FSV B09Y2D5BBR B0BSNZ37C9 B09RB7XB8Q B0DH27NBTB'],
        ["Linear Red", 'B0DYHH8ZXC B0BVX8YJ37 B086YD9Z2X B0DPZL65J8 B08QV9D8WN B0BVVYW6L6 B0D1G3HPSH'],
        ["Linear Red", 'B0C77GZYP6 B0D3L31BD1 B0CT4SP53Y B0BGXZF1MD B0CRTQDQ9R B0B1TMSGQ4 B0BZ4CZNNZ'],
        ["Linear Red", 'B0BC8S7229 B0BX6B4K6S B0C5XH23ZK B0CDX5XGLK B0CDWP1D58 B016MAK38U B0CF3VGQFL'],
        ["Linear Red", 'B0CS68QV83 B098785CL3 B098Q6SHS8 B0DP9V3VBC B0DBV65LH9 B0B1F47J8W B095ST5TSW'],
        ["Linear Red", 'B0B148M3TC B0G3TGDDNW B0CP5SZ2JB'],
        ["GL Red Linear", 'B0DB1WY5L9'],
        ["Outemu Red", 'B079HQM71L'],
        ["Flamingo", 'B0BQJF5G4X'],
        ["Silent Tactile", 'B0F3SH26P9'],
        ["Lime Magnetic", 'B0GD7FLJFF'],
        ["Silent Linear", 'B0F3SCQ658'],
        ["Wine Red", 'B0GKDM7FRJ B0GKCCP1MD'],
        ["Jupiter Banana", 'B0CR14G15Q'],
        ["Silk POM Red", 'B0G13KFDFQ'],
        ["Wisteria Linear", 'B0FK55ZMXK'],
        ["Linear HyperX Red", 'B07W86N3JV B0891L5SS3'],
        ["Mint Mambo", 'B0FDKPF9QJ'],
        ["Silent K Pro Red", 'B0DT3LPDGP B0DT3HZYVZ'],
        ["K Pro Banana", 'B0C49KC6P2 B0C49H3BN1'],
        ["Baby", 'B0GKCS2WFP B0GKCP6CG1'],
        ["Jupiter Red", 'B0CR16KS3F'],
        ["Specter Linear", 'B0DP2W7BRF'],
        ["OPX", 'B08HR74WV4'],
        ["Silent", 'B0FWCG4NDG'],
        ["Cocoa Cream V2", 'B0DT72GPXF B0D9Y4NY7F'],
        ["Blush", 'B0FP55LLSJ'],
        ["MX2A Red", 'B0DHW4GW5V'],
        ["Milk V2", 'B0FLX6H62D'],
        ["Cherry MX Low Profile Red", 'B07MNNC2VJ'],
        ["MX Speed", 'B09GTRMJXY'],
        ["MLX", 'B0GNSBL1H3'],
        ["Clicky Blue", 'B00NATU530 B09DKQWTNC B0C3GDTYNJ B0BGYMYPDB B0DP9VC6SL B0BHSSZ8NJ B0DP9X3FQT'],
        ["Candy", 'B0FY6QGKQM'],
        ["Tactile Brown", 'B0BTDGXZ9V B09Y2KY2NV B08M3KPXV5 B0DLHK9BDB B0CLHC34YW B0B8FR938D B09RYVRTHC'],
        ["Tactile Brown", 'B08KGQM8D6 B08B5WHYTT B08LSJ4RHH B08B5WFP9S B0G4M99132 B0F43V6CW1 B0CMXC46KH'],
        ["Tactile Brown", 'B0CMYYQDST B0CRKQ1BQ9 B0F6N6X2MQ B01NAI2TXC B07VPVFJDD B098Q6CF65 B0CSXYG85H'],
        ["Tactile Brown", 'B07Z4Z35D3 B0B87N1714'],
        ["Gateron Kangaroo", 'B0BSP3XGQY'],
        ["Cherry MX Silver", 'B09Y2GV7LM'],
        ["Tactile Aqua", 'B08HMNS8B3'],
        ["Gateron Zero", 'B0DRHV9BGN'],
        ["Gateron Optical Yellow", 'B096S17LLZ'],
        ["Linear Pink", 'B0DRNHQG82'],
        ["Silver", 'B0CWGR5KM9'],
    ]);

    function specText(value) {
        if (typeof value !== 'string') return null;
        const label = value.trim();
        return /^(?:other|unknown|undefined|null|n\/a|[-—])?$/i.test(label) ? null : label;
    }

    // Drop contradictory layout words from display copy only. Keep the original feeds.
    function layoutText(value, layout) {
        if (!value || !layout) return value;
        if (layout === '75%' || layout === '65%') {
            value = value.replace(/(?:Compact |Tenkeyless )?TKL Size \((?:65|75)%\), |TKL Size, |(?:Tenkeyless )?TKL | TKL(?=,)/gi, '')
                .replace(/\b60(?:%| Percent) |Full Size /gi, '');
        }
        if (layout === '68-key') value = value.replace(/60% /g, '');
        if (layout === '98%') value = value.replace(/Full Size /gi, '');
        return value;
    }

    function applySpecs(result, key, conflict) {
        const kit = !conflict && (barebones.has(key) ||
            /\b(?:bare[ -]?bones?|frame only)\b/i.test(result.name || ''));
        const layout = layoutOverrides.has(key) ? layoutOverrides.get(key) : specText(result.layout);
        const type = switchOverrides.has(key) ? switchOverrides.get(key) :
            specText(result.switch_type) || specText(result.switch);
        result.connectivity = conflict ? null : connectionModes.get(key) || null;
        result.hasWireless = result.connectivity === null ? null :
            /Bluetooth|2\.4 GHz|Wireless/.test(result.connectivity);
        result.barebones = kit;
        result.layout = conflict ? null : layout;
        result.switch_type = kit || conflict ? null : type;
        result.switch = result.switch_type;
        if (layoutOverrides.has(key) || ['B09YZ48RQH','B09YZ3WTZ8','B09YZ538FY','B09963YS4P','B09WRSX7JX','B09966HJT6','B0DDR3YLQS','B0C3GDTYNJ','B0CP6J59XB'].includes(key)) {
            result.name = layoutText(result.name, result.layout);
            result.tagline = layoutText(result.tagline, result.layout);
        }
        if (kit) {
            result.tagline = 'Barebones kit — switches not included.';
            result.description = [result.tagline];
        }
    }

    function matchesLayout(pro, layout) {
        if (/^(?:Compact TKL Layout|TKL)$/i.test(pro)) return layout === 'TKL' || layout === '80%';
        if (/^Full Size(?: with Numpad)?$/i.test(pro)) return layout === 'Full Size';
        if (/^Compact Layout$/i.test(pro)) return !!layout && layout !== 'Full Size';
        return true;
    }

    // R2-D3: retain condition from the longer same-ASIN title. Drop broken
    // trailing fragments without inferring missing words or variants.
    const catalogTitles = Object.freeze({
        "B0B169JSRT": "SteelSeries Apex 9 TKL – Hot-Swappable Tenkeyless Gaming Keyboard – Optical Switches – RGB Customization – Aluminum Alloy Frame – Double Shot PBT Keycaps",
        "B0DT43NNNF": "AULA WIN68 HE 65% Wired Gaming Keyboard, 68 Keys, Hall Effect Magnetic Switches, Dedicated Arrow Keys, RGB, Black",
        // R2-E3: omit unsupported layout and sound claims from search terms.
        "B0FDW8TNWL": "GEEZER AK96 96-Key Wired Mechanical Gaming Keyboard – Pre-Lubed Red Switches, LED Backlighting, Volume Knob for PC, Mac and Windows",
        "B0FGYBW71Y": "Meidosa AK96 96-Key Wired Mechanical Gaming Keyboard – LED Backlighting, Volume Knob for PC, Mac and Windows (Grey)",
        // R2-E2: full same-ASIN names from the search catalog, plus reviewed display edits.
        "B00NATU530": "i-rocks K71M RGB Mechanical Gaming Keyboard with Media Control Knob, Switches (Blue), 107 Keys w/Full NKRO, PBT Keycaps, Multimedia Hotkeys, Detachable USB-C Cable and Onboard Storage, Black",
        "B016MAK38U": "Redragon K552 Mechanical Gaming Keyboard, 87-Key Compact, LED Gaming Keyboard with Red Switches, Anti-Ghosting, Metal Frame for PC Gaming & Typing, Beginner-Friendly (Black)",
        "B01MSVHZTT": "Glorious Custom Gaming Keyboard - GMMK 85% Percent TKL Barebone - USB C Wired Mechanical Keyboard Kit - RGB Hot Swappable Switches & Keycaps - Black Metal Top Plate",
        "B01NAI2TXC": "Redragon K556 RGB LED Backlit Wired Mechanical Gaming Keyboard, 104 Keys Hot-Swap Mechanical Keyboard w/Aluminum Base, Upgraded Socket and Noise Absorbing Foams, Soft Tactile Brown Switch",
        "B07QBPDWLS": "K2 75% Layout Bluetooth Wireless Mechanical Keyboard Super Switch/White LED Backlit/USB C/Anti Ghosting/N-Key Rollover, 84 Keys Gaming Keyboard for Mac Windows-Version 2",
        "B07VPVFJDD": "K580 VATA RGB LED Backlit Mechanical Gaming Keyboard with Macro Keys & Dedicated Media Controls, Hot-Swappable Socket, Onboard Macro Recording (Brown Switches)",
        "B07W3KPM97": "Mechanical Gaming Keyboard 60% True RGB Backlit - Wired/Wireless Bluetooth 5.0 PBT Type-c Up to 8 Hours Extended Battery Life, Full Keys Programmable (Gateron Red, Black)",
        "B07W86N3JV": "HyperX Alloy Origins - Mechanical Gaming Keyboard, Software-Controlled Light & Macro Customization, Compact Form Factor, RGB LED Backlit - Linear HyperX Red Switch (Black)",
        "B07Z4Z35D3": "K2 Wireless Mechanical Keyboard, 75% Layout 84 Key Bluetooth/USB-C Wired Compact RGB Backlit Anti Ghosting/N-Key Rollover, Gateron G Pro Brown Switch Aluminum Frame for Mac Windows, Version 2",
        "B07ZGDD6B1": "SteelSeries USB Apex 5 Hybrid Mechanical Gaming Keyboard – Per-Key RGB Illumination – Aircraft Grade Aluminum Alloy Frame – OLED Smart Display (Hybrid Blue Switch)",
        "B086YD9Z2X": "K845 Mechanical Illuminated Keyboard, Mechanical Switches, Strong Adjustable Tilt Legs, Full Size, Aluminum Top Case, 104 Keys, USB Corded, Windows (TTC Red Switches)",
        "B089GN2KBT": "RK ROYAL KLUDGE RK61 60% Gaming Keyboard, Wired RGB Mechanical Keyboard with No-Conflict 61 Keys, Hot Swappable PC Game Keyboards for Windows Mac, Quiet Red Switch-White",
        "B08B5WFP9S": "K8 Tenkeyless Wireless Mechanical Keyboard for Mac, RGB Backlight, Bluetooth, Multitasking, Type-C Wired Gaming Keyboard for Windows with Gateron G Pro Brown Switch",
        "B08B5WHYTT": "K8 Tenkeyless Wireless Mechanical Keyboard for Mac, White Backlight, Bluetooth, Multitasking, Type-C Wired Gaming Keyboard for Windows with Brown Switch",
        "B08FQTGFT5": "BlackWidow V3 Mechanical Gaming Keyboard: Green Mechanical Switches - Tactile & Clicky - Chroma RGB Lighting - Compact Form Factor - Programmable Macro Functionality - Quartz",
        "B08HR68MQZ": "Corsair K100 RGB Mechanical Gaming Keyboard - Cherry MX Speed RGB Silver Keyswitches - PBT Double-Shot Keycaps - Elgato Stream Deck and iCUE Compatible - QWERTY NA Layout - Black",
        "B08JCVPZPQ": "RK Royal Kludge RK100 96% Wireless Mechanical Keyboard – 100 Keys, Bluetooth 5.1 / 2.4G / Wired, RGB, Hot-Swappable Brown Switches, Carbon",
        "B08LSJ4RHH": "K3 Version 2, 84 Keys Ultra-Slim Wireless Bluetooth/USB Wired Mechanical Keyboard with White LED Backlit, Low-Profile Keychron Mechanical Brown Switch Compatible with Mac Windows",
        "B08QTXDBJ8": "Huntsman V2 Analog Gaming Keyboard: Adjustable Actuation via Analog Optical Switches - Rapid Trigger Mode - Chroma RGB Lighting - Magnetic Wrist Rest - Dedicated Media Keys & Dial - Black",
        "B08QV9D8WN": "Newmen GM610 60% Wireless Mechanical Keyboard,Wired/Bluetooth/2.4G RGB Backlit,61 Anti-Ghosting Keys,Programmable,Hot-Swappable Gaming Keyboard,for PC Windows Mac Laptop Computer(Linear Red Switch)",
        "B08Z6X4NK3": "Logitech G413 SE Full-Size Mechanical Gaming Keyboard - Backlit Keyboard with Tactile Mechanical Switches, Anti-Ghosting, Compatible with Windows, macOS - Black Aluminum",
        "B08Z7J4KV3": "Logitech G413 TKL SE Mechanical Gaming Keyboard - Compact Backlit Keyboard with Tactile Mechanical Switches, Anti-Ghosting, Compatible with Windows, macOS - Black Aluminum",
        "B09698GFZJ": "BlackWidow V3 TKL Mechanical Gaming Keyboard: Yellow Mechanical Switches Linear & Silent - Chroma RGB - Compact Form Factor - Programmable Macros Snap Tap",
        "B096S17LLZ": "GTSP Gk61 SK61 60% Mechanical Keyboard, Custom Hot Swappable 60 Percent Gaming Keyboard with RGB Backlit, NKRO, Water-Resistant, Type-C Cable for Win/PC/Mac (Gateron Optical Yellow, Milan)",
        "B098785CL3": "K618 PRO 3-Mode Wireless RGB Mechanical Keyboard, BT/2.4Ghz/Wired Low Profile Win/Mac Gaming Keyboard w/Ultra-Thin Design, Dedicated Media Control & Linear Red Switch",
        "B098J8XTLG": "PRO Mechanical Gaming Keyboard - Ultra-Portable Tenkeyless Design, Detachable USB Cable, LIGHTSYNC RGB Backlit Keys, Official League of Legends Edition",
        "B098Q6SHS8": "RK84 Wireless RGB 75% Triple Mode BT5.0/2.4G/USB-C Hot Swappable Mechanical Keyboard, 84 Keys Wireless Gaming Keyboard w/High-Capacity Battery, Quiet Red Switch",
        "B09963YS4P": "Gaming GMMK PRO 75% Barebones Black (Frame Only) - Modular Mechanical Gaming Keyboard, 3.3lb Frame, RGB, Fully Customisable, 5-Pin Switch Support",
        "B09DKQWTNC": "AULA F2088 Typewriter Style Mechanical Gaming Keyboard Wired,Blue Switches,Rainbow LED Backlit,Removable Wrist Rest,Media Control Knob,Retro Punk Round Keycaps,USB Wired Computer Keyboard",
        "B09GG1ZD6V": "K3 75% Layout 84-Key Ultra-Slim Hot-Swappable Wireless Bluetooth Mechanical Keyboard with Low-Profile Keychron Optical Brown Switch/White LED Backlight/USB Wired for Mac Windows-Version 2",
        "B09LK1P1RD": "Logitech MX Mechanical Wireless Illuminated Performance Keyboard, Tactile Quiet Switches, Backlit Keys, Bluetooth, USB-C, macOS, Windows, Linux, iOS, Android, Metal, ‎Graphite",
        "B09LK3JCHX": "MX Mechanical Mini for Mac Wireless Illuminated Keyboard, Low-Profile Performance Switches, Tactile Quiet Keys, Backlit, Bluetooth, USB-C, Apple, iPad - Space Grey",
        "B09RB7XB8Q": "Alloy Origins 65 - Mechanical Gaming Keyboard – Compact 65% Form Factor - Linear Red Switch - Double Shot PBT Keycaps - RGB LED Backlit - NGENUITY Software Compatible,Black",
        "B09RLXG4KW": "One 3 SF Daybreak 65% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry MX Silent Red Switches, High-Density PBT Tripleshot Keycaps, RGB, US",
        "B09RYVRTHC": "One 3 Matcha 100% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry MX Brown Switches, High-Density PBT Tripleshot Keycaps, no RGB, US",
        "B09TR4Y91J": "RisoPhy Mechanical Gaming Keyboard, RGB 104 Keys Ultra-Slim LED Backlit USB Wired Keyboard",
        "B09WRSX7JX": "Gaming GMMK PRO 75% - Modular Mechanical Gaming Keyboard, 1.5kg Frame, Fox Switches, Fully Customizable, Coiled Cable, Wrist Rest, White PBT Keycaps, RGB, QWERTY - Black",
        "B09Y2D5BBR": "One 3 Mini 60% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry MX Red Switches, High-Density PBT Tripleshot Keycaps, RGB, US, Black",
        "B09Y2JNTPS": "One 3 White 60% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry Speed Silver Switches, High-Density PBT Doubleshot Keycaps, RGB, US, White",
        "B09YV3S2RT": "K3 Version 2, 75% Layout 84 Keys Ultra-Slim Wireless Bluetooth/USB Wired Mechanical Keyboard with White Backlit, Hot-Swappable Low-Profile Keychron Optical Red Switch for Mac Windows",
        "B09YZ3BNYP": "Glorious GMMK 2 96% Wired Mechanical Keyboard – Hot-Swappable Linear Switches, Double Shot Keycaps, RGB, Black",
        "B09YZ3WTZ8": "Gaming GMMK 2 Compact 65% Barebones (Frame Only) - Mechanical Gaming Keyboard Frame, Aluminium, Customisable, Per Key RGB, American QWERTY Layout - Black",
        "B09YZ48RQH": "Gaming GMMK 2 - Mechanical Keyboard - Custom 65% Keyboard - Compact -Hotswap w/Cherry Mx Style Switches - Incl. Double Shot Keycaps & Linear Switches - PC Gaming Setup Accessories",
        "B09YZ538FY": "Gaming GMMK 2 Compact 65% Barebones (Frame Only) - Mechanical Gaming Keyboard Frame, Aluminium, Customisable, Per Key RGB, American QWERTY Layout - White",
        "B0B148M3TC": "surmen GT61 60% Mechanical Gaming Keyboard 60 Percent RGB Backlit Hot-Swappable Wireless/Wired Compact Mini Keyboard Bluetooth 5.0 Keyboards Programmable/N-Key Rollover (Red Switch, Sun)",
        "B0B1TMSGQ4": "iLovBee i61 Mechanical Keyboard 60 Percent, Wired RGB Gaming Keyboard, 61 Keys Compact Mini Custom Keyboards for PC/Mac Gamer, Hot Swappable Linear Red Switch, Grey and White",
        "B0B87N1714": "RK98 Wireless Mechanical Keyboard, 100 Keys 98% Layout with Custom Switches Hot Swappable, Tri-Mode BT5.1/2.4G/USB-C Gaming Keyboard with Numpad RGB, Brown Switch",
        "B0BC8S7229": "Owpkeenthy Wired 65% Percent Mechanical Gaming Keyboard Creamy Keycaps with Red Switch Ultra Compact RGB Cute Green Gaming Keyboard N-Key Rollover for PC Gamer (Matcha/68 Red Switch)",
        "B0BGPZ66VC": "RK84 RGB Limited Ed, 75% Triple Mode BT5.0/2.4G/USB-C Hot Swappable Mechanical Keyboard, 84 Keys Wireless Gaming Keyboard, RK Yellow Switch, Macchiato White",
        "B0BGXZF1MD": "DIERYA T68SE Gaming Mechanical Keyboard,Ultra Compact Mini 68 Key with Red Switches Wired Keyboard,Anti-Ghosting Keys, for Windows Laptops and PC Gamers,White",
        "B0BHSSZ8NJ": "TMKB T68SE Gaming Keyboard, Mechanical Keyboard, LED Backlit Ultra-Compact 68 Keys Wired Mini Keyboard with Separate Arrow/Control Keys for Windows Laptop PC Gamer Typist with Blue Switch-White",
        "B0BSNZ37C9": "One 3 TKL Aura 80% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry MX Red Switches, High-Density PBT Tripleshot Keycaps, RGB, US, Black",
        "B0BSP3XGQY": "One 3 SF Aura 65% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Gateron Kangaroo Switches, High-Density PBT Tripleshot Keycaps, RGB, US, White",
        "B0BSP4RDYL": "One 3 Aura 60% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry MX Silent Red Switches, High-Density PBT Doubleshot Keycaps, RGB, US, Aura White",
        "B0BVVYW6L6": "Womier 60% Percent Keyboard,WK61 V2 Mechanical RGB Wired Gaming Keyboard,Hot-Swappable Creamy Key Board with PBT Keycaps,Linear Red Switch for Windows/MAC (Blue)",
        "B0BX6B4K6S": "Redragon K631 Gery 65% Wired RGB Gaming Keyboard, 68 Keys Compact Mechanical Keyboard w/100% Hot-Swap Socket, Free-Mod Plate Mounted PCB & Dedicated Arrow Keys, Quiet Red Switch",
        "B0BZ4CZNNZ": "Owpkeenthy Portable 65% Percent Mechanical Gaming Keyboard, Mini Wired Ultra Compact RGB 68 Keys Office Keyboard with Red Switch Backlit for PC/PS5/XBOX(Dark/ 68 Red Switch)",
        "B0C5XH23ZK": "Mechanical Gaming Keyboard with Red Switches, Wired Keyboard Mechanical with RGB Backlit, Fully Progammable, Durable Aluminum Frame, Anti-Ghosting for PC Windows Mac, K565, Black",
        "B0C6RK64Z2": "BlackWidow V4 Mechanical Gaming Keyboard: Green Switches Tactile & Clicky - Chroma RGB - 6 Macro Keys - Magnetic Wrist Rest - Doubleshot ABS Keycaps - Roller & Media Keys - Snap Tap",
        "B0C77GZYP6": "Geeky GK61 60% | Hot Swappable Mechanical Gaming Keyboard | 61 Keys Multi Color RGB LED Backlit for PC/Mac Gamer | ANSI US American Layout (Blue, Mechanical Red)",
        "B0C7KFZ5TL": "ASUS ROG Strix Scope II 96 Wireless Mechanical Gaming Keyboard – 96%, Tri-Mode Connectivity, Hot Swappable Pre-lubed ROG NX Snow Linear Switches, PBT Keycaps, RGB, PC/Mac Support-Black",
        "B0C8QYB8W6": "BlackWidow V4 X Mechanical Gaming Keyboard: Yellow Switches Linear & Silent - 6 Macro Keys - Chroma RGB - Doubleshot ABS Keycaps - Roller & Media Keys - Snap Tap",
        "B0C9THQ36P": "Womier Retro 75% Gaming Keyboard with OLED Display&Knob, M87 Pro Bluetooth 5.1/2.4GHz /USB-C Wireless Mechanical Keyboard with Hot-Swappable Custom Switch, Compact Gamer RGB Keyboard-Grey",
        "B0C9ZJHQHM": "Womier SK80 75% Keyboard with Color Multimedia Display Mechanical Gaming Keyboard Creamy Sound, Wired Hot Swappable Gasket Mount RGB Custom Key Board, Pre-lubed Stabilizer for Mac/Win, Black Kanagawa",
        "B0CDWP1D58": "Redragon K668 RGB Gaming Keyboard, 108 Keys Wired Mechanical Keyboard w/Extra 4 Hotkeys, Sound Absorbing Foams, Upgraded Hot-swappable Socket, Mixed Color Keycaps x 2 Sets, Red Switch",
        "B0CDX5XGLK": "K673 PRO 75% Wireless Gasket RGB Gaming Keyboard, 3-Modes 81 Keys Compact Mechanical Keyboard Hot-Swap Socket, Dedicated Knob Control and 5-Layer Noise Dampening, Linear Red Switch",
        "B0CF1Q4WHT": "5075B Plus Mechanical Keyboard 75% Percent RGB Hot-swappable Creamy Keyboard with Knob, Black & Silver Theme with PBT Double Shot ASA Profile Keycaps V3 Creamy Yellow Pro Switch",
        "B0CF3VGQFL": "Redragon Mechanical Gaming Keyboard Wired, 11 Programmable Backlit Modes, Hot-Swappable Red Switch, Anti-Ghosting, Double-Shot PBT Keycaps, Light Up Keyboard for PC Mac",
        "B0CH3MRGK7": "CORSAIR K70 CORE RGB Mechanical Wired Gaming Keyboard with Palmrest – Pre-Lubed MLX Red Linear Switches, SOCD, ABS Double-Shot Keycaps, Sound Dampening, Media Control Dial, QWERTY NA – Black",
        "B0CHQJK59Y": "HK GAMING GK61 60% v3 | Hotswap Mechanical Gaming Keyboard | 61 Keys Multi Color RGB LED Backlit for PC/Mac Gamer | US Layout (White, Mechanical Brown)",
        "B0CLH89X2K": "Cherry KC 200 MX, Wired Mechanical Office Keyboard, Modern Design with Elegant Aluminum Surface, USB-A Connection, MX2A Silent RED Switches, Black/Bronze",
        "B0CLLHSWRL": "AULA F99 Wireless Mechanical Keyboard,Tri-Mode BT5.0/2.4GHz/USB-C Hot Swappable Custom Keyboard,Pre-lubed Linear Switches,RGB Backlit Computer Gaming Keyboards for PC/Tablet/PS/Xbox",
        "B0CMXC46KH": "Air75 V2 Portable 75% Low Profile Mechanical Keyboard,Wireless Keyboard,Supports Bluetooth/2.4G/USB-C RGB Bluetooth Keyboards,Compatible with Windows/Mac OS/Linux Systems-Gateron Brown Switch",
        "B0CMYYKJFN": "Air75 V2 Portable 75% Mechanical Keyboard,Wireless Keyboard,Supports Bluetooth/2.4G/USB-C RGB Gaming Keyboards,Compatible with Windows/Mac OS/Linux Systems Grey-Gateron Aloe Switch",
        "B0CMYYQDST": "Air75 V2 Portable 75% Mechanical Keyboard,Wireless Keyboard,Supports Bluetooth/2.4G/USB-C RGB Gaming Keyboard,Compatible with Windows/Mac OS/Linux Systems White-Gateron Brown Switch",
        "B0CP5SZ2JB": "DIERYA DK63 60% Wireless Mechanical Gaming Keyboard | Bluetooth/2.4G/Wired Keyboard | RGB Backlit Compact 63 Keys Mini Office Keyboard | with Red Switch | for Windows Laptop PC Gamer Typist-White",
        "B0CQ4TBV2N": "F99 Wireless Mechanical Keyboard,Tri-Mode BT5.0/2.4GHz/USB-C Hot Swappable Custom Keyboard,Pre-lubed Linear Switches,Gasket Structure,RGB Backlit Gaming Keyboard for PC/Tablet/Xbox/PS4/PS5",
        "B0CRKQ1BQ9": "Air96 V2 Wireless Mechanical Keyboard,100 Keys RGB Backlit Keyboard,Supports Bluetooth 5.1,2.4G and Wired Connection,for PC/Laptop/Windows/Mac -Grey Gateron Brown Switch",
        "B0CRTQDQ9R": "Ussixchare 65 Percent Gaming Keyboard 68 Keys Mechanical Keyboard LED Backlit Ultra Compact Wired Keyboard with Red Switch for Windows Laptop Gamer(68 Sound Wave)",
        "B0CS68QV83": "K580 PRO Wireless RGB Gaming Keyboard, 3-Modes 104 Keys Mechanical Keyboard w/Hot-Swap Socket, Dedicated Media Controls & Onboard Macro Recording, Linear Red Switch",
        "B0CSXYG85H": "Q6 Max QMK/VIA Bluetooth Wireless /2.4 GHz/USB-C Wired Custom Mechanical Keyboard, Full Size Programmable Knob RGB Backlit Hot-Swappable Gateron Brown Switch for Mac Windows Linux - Black",
        "B0CT4SP53Y": "iTastatur 65 Percent Gaming Keyboard Mechanical with Linear Red Switch, 65% Wired Ultra-Compact Mini Pink Keyboard LED with PBT Keycaps for Ps4/Ps5/Xbox(68 Miami)",
        "B0CVCFFN7X": "Dracula Castle Mechanical Keyboard 5075B Plus 75% RGB Hot-swappable with Knob, Multi-Modes Gaming Keyboard with PBT Double Shot ASA Profile Keycaps Creamy Blue Pre Lubed Switch",
        "B0CWGR5KM9": "R75 Wired Gaming Keyboard with Volume Knob, 75% Mechanical Gaming Keyboard Custom Gasket Mount with MDA Profile PBT Keycaps, QMK/VIA, Hot Swappable Silver Switch, Black",
        "B0CYZHC69C": "F75 75% Wireless Mechanical Keyboard, Hot Swappable Creamy Keyboard, Pre-lubed Greywood Switches RGB Backlit Gaming Keyboards, 2.4GHz/Type-C/BT5.0(Cool Black)",
        "B0D14N2QZF": "AULA F75 Pro Wireless Mechanical Keyboard,75% Hot Swappable Custom Keyboard with Knob,RGB Backlit,Pre-lubed Reaper Switches,Side Printed PBT Keycaps,2.4GHz/USB-C/BT5.0 Mechanical Gaming Keyboards",
        "B0D1G3HPSH": "YOUSUOMASTER X82 Wired Gaming Keyboard with Volume Knob,60% Mechanical Keyboard Gasket Mount RGB Backlit with Software,Mini Keyboards with 66 Keys Hot Swappable Red Switch,Translucent Characters White",
        "B0D2XPQ9KB": "Mechanical Gaming Keyboard with Walnut Wooden Case, MU01 Mountain Seclusion 65% 68-Key RGB 2.4G Wireless/Bluetooth/Wired Hot-swappable Keyboard with PBT Dye-Sub Keycaps for Mac & Win",
        "B0D3L31BD1": "surmen 65% Mechanical Gaming Keyboard with Linear Red Switch, Wired Mini Compact Keyboard Backlit for Laptop Desktop PC Gamers（68 Black-Ice Blue）",
        "B0D4NMMFXB": "BlackWidow V4 Pro Wired Mechanical Gaming Keyboard: Orange Switches Tactile & Quiet - Doubleshot ABS Keycaps - Command Dial - Chroma RGB - Magnetic Wrist Rest - Snap Tap",
        "B0D4YKXSPD": "Q1 HE Wireless Custom Keyboard Rapid Trigger QMK Launcher 2.4 GHz Bluetooth 5.2 with Gateron Double-Rail Magnetic Switch, RGB Compatible with Mac Windows Linux (Hot-swappable)",
        "B0D5LKZD3J": "F99 Wireless Mechanical Keyboard,Gasket Structure Hot Swappable Custom Keyboard,RGB Backlit,Creamy Sound,Side Printed PBT Keycaps,2.4GHz/USB-C/BT5.0 Computer Gaming Keyboards",
        "B0D5PWYM8X": "Halo75 V2 Mechancial Gaming Kyeboard,75% Wireless Hot Swappable Bluetooth Keyboard,83 Kyes RGB Backlit Keyboard,Support Bluetooth/2.4GHz/USB-C (Black, Lemon (55gf))",
        "B0D631D7N9": "K10 Max Wireless Custom Mechanical Keyboard, QMK 2.4 GHz Bluetooth Full-Size with Hot-swappable Keychron Super Banana Switch Compatible with Mac Windows Linux (RGB Backlit)",
        "B0D83KCLPR": "F75 Pro Wireless Mechanical Keyboard,75% Hot Swappable Custom Keyboard,RGB Backlit,Pre-lubed Linear Switches,Side Printed PBT Keycaps Mechanical Gaming Keyboards,Gradient Blue",
        "B0DBV65LH9": "K3 75% QMK Wireless Mechanical Keyboard, Bluetooth 5.2/Wired Connection Custom Programmable RGB, Hot-Swappable with Low Profile Red Switch for Mac Windows Linux - Version 3",
        "B0DBZGH5XM": "Kisnt KN85 Wireless Mechanical Gaming Keyboard, 75% Layout with RGB Backlit, Custom Hot Swappable",
        "B0DCGT7P3H": "Glorious Gaming - GMMK 3 Barebones Custom Gaming Keyboard Kit with Knob, 100% Mechanical Keyboard Full Size, Modular Gasket System, Hotswappable MX, Sound Dampening Foam, Aluminum Switch Plate (Black)",
        "B0DCHKHZNS": "Gaming - GMMK 3 Custom Mechanical Gaming Keyboard with Knob, 75% Tenkeyless Keyboard, Modular Gasket System, Doubleshot PBT Keycaps, Aluminum Switch Plate, Hotswappable Switches, ANSI (Black)",
        "B0DCHKYNWF": "Glorious Gaming - GMMK 3 Custom Mechanical Gaming Keyboard with Knob, 100% Keyboard Full Size, Modular Gasket System, Doubleshot PBT Keycaps, Aluminum Switch Plate, Hotswappable Switches, ANSI (White)",
        "B0DCHP3ZSD": "Gaming - GMMK 3 Custom Mechanical Gaming Keyboard with Knob, 75% Tenkeyless Keyboard, Modular Gasket System, Doubleshot PBT Keycaps, Aluminum Switch Plate, Hotswappable Switches, ANSI (White)",
        "B0DCVPGB9N": "K2 HE Rapid Trigger Wireless Custom Keyboard with Hall Effect Gateron Double-Rail Magnetic Switch, QMK 2.4 GHz Bluetooth 5.2 RGB Compatible with Mac Windows Linux (Aluminum + Wood)",
        "B0DCVQBMVP": "K2 HE Rapid Trigger Wireless Custom Keyboard with Hall Effect Gateron Double-Rail Magnetic Switch, QMK 2.4 GHz Bluetooth 5.2 RGB Compatible with Mac Windows Linux - Aluminum",
        "B0DDBYZG2M": "Redragon K709 PRO 65% Wireless Gasket RGB Gaming Keyboard, 68 Keys Hot-Swap Compact Mechanical Keyboard w/Free-Mod Socket, 5-Layer Noise Dampening & Round PBT Keycaps, Quiet Custom Linear Switch",
        "B0DDR3YLQS": "Glorious Gaming GMMK 3 PRO Wireless Mechanical Keyboard: 75%, Bluetooth & 2.4GHz, Hotswappable MX Switches, Aluminum Body, Gasket System, Doubleshot Keycaps, US QWERTY Layout (Silver)",
        "B0DG2SYQKR": "Wireless Mechanical Keyboard, 3 Mode Gasket Mounted RGB Gaming Keyboard with Volume Knob, Pre-Lubed Linear Switches, MDA-Profile, 98 Keys Hot Swappable Creamy Keyboard for PC/Tablet/Xbox/PS4",
        "B0DJNYH3X2": "MU02 Mechanical Keyboard with Walnut Wooden Case 75% RGB 2.4G Wireless/Bluetooth/Wired Hot-Swappable Gaming Keyboard with PBT Dye-Sub Keycaps for Mac & Win (Mountain Seclusion, Rosewood Switch)",
        "B0DK8WN5B7": "K689 PRO Wireless Gasket RGB Gaming Keyboard, 108 Keys Mechanical Keyboard w/Extra 4 Hotkeys, Upgraded Hot-swappable Socket, 3-Layer Noise Dampening, Round PBT Keycaps, Custom Linear Switch",
        "B0DKN46FXP": "F99 Pro Wireless Mechanical Keyboard with Knob,Creamy Sound,Tri-Mode BT5.0/USB-C/2.4GHz Hot Swappable Keyboard,Gasket Structure,RGB Backlit Computer Gaming Keyboards",
        "B0DKNSSKQT": "5098B Wireless Gaming Keyboard with Screen, Ink Green Mechanical Keyboard with Scroll Wheel, Hot-Swappable Gaming Keyboard with Numberpad, RGB Gasket Keyboard, Kailh Ice Cream Pink Switch",
        "B0DKNWS8X6": "5098B Wireless Gaming Keyboard with Screen, Prunus Lannesiana Hot-Swappable Mechanical Keyboard with Scroll Wheel, Numberpad, RGB Gasket Keyboard, Piano Pre Lubed Switch",
        "B0DM8QFPWG": "K3 Version 3 QMK Low Profile Mechanical Keyboard Wireless, 84 Keys Programmable Bluetooth 5.2/Wired Connection, Shine-Through Keycaps RGB Backlit Compatible with Mac Windows Linux",
        "B0DP9V3VBC": "TMKB T63 Gaming Keyboard, 60% Wireless Mechanical Keyboard with Bluetooth/2.4G/Type-C, Compact 63 Keys Anti-Ghosting, RGB Backlight, Linear Red Switch - Black",
        "B0DP9VC6SL": "TMKB T63 Gaming Keyboard, 60% Wireless Mechanical Keyboard with Bluetooth/2.4G/Type-C, Compact 63 Keys Anti-Ghosting, RGB Backlight, Clicky Blue Switch - White",
        "B0DP9X3FQT": "TMKB T63 Gaming Keyboard, 60% Wireless Mechanical Keyboard with Bluetooth/2.4G/Type-C, Compact 63 Keys Anti-Ghosting, RGB Backlight, Clicky Blue Switch - Black",
        "B0DPZL65J8": "Newmen GM681 Mechanical Keyboard,68 Keys Compact USB Custom LED Backlit Hot Swappable Small Mini Computer Gaming Mechanical Wired Keyboard for PC Gamer Win Mac,Black/White/Grey,Red Switch",
        "B0DRHV9BGN": "YUNZII AL65 Wireless Mechanical Keyboard, Full Aluminum CNC,Support QMK/VIA Software Gasket Structure,60% Hot Swappable with RGB Backlit BT/2.4G/USB-C for Mac/Windows(Black, Gateron Zero)",
        "B0DRNHQG82": "RedThunder K95 Wireless Mechanical Keyboard, TFT Screen & Knob, Tri-Mode BT5.0/2.4GHz/USB-C Hot Swappable Custom, Pre-lubed Linear Pink Switches, Gasket Structure, RGB Gaming Keyboard, Black-Gold",
        "B0DSMWJD6M": "Aula WIN60 HE - 60% Mechanical Gaming Keyboard Wired, Magnetic Switch Hot Swappable, Adjustable Actuation Rapid Trigger Mode, 8000 Hz Polling Rate, RGB Small Keyboard 60 Percent Compact Design for PC",
        "B0DT3F35D4": "K8 Wireless Mechanical Keyboard – Silent Red Switch for Quiet Office and Gaming, TKL 87 Keys, Soft White LED Backlight, Bluetooth & USB-C Wired Connectivity, Compatible with Mac and Windows",
        "B0DTG6KXDB": "HITIME x XVX 60% Percent Keyboard with Strap, H61 Wired Aluminum Gaming Keyboard, Hot Swappable, Kanagawa Anime PBT Keycaps, RGB Backlit, Cherry Profile, Sound Absorbing Pads, Creamy Linear Switch",
        "B0DWMX5TXV": "RK ROYAL KLUDGE R98 Pro Wired Mechanical Keyboard, 96% Creamy Gaming Keyboard RGB Backlit with Number Pad and Volume Knob, Gasket Mount, MDA Profile PBT Keycaps, Hot Swappable Pre-lubed Linear Switch",
        "B0DY17T591": "K8 HE TKL Wireless Mechanical Keyboard Hot Swappable Hall Effect Magnetic Switches 2.4 GHz/Bluetooth/Wired QMK/VIA Custom RGB Backlit Aluminum for Mac Windows Linux-Black",
        "B0DY1BYPHH": "K8 HE TKL Hall Effect Wireless Mechanical Keyboard, Magnetic Hot-Swappable Switches, Rapid Trigger, QMK/VIA, RGB, 2.4GHz/Bluetooth 5.2/Wired, Aluminum & Wood Frame, Mac Windows Linux - White",
        "B0DY1DXBW4": "K8 HE TKL Hall Effect Wireless Mechanical Keyboard, Magnetic Hot-Swappable Switches, Rapid Trigger, QMK/VIA, RGB, 2.4GHz/Bluetooth 5.2/Wired, Aluminum & Wood Frame, Mac Windows Linux – Black",
        "B0DYHH8ZXC": "K8 Max QMK Wireless Custom Mechanical Keyboard, TKL 80% Layout Bluetooth/2.4G/USB-C Programmable, RGB Backlit Hot Swappable Super Red Switch NKRO for Mac/Windows/Linux",
        "B0DZ28ZGYL": "AULA S99 Gaming Keyboard, Wireless Computer Keyboards, Tri-Mode Bluetooth/2.4GHz/USB-C",
        "B0DZMLL649": "Kick75 Wireless Mechanical Keyboard with Knob,75% Layout 80 Keys RGB Backlit, Hot Swappable Low Profile Keyboard with PBT Keycaps,Gaming Keyboards, Support BT/2.4G/USB-C (Blush Nano Switch)",
        "B0F1C924S2": "Aula F75 Wireless Mechanical Keyboard,Creamy Keyboard with RGB Backlit Hot Swappable, 81 Keys 75% Layout Gaming Keyboard, Bluetooth/2.4GHz/Type-C, Creamy Sounding - Reaper Switches",
        "B0F1CGBP44": "Aula F99 Mechanical Gaming Keyboard, Wireless Creamy Keyboard Hot Swappable Custom Keyboards Rechargeable, Tri-Mode BT5.0/2.4GHz/USB-C, Pre-lubed Linear Switches, RGB Backlit, Gasket Structure",
        "B0F1T7D29Q": "F75 Pro Wireless Mechanical Keyboard with Knob,75% Hot Swappable Custom Gaming Keyboards,RGB Backlit,Pre-lubed Switches,Side Printed PBT Keycaps Creamy Sounding Computer Keyboard, Line Black",
        "B0F1XS3JCQ": "RK Royal Kludge R98 Pro Wireless Mechanical Keyboard, Creamy Bluetooth/2.4GHz/Wired RGB Gaming Keyboard with Number Pad and Knob, MDA Profile PBT Keycaps, Gasket Hot Swappable Linear Switch, Black",
        "B0F2GVF5HC": "Huntsman Mini 60% Gaming Keyboard: Linear Optical Switches - Chroma RGB Lighting - PBT Keycaps - Onboard Memory - Classic Black",
        "B0F2MNWCB6": "AULA F108 PRO - Wireless Mechanical Keyboard with Screen & Knob,Full Size Keyboard with 8000mAh Battery,Pre-lubed Switches,Side Printed PBT Keycaps,RGB Backlit Hot Swappable Custom Gaming Keyboards",
        "B0F43V6CW1": "C3 Pro TKL 80% Wired Mechanical Keyboard, 8K Polling Rate, QMK/VIA Programmable, Hot-Swappable, RGB Backlit Shine-Through Keycaps, Super Brown Switch, for Windows/Mac",
        "B0F598Z1QQ": "Womier 60% Percent Keyboard Pink Mechanical, QMK/VIA Creamy Gaming Keyboard Topographic, Hot Swappable Gasket Mount RGB Wired Key Board & Translucent Keycaps(VK66 PRO)",
        "B0F62XJWMF": "AULA WIN60 HE PRO 60% Mechanical Gaming Keyboard Wired, Magnetic Switch Hot Swappable, Adjustable Actuation Rapid Trigger Mode, 8000Hz Polling Rate, RGB Small Keyboard 60 Percent Compact Design for PC",
        "B0F8PYRDBF": "F99 Pro Wireless Mechanical Keyboard-Silent Version,BT5.0/2.4GHz/USB-C Hot Swappable Custom Keyboard,Gasket Structure,Pre-lubed Linear Switches RGB Backlit Computer Gaming Keyboards,Black",
        "B0F93FMYD5": "K742 Wireless Mechanical Gaming Keyboard with Knob, Bluetooth 5.0/2.4GHz/USB C Wired Creamy Keyboard with Number Pad for PC Computer, RGB Backlits, Hot-Swappable with Linear Switches (Black)",
        "B0F9YFY3BF": "K3 QMK Ultra-Slim Wireless Mechanical Keyboard Version 3, 75% Layout Hot Swappable Banana Switch, RGB Backlight Rechargeable Wired Bluetooth Professional Office Keyboard for Mac/Windows",
        "B0FFFZ7R2K": "Air75 V3 Hot Swappable Wireless Mechanical Keyboard, 84 Keys 75% Custom Low Profile Keyboard with Knob, RGB Backlit, Gasket Mounted, Support Bluetooth/2.4GHz/USB-C,White-Blush Nano",
        "B0FFG49DGP": "NuPhy Air75 V3 Hot Swappable Wireless Mechanical Keyboard, 84 Keys 75% Custom Low Profile Keyboard with Knob, RGB Backlit, Gasket Mounted, Support Bluetooth/2.4GHz/USB-C,Black-Blush Nano",
        "B0FFGSRLR2": "Air75 V3 Hot Swappable Wireless Mechanical Keyboard, 84 Keys 75% Custom Low Profile Keyboard with Knob, RGB Backlit, Gasket Mounted, Support Bluetooth/2.4GHz/USB-C,Black-Red Nano",
        "B0FFJDH7GM": "Huntsman Mini 60% Gaming Keyboard: Linear Optical Switches - Chroma RGB Lighting - PBT Keycaps - Onboard Memory - White",
        "B0FG2MWXCJ": "K5 Version 2 Wireless Bluetooth 5.2 Mechanical Keyboard, Low Profile Milk POM Switch 100% Full-Size Layout QMK Programmable, White Backlight with Shine-Through Keycaps for Mac Windows Linux",
        "B0FKBJ5L2Y": "K668 Wired Gasket RGB Gaming Keyboard, 108 Keys Mechanical Keyboard w/Extra 4 Hotkeys, Upgraded Hot-swappable Socket, Sound Absorbing Foam, Mixed Color Keycaps, Custom Linear Switch",
        "B0FKLTZL13": "LOFREE Flow2 Low-Profile Mechanical Keyboard, Aluminum Alloy with Void Linear Switches, Rechargeable Wireless Keyboards with 3 Mode Connections for Windows, macOS (Silver with Silence, 100 Keys)",
        "B0FL19HHYS": "RK ROYAL KLUDGE M65 Wireless Gaming Keyboard with Volume Knob, 60% Hot Swappable Mechanical Keyboard 2.4G/BT/USB-C, Gasket Mount, Battery Display, PBT Keycaps, Hot-Swappable Cream Switch, Black",
        "B0FN3FZX1S": "K3 Version 2, 75% Layout 84 Keys Ultra-Slim Wireless Bluetooth/USB Wired Mechanical Keyboard with RGB Backlit, Hot-Swappable Low-Profile Keychron Optical Brown Switch for Mac Windows",
        "B0FPQ6MTV5": "A75 Wireless Mechanical Keyboard, Hot Swappable Gaming Keyboard with RGB Backlit, Multifunction Knob, Gasket Mounted Creamy Keyboard, BT5.0/2.4GHz/USB-C, 75% Compact Layout for Win/Mac/PC",
        "B0FPQ8GRMB": "SOLAKAKA A75 75% Wireless Mechanical Keyboard, Hot Swappable Gaming Keyboard with Multifunction Knob & RGB, Gasket Mounted Creamy Keyboard, PBT Keycaps, Compact Layout for Win/Mac/PC",
        "B0FR55BYWP": "LINGBAO K108 Pro Wireless Mechanical Keyboard with Screen & Knob, Full Size Creamy Keyboard with Number Pad, 10000mAh Battery, PBT Keycaps, RGB Backlit, Hot-swappable Gaming Keyboards",
        "B0FVDVR1PC": "Keymatic M98 Wireless Mechanical Keyboard w/Screen & Knob, 96% Gaming Keyboard BT/2.4G/USB-C, Hot Swappable Custom Gaming Creamy Keyboard,with 8000mAh Battery",
        "B0FX4BTD9T": "Aula MINI60 HE PRO - 60% Mechanical Gaming Keyboard Wireless, Hall Effect Magnetic Switch Hot Swappable, Rapid Trigger Mode, 8000 Hz Polling Rate, 60 Percent Compact Design (Black)",
        "B0FY6QGKQM": "YUNZII B75 PRO MAX QMK/VIA Wireless Mechanical Keyboard,75% Layout with Screen and Knob,Custom Hot Swap Gasket,Creamy Pre-lubed Switches,Bluetooth/Type-C/2.4G for Win/Mac (Pink Heart,Candy Switch)",
        "B0FZSYY892": "SOLAKAKA A99 Pro Mechanical Keyboard with LCD Screen & Metal Knob, Wireless Gaming Keyboard with BT5.0/2.4GHz/USB-C, Hot Swappable Creamy Keyboard, Gasket Structure, RGB Backlit, for Win/Mac",
        "B0G13JTSY9": "Q6 Ultra 8K Polling Rate Aluminum Wireless Mechanical Keyboard, 2.4 GHz/Bluetooth/Wired Full-Size Custom RGB, Hot-Swappable Silk POM Banana Switch for Mac Windows Linux - Black",
        "B0G1M6QL9M": "A99 Pro Wireless Mechanical Keyboard with BT5.0/2.4GHz/USB-C, LCD Screen & Metal Knob, Gasket-Mounted Gaming Keyboard, Full Hot-Swappable, RGB Creamy Keyboard for Win/Mac",
        "B0G1SJCCP9": "K631 HE Rapid Trigger RGB Gaming Keyboard, 68 Keys Wired Mechanical Keyboard w/Hyper-Fast Actuation, Hall Effect 8K Polling Magnetic Switch, Actuation Point Adjustable, Strap Version",
        "B0G1Y9TPQN": "F99 Wireless Mechanical Keyboard-Silent Version,Triple-Mode(BT5.0/2.4GHz/USB-C),Gasket Mounted,Hot Swappable Keyboard with Pre-lubed Linear Switches,RGB Backlit PC Gaming Keyboards for Win/Mac",
        "B0G24YWPPM": "NuPhy Node75 Wireless Mechanical Keyboard, 75% Hot Swappable Custom Low Profile Keyboard, 84 Keys Computer Gaming Keyboards, Supports Touch Gestures, PBT Keycaps, RGB Backlit, Bluetooth/2.4GHz/USB-C",
        "B0G3TGDDNW": "ProtoArc Wireless Mechanical Keyboard, K310 Pro Backlit Bluetooth Aluminum Keyboard, 2.4G+Dual BT, Linear Red Switches, Programmable Keys, Low Profile Keys, Full Size, Rechargeable, Multi-Device",
        "B0G4M99132": "Q1 Ultra 8K 75% Wireless Mechanical Keyboard, Aluminum Hot-Swappable RGB Backlight, Brown Switch, 82 Keys, 4000mAh Battery, 2.4GHz/Bluetooth/Wired, QMK/VIA, for Mac Windows Linux – Black",
        "B0GHZ3PHXD": "A75 Wireless Gaming Keyboard with Multifunction Knob, BT5.0/2.4GHz/USB-C, 75% Mechanical Keyboard, Hot-Swappable, Gasket Creamy Keyboard with RGB Backlit, Crystal Keycaps, for PC/Mac/PC",
        "B0GL1TWXTF": "A75 Wireless Gaming Keyboard with Multifunction Knob, BT5.0/2.4GHz/USB-C, 75% Mechanical Keyboard, Hot-Swappable, Gasket Creamy Keyboard with RGB Backlit, Crystal Keycaps, for PC/Mac/PC",
        "B0D9NZNLYF": "AULA F99 Wireless Mechanical Keyboard,Tri-Mode BT5.0/2.4GHz/USB-C Hot Swappable Custom Keyboard",
        "B09RYHRD5S": "One 3 Daybreak 80% Mechanical Keyboard: QUACK Mechanics Dampening, Hot-Swappable Cherry MX Black Switches, High-Density PBT Doubleshot Keycaps, RGB",
        "B0DCHR635V": "Glorious Gaming - GMMK 3 Custom Mechanical Gaming Full Size Keyboard with Knob, Modular Gasket System, Doubleshot PBT Keycaps, Aluminum Switch Plate, Hotswappable Switches, ANSI (Black) (Renewed)",
        "B08KGQM8D6": "Glorious GMMK Modular Mechanical Gaming Keyboard - 60% Compact Size (61 Key) - RGB LED Backlit, Brown Switches, Hot Swap Switches (Black)(GMMK-Compact-BRN) (Renewed)",
        "B09966HJT6": "Gaming GMMK PRO 75% Barebones White (Frame Only) - Modular Mechanical Gaming Keyboard, 3.3lb Frame, RGB, Fully Customisable",
        "B07ZT7W5FP": "K6 Bluetooth 5.1 Wireless Mechanical Keyboard with Keychron K Pro Brown Switch/LED Backlit/Rechargeable Battery, 68 Keys Compact Keyboard",
        "B07KXS9N69": "FC750R PD Mechanical Keyboard with Cherry MX Red Switch for Windows/Mac (Tenkeyless/TKL, Black Case, Black/Dark Gray PBT Doubleshot Keycaps, 87 Keys)",
        "B0F58SM5BT": "Newmen GM325Pro Mechanical Keyboard,104 Keys Rainbow LED Backlit Wired Gaming Keyboards,Hot-Swap",
        "B0DP42TFQL": "Air75 HE Rapid Trigger Wired Custom Magnetic Gaming Keyboard,RGB HotSwap, 84 Keys 75% Layout Adjustable Actuation Esports Low-Profile Hall Effect",
        "B0FPWR96KY": "Keymatic Foundation Mechanical Keyboard,98% Pink Creamy Keyboard Gaming Keyboard,3 Mode",
        "B07NZX84HB": "BlackWidow Mechanical Gaming Keyboard: Green Mechanical Switches, Tactile & Clicky, Chroma RGB Lighting, Anti-Ghosting",
        "B08M38ZWPS": "Razer BlackWidow V3 Mechanical Gaming Keyboard: Green Mechanical Switches - Tactile & Clicky - Chroma RGB Lighting - Compact Form Factor - Programmable Macro Functionality - USB Passthrough (Renewed)",
        "B0CK43NCL2": "Razer BlackWidow V4 Mechanical Gaming Keyboard: Green Switches Tactile & Clicky - Chroma RGB - 6 Dedicated Macro Keys - Magnetic Wrist Rest- Multi-Function Roller &Media Keys (Renewed)",
        "B07G11G2X8": "Redragon K580 VATA RGB LED Backlit Mechanical Gaming Keyboard with Macro Keys",
        "B0DJNMXZXF": "Redragon K689 Wired Gasket RGB Gaming Keyboard, 108 Keys Mechanical Keyboard w/Extra 4 Hotkeys",
        "B08HMNS8B3": "HyperX Alloy Origins Core Mechanical Gaming Keyboard Low Profile Aluminum Body Aqua Switch Tactile RGB Backlit for Xbox Series PS5 PS4 Computer PC Gaming Keyboards Tenkeyless Compact, Black (Renewed)",
        "B0891L5SS3": "HyperX Alloy Origins - Mechanical Gaming Keyboard - Software-Controlled Light & Macro Customization - Compact Form Factor - Linear Switch - HyperX Red - RGB LED Backlit (Renewed)",
        "B0B1F47J8W": "HyperX Alloy Origins 65 - Mechanical Gaming Keyboard Red Switch RGB LED Backlit Double Shot PBT Keycaps Computer Gamer Wired Linear Keyboard for PC Xbox PlayStation, Black (Renewed)",
        "B095ST5TSW": "HyperX Alloy Origins 60 - Mechanical Gaming Keyboard, Ultra Compact 60% Form Factor, Double Shot PBT Keycaps, RGB LED Backlit, NGENUITY Software Compatible - Linear Red Switch (Renewed)",
        "B0BWZLQFL4": "One 3 Mini Aura 60% Mechanical Keyboard: Quack Mechanics Dampening, Hot-Swappable Cherry MX Blue Switches, High-Density PBT Tripleshot Keycaps, RGB"
    });

    const legacyExcerptIds = new Set([
        'B00NATU530 B016MAK38U B01NAI2TXC B07CVDLPJG B07G11G2X8 B07KXS9N69 B07NZX84HB B07QBPDWLS',
        'B07QQB9VCV B07VPVFJDD B07W3KPM97 B07W86N3JV B07XVCP7F5 B07Z4Z35D3 B07ZGDD6B1 B07ZT7W5FP',
        'B086YD9Z2X B0891L5SS3 B089GN2KBT B08B5WFP9S B08B5WHYTT B08FQTGFT5 B08HMNS8B3 B08HR68MQZ',
        'B08KGQM8D6 B08LSJ4RHH B08M38ZWPS B08M3KPXV5 B08QTXDBJ8 B08QV9D8WN B08YRRLV25 B08Z6X4NK3',
        'B08Z7J4KV3 B095ST5TSW B09698GFZJ B096S17LLZ B098785CL3 B098J8XTLG B098Q6CF65 B098Q6SHS8',
        'B09DKQWTNC B09G9SZTZZ B09GG1ZD6V B09LJTPXCF B09LK1P1RD B09LK2Q3HL B09LK3JCHX B09RB7XB8Q',
        'B09RLXG4KW B09RYHRD5S B09RYVRTFS B09RYVRTHC B09TR4Y91J B09Y2D5BBR B09Y2JNTPS B09YV3S2RT',
        'B09YZ3BNYP B0B148M3TC B0B1TMSGQ4 B0B87N1714 B0B87RCDLZ B0B8FR938D B0BC8S7229 B0BGPZ66VC',
        'B0BSNZ37C9 B0BSP3XGQY B0BSP4RDYL B0BTDGXZ9V B0BV3T6FSV B0BVVYW6L6 B0BVX8YJ37 B0BW4Q8QC1',
        'B0BW4QFGYW B0BW4TR6KM B0BWZLQFL4 B0BX6B4K6S B0BZ4CZNNZ B0BZWLX9VN B0C5XH23ZK B0C6RK64Z2',
        'B0C77GZYP6 B0C7KFZ5TL B0C8QTMK43 B0C8QYB8W6 B0C9THQ36P B0C9ZJHQHM B0CD31TDHZ B0CDWP1D58',
        'B0CDX5XGLK B0CF1Q4WHT B0CF3VGQFL B0CH3MRGK7 B0CHQJK59Y B0CJ4QSX9T B0CJ8Z2FY5 B0CK43NCL2',
        'B0CLG95X4G B0CLH89X2K B0CLH96LY4 B0CLHC34YW B0CLLHSWRL B0CMXC46KH B0CMYYKJFN B0CMYYQDST',
        'B0CNT61VMZ B0CP5SZ2JB B0CQ4TBV2N B0CRKQ1BQ9 B0CRTQDQ9R B0CS68QV83 B0CSXYG85H B0CT4SP53Y',
        'B0CVCFFN7X B0CWGR5KM9 B0CYZHC69C B0CZ6SMBR4 B0D14N2QZF B0D1G3HPSH B0D2XPQ9KB B0D3F69XSP',
        'B0D3L31BD1 B0D4NMMFXB B0D4YKXSPD B0D5LKZD3J B0D5PWYM8X B0D631D7N9 B0D7J5XVXG B0D83KCLPR',
        'B0D83TJ5RB B0D96H4TSK B0D9NZNLYF B0DBV65LH9 B0DBZGH5XM B0DCHKHZNS B0DCHKYNWF B0DCHP3ZSD',
        'B0DCHR635V B0DCVPGB9N B0DCVQBMVP B0DD4Z4PMG B0DDBYZG2M B0DG2SYQKR B0DGQ4XG27 B0DH27NBTB',
        'B0DJNMXZXF B0DJNYH3X2 B0DK8WN5B7 B0DKN46FXP B0DKNSSKQT B0DKNWS8X6 B0DLHK9BDB B0DM8QFPWG',
        'B0DP42TFQL B0DP9V3VBC B0DP9VC6SL B0DP9X3FQT B0DPKQZZ5X B0DPWX3WTL B0DRHV9BGN B0DRNHQG82',
        'B0DSMWJD6M B0DT3F35D4 B0DTG6KXDB B0DWMX5TXV B0DY17T591 B0DY1BYPHH B0DY1DXBW4 B0DYHH8ZXC',
        'B0DZ28ZGYL B0DZMLL649 B0F1C924S2 B0F1CGBP44 B0F1T7D29Q B0F1XS3JCQ B0F2GVF5HC B0F2MNWCB6',
        'B0F3MKVPPT B0F43V6CW1 B0F58SM5BT B0F598Z1QQ B0F5W7VRSQ B0F62XJWMF B0F6N6X2MQ B0F8PYRDBF',
        'B0F93FMYD5 B0F9YFY3BF B0FBRV9WZX B0FF9WN7R1 B0FFFZ7R2K B0FFG49DGP B0FFGSRLR2 B0FFJDH7GM',
        'B0FG2MWXCJ B0FJRGTFF3 B0FKBJ5L2Y B0FKLTZL13 B0FL19HHYS B0FLD91DCH B0FLX7FFY5 B0FMFBZCVT',
        'B0FMK2JP7V B0FN3FZX1S B0FPQ6MTV5 B0FPQ8GRMB B0FPWR96KY B0FQBTRTFY B0FR55BYWP B0FVDVR1PC',
        'B0FX4BTD9T B0FY6QGKQM B0FZSYY892 B0G13JTSY9 B0G1M6QL9M B0G1SJCCP9 B0G1Y9TPQN B0G24YWPPM',
        'B0G3PTHM36 B0G3TGDDNW B0G4M99132 B0GHZ3PHXD B0GJ4WYQ5B B0GL1TWXTF B0GMR9V158'
    ].join(' ').split(' '));

    // R3-D1-C. See docs/R3-D1-C.md for ASIN sources. This private map never grants a purchase URL.
    const pilot = new Map([
        ["B079HQM71L", {"grade": "B", "priority": true, "name": "TECWARE Phantom 87 RGB – Outemu Red", "note": "Check the USB plug before buying a replacement cable. The original Phantom and Phantom+ have different specifications.", "fields": {"connectivity": "USB wired"}}],
        ["B08JCVPZPQ", {"grade": "C", "priority": false, "name": "RK Royal Kludge RK100 – Carbon, Brown switches", "note": "Check the 100-key Carbon version and the Brown switch option on the box.", "fields": {}}],
        ["B08M3KPXV5", {"grade": "B", "priority": false, "name": "RK Royal Kludge RK84 – White, Brown switches", "note": "Look for the wireless RGB version. The wired and blue-backlit editions differ.", "fields": {}}],
        ["B08QV9D8WN", {"grade": "B", "priority": true, "name": "Newmen GM610 – 61 keys, Red switches", "note": "Check for a USB receiver and removable switches. GM610 packages differ.", "fields": {"connectivity": "Bluetooth / USB-C wired", "hot_swap": null}}],
        ["B08YRRLV25", {"grade": "B", "priority": true, "name": "CHERRY MX BOARD 3.0S RGB – Black, MX Silent Red", "note": "Look for G80-3874LWAUS-2 for the US layout. The switch generation is unconfirmed.", "fields": {}}],
        ["B097BGS36R", {"grade": "C", "priority": false, "name": "MageGee 87-Key Mechanical Keyboard – Blue Switches", "note": "Check the MK-Star-Blue label and navigation cluster. Blue lighting alone does not establish RGB support.", "fields": {}}],
        ["B09BVCVTBC", {"grade": "B", "priority": false, "name": "Redragon K617 Fizz – White and grey, wired Red switches", "note": "Check for the 61-key mechanical version before ordering switches. The magnetic edition differs.", "fields": {}}],
        ["B09DK9CSTQ", {"grade": "C", "priority": false, "name": "Camiysn Typewriter – Black, 104 keys, Blue switches", "note": "Check for CPK-black and round keycaps. Individual lighting control is unconfirmed.", "fields": {"rgb": null}}],
        ["B09TR4Y91J", {"grade": "B", "priority": true, "name": "RisoPhy 104-Key Wired Keyboard – Blue switches, rainbow backlight", "note": "Lighting effects may use fixed colors. Check the lighting controls if you need a single color.", "fields": {"rgb": null}}],
        ["B0B1TMSGQ4", {"grade": "C", "priority": false, "name": "iLovBee i61 – Grey and white, Red switches", "note": "Check the wired 61-key version and socket compatibility before buying replacement switches.", "fields": {}}],
        ["B0BBWL8WX7", {"grade": "B", "priority": false, "name": "Corsair K60 PRO TKL RGB – OPX, Black, North American layout", "note": "Match CH-911D01A-NA for the North American OPX model. Check optical switch compatibility.", "fields": {}}],
        ["B0BC8S7229", {"grade": "C", "priority": false, "name": "Owpkeenthy Matcha – 68 keys, Red switches", "note": "Check the arrow cluster in the product photo. The listing uses two different layout percentages.", "fields": {"rgb": null}}],
        ["B0BVVYW6L6", {"grade": "B", "priority": false, "name": "Womier WK61 V2 – Blue case, linear Red switches", "note": "Blue describes the case. Confirm the switch label on the V2 box.", "fields": {}}],
        ["B0CJ8Z2FY5", {"grade": "B", "priority": true, "name": "YUNZII C68 – Pink, Milk switches", "note": "Check the key map before ordering keycaps. Published key counts differ for this model.", "fields": {}}],
        ["B0CNT61VMZ", {"grade": "B", "priority": true, "name": "EPOMAKER × AULA F75 – Light blue, LEOBOG Reaper", "note": "Reaper switches are linear. Check the selected switch option before ordering the light blue version.", "fields": {"switch_type": "LEOBOG Reaper (linear)"}}],
        ["B0CP6J59XB", {"grade": "B", "priority": true, "name": "ASUS ROG Azoth – Black, 75% wireless keyboard", "note": "Confirm the switch label and regional key layout on the box. Listing details disagree.", "fields": {"switch_type": null}}],
        ["B0CR14G15Q", {"grade": "B", "priority": false, "name": "Keychron V1 Max – Knob, Jupiter Banana", "note": "Select the assembled knob version with Jupiter Banana switches. Barebones kits omit switches.", "fields": {}}],
        ["B0CR165Y3J", {"grade": "B", "priority": false, "name": "Keychron V5 Max – Gateron Red", "note": "Confirm the assembled Red version and the number pad layout. The knob is counted separately.", "fields": {}}],
        ["B0CRKQ1BQ9", {"grade": "B", "priority": false, "name": "NuPhy Air96 V2 – Grey, low-profile Brown switches", "note": "Check low-profile switch compatibility before swapping. Standard-height MX switches may not fit.", "fields": {"hot_swap": true}}],
        ["B0D1DN9GR2",{"grade":"B","priority":false,"name":"Logitech G515 LIGHTSPEED TKL – White, Tactile Brown","note":"Look for 920-012535 in white with tactile switches. This model supports Bluetooth, 2.4 GHz LIGHTSPEED and USB-C wired input. The switches are not hot-swappable. The wired-only G515 is a separate model.","fields":{"rgb":true,"manufacturerParts":["920-012535"],"hot_swap":false,"keyCount":null,"connectivity":"Bluetooth / 2.4 GHz LIGHTSPEED / USB-C wired"},"reviewedAt":"2026-12-21"}],
        ["B0F1CGBP44", {"grade": "B", "priority": true, "name": "AULA F99 – 99 keys, linear switches", "note": "Check the 99-key layout and number pad. Published layout percentages vary and the exact switch is unconfirmed.", "fields": {}}],
        ["B0FGJ6MHCT", {"grade": "B", "priority": false, "name": "wegear GK1 – Black, 104 keys, Blue switches", "note": "Look for GK1-black. Lighting presets alone do not establish per-key color control.", "fields": {}}],
        ["B0FP55LLSJ", {"grade": "B", "priority": false, "name": "NuPhy Halo65 V2 – Black, Blush switches", "note": "Confirm the black Blush option. The HE version uses a different switch system.", "fields": {}}],
        ["B0GKCCP1MD", {"grade": "B", "priority": false, "name": "Ducky OK-M 65 – Wine Red switches", "note": "Match the 65% Wine Red variant and check where the lighting is located.", "fields": {}}],
        // R3-D1-E. See docs/R3-D1-E.md. Guide-only rows remain outside the catalog.
        ["B0DY17T591",{"grade":"B","priority":false,"auditPriority":"P1","name":"Keychron K8 HE – Black, TKL","note":"On this black 87-key Nebula version, use compatible Gateron Double-Rail magnetic switches only. Lime and standard MX switches do not fit. The aluminum frame has an ABS bottom case.","fields":{"hot_swap":null,"magneticSwap":"Nebula version · compatible Gateron Double-Rail magnetic switches only","keyCount":87,"connectivity":"Bluetooth / 2.4 GHz / USB-C wired","switch_type":"Magnetic/Hall Effect – Gateron Double-Rail Nebula"},"reviewedAt":"2026-12-21"}],
        ["B0CG7BWG7J", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Razer Huntsman V3 Pro TKL – Black", "note": "Look for RZ03-04980200-R3U1 on the original wired model with analog optical switches. The 8 kHz edition has a separate model number.", "fields": {"connectivity": "USB-C wired", "rgb": true, "hasWireless": false}}],
        ["B0F1C924S2", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "F75 – Reaper listing, 75%", "note": "The title names AULA and the brand field lists LEOBOG. Confirm the box label and key map, counting the knob separately.", "fields": {"switch_type": null, "hot_swap": null, "rgb": null, "connectivity": null, "brand": "Other", "hasWireless": null}}],
        ["B0DCVQBMVP", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron K2 HE – Black, double-rail magnetic switches", "note": "Check the revision before buying switches. Version 1 takes Gateron Double-Rail magnetic switches. Version 2 supports Keychron Ultra-Fast Lime magnetic switches.", "fields": {}}],
        ["B0G4M99132", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron Q1 Ultra 8K – Black, Silk POM Brown", "note": "This model runs ZMK firmware. Use Keychron Launcher to remap keys. Check the layout photo for the exact key count.", "fields": {"switch_type": "Silk POM Brown (tactile)"}}],
        ["B089GN2KBT", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "RK Royal Kludge RK61 – White, wired Red switches", "note": "Look for the wired 61-key version. Check the label before installing firmware or ordering replacement switches.", "fields": {}}],
        ["B0CMWK8YGY", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "EPOMAKER × AJAZZ AK820 Pro", "note": "The purple model is listed with Gift switches. Check the selected switch option and look for the Pro suffix.", "fields": {}}],
        ["B0CR16KS3F", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron V1 Max – Jupiter Red", "note": "Select the assembled version for linear Jupiter Red switches. The Jupiter Banana option has a tactile bump.", "fields": {"switch_type": "Jupiter Red (linear)"}}],
        ["B0CR1JHZ6R", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron Q1 Max", "note": "Check the switch label on the white Q1 Max. Listings disagree about Jupiter Red and Jupiter Banana, which feel different.", "fields": {}}],
        ["B0FR478KBZ", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Redragon K631 PRO", "note": "For 2.4 GHz use, confirm the PRO suffix and included receiver on this 68-key model.", "fields": {}}],
        ["B09MNC15FF", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron K6 Pro", "note": "Select the assembled Brown switch version for Bluetooth and wired use. A barebones kit needs switches and keycaps.", "fields": {}}],
        ["B09RLMCVJT", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Ducky One 3 SF Daybreak – Brown", "note": "Check the box for Cherry MX Brown and DKON2167ST-BUSPDDBBHHC1. Daybreak also comes with other switches.", "fields": {}}],
        ["B09RLXG4KW", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Ducky One 3 SF Daybreak – Switch option unconfirmed", "note": "We could not confirm Silent Red for this listing. Check the switch option and box label before buying for a quiet desk.", "fields": {"switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B0F2GVF5HC",{"grade":"B","priority":true,"auditPriority":"P0","name":"Razer Huntsman Mini – Black, Linear Optical","note":"Match RZ03-03393200-R3U1 for the black 61-key Linear Optical model with detachable USB-C. The Mini Analog and Clicky versions use different switches.","fields":{"connectivity":"USB-C wired","hasWireless":false,"keyCount":61,"manufacturerParts":["RZ03-03393200-R3U1"]},"reviewedAt":"2026-12-21"}],
        ["B07YMHGP86",{"grade":"B","priority":false,"auditPriority":"P2","name":"HyperX Alloy Origins Core – Black, HyperX Red","note":"Check for HX-KB7RDX-US or 4P5P3AA#ABA on the 87-key US model. HyperX Red linear switches are soldered. The USB-C cable is detachable.","fields":{"connectivity":"USB-C wired","rgb":true,"hasWireless":false,"manufacturerParts":["HX-KB7RDX-US","4P5P3AA#ABA","4P5P3AA"],"hot_swap":false,"keyCount":87},"reviewedAt":"2026-12-21"}],
        ["B0D83KCLPR",{"grade":"B","priority":false,"auditPriority":"P1","name":"AULA F75 Pro – Gradient Blue, linear switches","note":"Gradient Blue describes the side-printed keycaps. This 81-key model has linear switches and accepts most 3-pin and 5-pin mechanical switches. The shared F75/99 Pro-DE code does not confirm the layout. Check Enter, left Shift and the legends.","fields":{"keyCount":81,"hot_swap":true,"colorway":"Gradient Blue","swapScope":"Most 3-pin and 5-pin mechanical switches"},"reviewedAt":"2026-12-21"}],
        ["B0DSMWJD6M", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "WIN60 HE – Wired magnetic keyboard", "note": "The listing names CORBOBO as the brand and AULA as the manufacturer. Check the box and driver source before installing software. Use compatible magnetic switches only.", "fields": {"brand": "Other", "hot_swap": null, "switch_type": "Magnetic/Hall Effect"}}],
        ["B09LK1P1RD",{"grade":"B","priority":true,"auditPriority":"P0","name":"Logitech MX Mechanical – Full-size, Tactile Quiet","note":"Look for 920-010547 on the full-size Tactile Quiet model. Type over Bluetooth or Logi Bolt. USB-C only charges the keyboard. The switches are not hot-swappable.","fields":{"manufacturerParts":["920-010547"],"hot_swap":false,"keyCount":null},"reviewedAt":"2026-12-21"}],
        ["B0B16JFF54", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "SteelSeries Apex Pro Mini Wireless – OmniPoint 2.0", "note": "Use the 2.4 GHz receiver for play or Bluetooth 5.0 to keep a USB port free. Look for model 64842.", "fields": {"connectivity": "Bluetooth / 2.4 GHz", "hasWireless": true}}],
        ["B0D83TJ5RB",{"grade":"B","priority":false,"auditPriority":"P1","name":"Corsair K70 PRO TKL – Black, North American layout","note":"Check CH-911911G-NA for the black US model with 84 keys and a USB-C to USB-A cable. Rapid Trigger applies to the 61 adjustable MGX keys. The 23 MLX keys have fixed actuation.","fields":{"switch_type":"MGX magnetic + MLX mechanical","keyCount":84,"manufacturerParts":["CH-911911G-NA"],"connectivity":"USB-C wired"},"reviewedAt":"2026-12-21"}],
        ["B08Z6X4NK3", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Logitech G413 SE – Full-size, tactile", "note": "The full-size 920-010433 has a number pad, a fixed USB cable and white LED backlighting.", "fields": {"connectivity": "USB wired", "rgb": false, "hasWireless": false}}],
        ["B07KXS9N69", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Leopold FC750R PD – Cherry MX Red listing", "note": "Check the TKL navigation block and PD suffix. Published key counts disagree. The Bluetooth model has an RBT suffix.", "fields": {}}],
        ["B0BSP4RDYL",{"grade":"B","priority":false,"auditPriority":"P2","name":"Ducky One 3 Mini Aura White – Silent Red","note":"Look for DKON2161ST-SUSPDAWWWWC1 on the 61-key Aura White with Silent Red switches, hot-swap sockets and detachable USB-C. Arrows use a function layer.","fields":{"connectivity":"USB-C wired","hasWireless":false,"keyCount":61,"manufacturerParts":["DKON2161ST-SUSPDAWWWWC1"]},"reviewedAt":"2026-12-21"}],
        ["B0CF1Q4WHT", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Akko Black and Silver 5075B Plus – V3 Cream Yellow Pro", "note": "Match the Black and Silver version and the Pro switch suffix. Other colorways can ship with different switches.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "switch_type": "V3 Cream Yellow Pro (linear)", "hasWireless": true}}],
        // R3-D1-G. See docs/R3-D1-G.md. Special sockets are excluded from generic hot-swap matches.
        ["B0CLH89X2K", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "CHERRY KC 200 MX Bronze – MX2A Silent Red", "note": "The wired Bronze model has a number pad. Silent Red switches soften bottom-out noise, but the space bar can still be audible.", "fields": {"rgb": false}}],
        ["B09LK3JCHX", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Logitech MX Mechanical Mini for Mac – Tactile Quiet", "note": "Choose Bluetooth for typing. USB-C charges the keyboard. Check the box for a Bolt receiver before planning a USB setup. Tactile Quiet still has a bump.", "fields": {}}],
        ["B0F8PYRDBF", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "AULA F99 Pro – compact with numpad", "note": "Check the switch label before buying for a shared office. Black cases come with different switches. Look for an explicit Silent option.", "fields": {"switch_type": null, "hot_swap": null}}],
        ["B0DT3F35D4", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Keychron K8 – TKL", "note": "Check the box for K8-A6 and Silent K Pro Red. The K8 Max and Pro have different options. Confirm the socket separately.", "fields": {"switch_type": null}}],
        ["B09698GFZJ",{"grade":"B","priority":false,"auditPriority":"P2","name":"Razer BlackWidow V3 TKL – Yellow","note":"Check RZ03-03491800-R3M1 for the 87-key English layout with damped Yellow linear switches. The Silent Switches option still produces some typing noise.","fields":{"connectivity":"Wired","hasWireless":false,"keyCount":87,"manufacturerParts":["RZ03-03491800-R3M1"]},"reviewedAt":"2026-12-21"}],
        ["B0C8QYB8W6", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Razer BlackWidow V4 X – Yellow", "note": "Allow room for six macro keys on the left. The wired V4 X has damped Yellow linear switches in this configuration.", "fields": {"layout": "Full Size", "connectivity": "Wired", "hasWireless": false}}],
        ["B0F3MKVPPT", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "CHERRY XTRFY MX 3.1 – MX2A Silent Red", "note": "Look for G80-3890HHAUS-2 for the US full-size wired model with RGB and MX2A Silent Red switches.", "fields": {"layout": "Full Size", "rgb": true}}],
        ["B0DDBYZG2M", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Redragon NOVA K709 PRO – 65%", "note": "Case damping can soften typing noise. Check the switch label separately if you need dedicated silenced switches on this 68-key board.", "fields": {}}],
        ["B016MAK38U", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Redragon K552 Kumara – TKL", "note": "Check the revision and socket before buying replacement switches. Some K552 versions accept only selected Outemu switches.", "fields": {"connectivity": "Wired", "switch_type": null, "hasWireless": false}}],
        ["B0BGPZ66VC", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "RK Royal Kludge RK84 RGB Limited Edition – Yellow", "note": "This 84-key layout keeps the function row and arrows close together. Check the Macchiato White version for RK Yellow linear switches.", "fields": {}}],
        ["B07QBPDWLS", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron K2 V2 – 84 keys", "note": "Check the switch name and socket on the selected white-backlight model. The K2 V2 name alone does not establish switch feel or swap support.", "fields": {"switch_type": null, "rgb": false}}],
        ["B0D62Z6BJY", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron K10 Max – Super Red", "note": "Select the assembled hot-swappable Super Red option if you want linear keys and a replaceable switch under each key.", "fields": {}}],
        ["B0D14L7VZ6", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron V6 Max – Brown", "note": "For wireless number entry with tactile feedback, select the assembled V6 Max with Brown switches. A barebones kit needs switches and keycaps.", "fields": {}}],
        ["B09RYYLRDQ", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Ducky One 3 Matcha – full-size Silent Red", "note": "Check for DKON2108 and Cherry MX Silent Red. This wired full-size model keeps the number pad and supports switch replacement.", "fields": {"connectivity": "USB-C wired", "hot_swap": true, "hasWireless": false}}],
        ["B0DYHH8ZXC", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron K8 Max – Super Red", "note": "Use 2.4 GHz at your desk or Bluetooth with a laptop. Super Red is a standard linear switch, distinct from the damped Silent Red.", "fields": {}}],
        ["B09YZ48RQH", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Glorious GMMK 2 – 65% Fox prebuilt", "note": "Pack a USB cable for this wired 65% board. Look for GLO-GMMK2-65-FOX-B for the black prebuilt with Fox linear switches.", "fields": {"connectivity": "USB-C wired", "rgb": true, "switch_type": "Fox (linear)", "hasWireless": false}}],
        ["B0BX6B4K6S", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Redragon CASTOR K631 – White and Grey", "note": "The wired K631 keeps dedicated arrows on a 68-key layout. Check the PRO suffix if you need wireless input.", "fields": {}}],
        ["B0GJ66LNQQ", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Keychron V5 8K – wired 96%", "note": "Verify the switch before ordering. Keychron lists V5W-D4 with tactile Super Banana switches. Confirm the exact SKU if you want linear keys.", "fields": {"switch_type": null}}],
        ["B0FLD91DCH", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "YUNZII B75 PRO – Milk", "note": "The dark grey Milk option has a smooth linear press. Choose this 75% layout for a function row and volume knob.", "fields": {"switch_type": "Milk (linear)"}}],
        ["B09YV3S2RT", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron K3 V2 – Optical Red", "note": "Use compatible Keychron low-profile optical switches only. Standard MX and K3 V3 mechanical switches will not fit.", "fields": {"hot_swap": null, "swapScope": "Keychron low-profile optical only", "rgb": false}}],
        ["B0F9YFY3BF", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron K3 QMK V3 – Banana", "note": "Check for the hot-swappable low-profile mechanical version and its approved switch list. K3 V2 optical switches will not fit.", "fields": {"hot_swap": null, "swapScope": "Compatible low-profile mechanical only", "switch_type": "Banana (tactile)"}}],
        ["B0CMYYKJFN", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Air75 V2 – Gateron Aloe", "note": "The 84-key layout keeps arrows and omits the numpad. Check the Air75 V2 low-profile switch list before ordering replacements.", "fields": {"hot_swap": null, "swapScope": "Air75 V2 compatible low-profile only"}}],
        ["B0G13L834L", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron Q6 Ultra 8K – Brown", "note": "Check polling rates by connection mode and battery estimates by lighting setting. Use Keychron Launcher to configure this ZMK board.", "fields": {"switch_type": "Silk POM Brown (tactile)"}}],
        ["B0DXZ97PCG", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron K10 HE – magnetic", "note": "Match replacement switches to the exact K10 HE edition. Double-Rail and Ultra-Fast Lime versions use different magnetic switches. Standard MX switches will not fit.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic only"}}],
        // R3-D1-I. See docs/R3-D1-I.md. A75 and K673 variants retain separate listing identities.
        ["B0FGGZK4X7", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "ASUS ROG Strix Scope II X – NX Snow V2", "note": "Choose Snow V2 for a linear press on the wired full-size X. Storm V2 has an audible click.", "fields": {"switch_type": "NX Snow V2 (linear)"}}],
        ["B0D2XPQ9KB", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Akko MU01 Mountain Seclusion – 68 keys", "note": "The 65% layout keeps dedicated arrows. Check for the Rosewood linear option before choosing this walnut case for its switch feel.", "fields": {}}],
        ["B0GMR9V158", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Corsair Vanguard AIR 99 Wireless – US OPX", "note": "Check for CH-91HA01B-NA and low-profile OPX optical switches. Verify the polling rate for your connection mode before buying.", "fields": {"switch_type": "OPX low-profile optical"}}],
        ["B0CD31TDHZ", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Leopold FC660MBT – Ash Yellow", "note": "Check the switch code on the box. The Ash Yellow case does not confirm Cherry MX Red. Verify USB input on the selected version if you need a cable.", "fields": {"switch_type": null}}],
        ["B0GL1TWXTF", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "SOLAKAKA A75 Crystal – B0GL1TWXTF", "note": "Listings point to Crystal White. Confirm the selected color and switch together before ordering. The A75 name covers several configurations.", "fields": {"variantHint": "Verify color: Crystal White"}}],
        ["B0GHZ3PHXD", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "SOLAKAKA A75 Crystal – B0GHZ3PHXD", "note": "Listings point to Crystal Pink. Check the switch label on the selected option before choosing between this and the white version.", "fields": {"variantHint": "Verify color: Crystal Pink"}}],
        ["B0DP9V3VBC", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "TMKB T63 – 63 keys, Red", "note": "Check arrow and Delete placement on this 63-key layout before switching from a conventional 61-key board. Red describes the linear switches.", "fields": {}}],
        ["B0CLG95X4G", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Redragon K673 PRO – B0CLG95X4G", "note": "Look for Vintage Blue on the color selector. Verify the linear Red switches separately. This 81-key model has a knob.", "fields": {"variantHint": "Verify color: Vintage Blue"}}],
        ["B0CQ53BKWT", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "AULA F75 – Reaper", "note": "Compare the color swatch with the key layout. Some listings call this blue and white option Ice Blue. Confirm Reaper on the standard F75.", "fields": {}}],
        ["B0DPWX3WTL", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "EPOMAKER × AULA F75 Max – TFT and knob", "note": "Look for the Max with a TFT screen. Confirm the switch on the black version if you want Reaper switches.", "fields": {}}],
        ["B09YZ4L8SJ", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Glorious GMMK 2 White – 65% Fox prebuilt", "note": "Look for GLO-GMMK2-65-FOX-W for the wired white prebuilt with Fox linear switches and RGB lighting.", "fields": {"connectivity": "USB-C wired", "rgb": true, "switch_type": "Fox (linear)", "hasWireless": false}}],
        ["B09LJWWX4Y", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Logitech MX Mechanical – full-size Clicky", "note": "Choose Clicky for audible feedback and a dedicated numpad. Compare Tactile Quiet for shared rooms. Use Bluetooth or Logi Bolt for typing.", "fields": {}}],
        ["B0D631D7N9", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Keychron K10 Max – Banana, check series", "note": "Check the box for Super Banana or Apex Banana. Both versions exist. Confirm the exact switch series before ordering replacements.", "fields": {"switch_type": "Banana (series unconfirmed)"}}],
        ["B09RB7XB8Q", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "HyperX Alloy Origins 65 – Red", "note": "Pack the detachable USB cable for this wired board. Check for HyperX Red if you prefer a linear press over tactile Aqua.", "fields": {"connectivity": "USB wired", "hasWireless": false}}],
        ["B01NAI2TXC", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Redragon K556 – 104 keys, Brown", "note": "Check the socket on your K556 revision before buying five-pin switches. The model name alone does not identify the socket.", "fields": {}}],
        ["B08B5WHYTT", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron K8 – white backlight, Brown", "note": "Look for K8-A3 for a white backlight and tactile Brown switches. Verify the socket separately before ordering replacements.", "fields": {"rgb": false}}],
        ["B0CDX5XGLK", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Redragon K673 PRO – B0CDX5XGLK", "note": "Look for Abyssal Blue and linear Red switches. Compare the keycap photo with the Vintage Blue version before ordering.", "fields": {"variantHint": "Verify color: Abyssal Blue"}}],
        ["B0F43V6CW1", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron C3 Pro 8K – QMK, Brown", "note": "Use Keychron Launcher for remapping. Check the firmware against your preferred editor and confirm the Brown switch series on the box.", "fields": {}}],
        ["B0FG2MWXCJ", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron K5 Version 2 – white backlight", "note": "Check for Banana if you want a tactile Milk POM switch. For replaceable switches, choose the version explicitly marked RGB Hot-Swappable.", "fields": {"rgb": false}}],
        ["B0C3GDTYNJ", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "RK Royal Kludge RK84 Wired – Blue", "note": "This wired 84-key model keeps the function row and arrows. Choose Blue switches only if audible clicks suit your space.", "fields": {}}],
        ["B0DLHK9BDB", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "CHERRY MX 8.2 TKL Wireless – Pink, Brown", "note": "Check the full G80 part number and key legends. Pink models vary by regional layout and Brown switch generation.", "fields": {}}],
        ["B08Z7J4KV3", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Logitech G413 TKL SE – tactile", "note": "This wired model has white LEDs and tactile switches. It keeps the function row without a numpad.", "fields": {"connectivity": "Wired", "rgb": false, "hasWireless": false}}],
        ["B086YD9Z2X", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Logitech K845 – TTC Red", "note": "Look for 920-009859 and TTC Red for this wired full-size keyboard with white backlighting.", "fields": {"rgb": false, "switch_type": "TTC Red (linear)"}}],
        ["B08Y8RSC1Q", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Redragon K630 Dragonborn – 61 keys, Red", "note": "Verify the mechanical Red version and its socket before ordering switches. The magnetic edition uses different hardware.", "fields": {}}],
        // R3-D1-K. See docs/R3-D1-K.md. Keep seller aliases separate from verified features.
        ["B0FY6QGKQM", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "YUNZII B75 Pro Max – Pink Heart, Candy", "note": "Look for the Pro Max with a screen and knob. Confirm the Candy linear option on the Pink Heart model before ordering.", "fields": {"rgb": true, "switch_type": "Candy (linear)"}}],
        ["B0DJNYH3X2", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Akko MU02 Mountain Seclusion – Rosewood", "note": "Choose the MU02 for a dedicated function row. Check the Rosewood option and use USB-C, Bluetooth or the 2.4 GHz receiver.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true}}],
        ["B0DKNWS8X6", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Akko 5098B Prunus Lannesiana – Piano", "note": "Check the blossom design and the V3 Piano Pro option together. Other 5098B finishes come with different switches.", "fields": {}}],
        ["B0DKNSSKQT", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Akko 5098B – verify Ink Green", "note": "Check for Ink Green and Kailh Ice Cream Pink on the same box. Some listings mix in Sakura photos and Piano switch details.", "fields": {"switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B0CVCFFN7X", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Akko Dracula Castle 5075B Plus – Cream Blue", "note": "Look for V3 Cream Blue Pro for a tactile bump. The board supports Bluetooth, 2.4 GHz and wired USB-C.", "fields": {"switch_type": "Cream Blue (tactile)", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true}}],
        ["B0CJ4QSX9T", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Akko 3098B Black and Gold", "note": "Check the label for a Plus suffix before choosing a receiver or spare switches. The finish alone cannot identify the socket.", "fields": {}}],
        ["B0CZ6SMBR4", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Redragon EISA K686 Pro – Blue Himmel", "note": "This compact 98-key layout keeps the number pad. Blue Himmel describes the finish. The switches are linear Red.", "fields": {}}],
        ["B0FR55BYWP", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "K108 Pro – verify brand", "note": "The title names LINGBAO while other records list CORBOBO. Match the model label to the manual before choosing software or relying on a battery rating.", "fields": {"searchAlias": "LINGBAO CORBOBO", "hot_swap": null, "rgb": null}}],
        ["B0DRNHQG82", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "RedThunder K95 – Black and Gold, Pink switches", "note": "Check the photo for numpad and navigation key placement. K95 is a model name. Confirm the Pink linear option on the selected board.", "fields": {}}],
        ["B0C9THQ36P", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "M87 Pro – verify layout and brand", "note": "Womier lists an 87-key TKL with a separate navigation block. Some records name COSTOM. Check the case label and key map before ordering.", "fields": {"layout": null, "brand": "Other", "searchAlias": "Womier COSTOM", "hot_swap": null, "rgb": null}}],
        ["B0DPKQZZ5X", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "AULA F98 Pro – verify screen version", "note": "Look for V3 on the box and check the screen and number pad in a photo of that version. F98 Pro listings mix different displays.", "fields": {"layout": "Compact with numpad", "switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B0C7KFZ5TL", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "ASUS ROG Strix Scope II 96 Wireless – NX Snow", "note": "Look for NXSW on the part label for the NX Snow mechanical version. Confirm the socket before ordering replacement switches.", "fields": {}}],
        ["B0G1Y9TPQN", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "AULA F99 – check Silent option", "note": "For a shared office, check that the selected F99 explicitly says Silent Switch. Case color and sound damping alone cannot establish noise levels.", "fields": {}}],
        ["B0F5W7VRSQ", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "F99 series – verify model", "note": "Check the box for the Pro suffix and the photo for a knob. A LEOBOG switch label alone cannot identify the board or its version.", "fields": {"brand": "Other", "searchAlias": "AULA LEOBOG F99 Pro", "layout": "Compact with numpad", "hot_swap": null, "rgb": null}}],
        ["B0CYZHC69C", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "AULA F75 Cool Black – Greywood", "note": "Check Greywood on the standard F75. Verify the switch generation separately if you need a particular revision.", "fields": {}}],
        ["B0DKN46FXP", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "AULA F99 Pro – knob, black/grey/green", "note": "Check the black, grey and green finish and the knob. Verify the switch name separately on the selected F99 Pro.", "fields": {}}],
        ["B0D14N2QZF", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "AULA F75 Pro – side-printed Reaper", "note": "Check the right-hand key column in the photo. Choose the side-printed Reaper option if you want those switches.", "fields": {}}],
        ["B0F1T7D29Q", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "AULA F75 Pro – Line Black", "note": "Line Black identifies the finish. Check the switch label separately before choosing this side-printed version.", "fields": {}}],
        ["B0D3F69XSP", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "EPOMAKER × AULA F75 – Black Gradient, Reaper", "note": "Check for the standard F75 with Reaper switches. If you need a screen, compare the Max version before ordering.", "fields": {}}],
        ["B09RYHRD5S", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Ducky One 3 TKL Daybreak – MX Black", "note": "Pack a USB-C cable. Check DKON2187ST-AUSPDDBBHHC1 for the Daybreak TKL with linear Cherry MX Black switches.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B09RYVRTFS", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Ducky One 3 TKL Matcha – MX Brown", "note": "Choose the 87-key Matcha for tactile Brown switches without a numpad. Bring the USB-C cable for this wired board.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B0BSNZ37C9", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Ducky One 3 TKL Aura – MX Red", "note": "Check the regional part number and legends on the box. Keycap construction varies across listings. Pack a USB cable.", "fields": {"connectivity": "USB wired", "hasWireless": false}}],
        ["B09Y2F7CQ2", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Ducky One 3 TKL Classic – MX Brown", "note": "This wired TKL has a detachable USB-C cable. Check for the Brown option if you prefer tactile feedback.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B0F1ZW5BGT", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Newmen GM611 – 61 keys, Red", "note": "Check the arrow shortcuts on this wired 60% board. Rainbow lighting alone does not confirm per-key color control. Verify the socket before buying switches.", "fields": {}}],
        // R3-D1-M. See docs/R3-D1-M.md. Keep seller aliases separate from verified features.
        ["B07M66R9DG", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Anne Pro 2 – 61 keys", "note": "Check the switch label on this 61-key Anne Pro 2. Use Bluetooth for travel and confirm the cable mode for your computer.", "fields": {"connectivity": "Bluetooth / Wired", "hasWireless": true}}],
        ["B07W3KPM97", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Black 60% keyboard – verify model", "note": "The listing mentions CORN and Anne Pro 2. Verify the model label, Gateron Red option and software provider before installing a driver.", "fields": {"brand": "Other", "searchAlias": "CORN Anne Pro 2", "switch_type": null, "connectivity": null, "hot_swap": null, "rgb": null, "hasWireless": null}}],
        ["B0CP5SZ2JB", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "White 63-key keyboard – DK63 or T63", "note": "Check for DIERYA or TMKB and match the model underneath to the receiver. Verify the red switch option and input modes.", "fields": {"brand": "Other", "searchAlias": "DIERYA TMKB", "layout": "63 keys", "switch_type": null, "connectivity": null, "hot_swap": null, "rgb": null, "hasWireless": null}}],
        ["B0FX4BTD9T", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "MINI60 HE – verify Pro edition", "note": "Listing names include AULA and CORBOBO. Verify the Pro suffix and compatible magnetic switch list. Check polling rates for the connection you plan to use. Standard MX switches are incompatible.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only", "brand": "Other", "searchAlias": "AULA CORBOBO", "connectivity": null, "rgb": null, "hasWireless": null}}],
        ["B0F62XJWMF", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "WIN60 HE – verify Pro edition", "note": "Listing names include AULA and CORBOBO. Confirm the exact WIN60 HE revision and approved magnetic switches. Standard MX switches will not work in this magnetic board.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only", "brand": "Other", "searchAlias": "AULA CORBOBO", "rgb": null}}],
        ["B0DTG6KXDB", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "HITIME x XVX H61 – Kanagawa, linear", "note": "Pack the cable with this H61. Check the socket before ordering five-pin replacements.", "fields": {}}],
        ["B0BSP3XGQY", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Ducky One 3 SF Aura – White", "note": "Choose the SF layout for dedicated arrows. Check the white model code and Baby Kangaroo switch option before ordering.", "fields": {"connectivity": "USB-C wired", "switch_type": null, "hasWireless": false}}],
        ["B0BTDGXZ9V", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Ducky One 3 Mist Grey – verify layout", "note": "Count the keys before choosing a case. Records disagree between 61 and 87 keys. Check for DKON2187ST-BUSPDMIWHHC2 for the TKL Brown version.", "fields": {"layout": null, "switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B09Y2D5BBR", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Ducky One 3 Mini Classic – Black, MX Red", "note": "Match DKON2161ST-RUSPDCLAWSC1 to the black Mini Red configuration. Check the keycap specification for this exact model.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B09Y2JNTPS", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Ducky One 3 Mini Pure White – verify switch", "note": "Records disagree on the switch. Check the US model code after DKON2161ST- for P (Speed Silver) or C (clicky Blue).", "fields": {"switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B09Y2KY2NV", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Ducky One 3 TKL Pure White – MX Brown", "note": "Choose the white TKL for a function row and tactile Brown switches. Bring its detachable USB-C cable.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B0BWZLQFL4", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Ducky One 3 Mini Aura – MX Blue", "note": "Check for DKON2161ST-CUSPDABAAAC1 if you want the clicky Blue Mini Aura. Verify keycap construction on the box.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B08KGQM8D6", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Renewed · Glorious GMMK Compact – Black, Brown", "note": "Renewed listing. Review the seller, condition, included cable and warranty before comparing it with a new GMMK.", "fields": {"condition": "Renewed", "hot_swap": null, "rgb": null}}],
        ["B0877DQJJR", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Glorious GMMK White Ice – 60% Gateron Brown", "note": "Look for GLO-GMMK-COM-BRN-W for the white 61-key prebuilt with Gateron Brown switches. Pack a USB cable.", "fields": {"layout": "60%", "switch_type": "Gateron Brown (tactile)", "rgb": true, "connectivity": "USB wired", "hasWireless": false}}],
        ["B0FQBTRTFY", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Redragon FIZZ K617 HE – Black with strap", "note": "Check for the HE strap version and its switch compatibility list. Do not order ordinary mechanical switches for it.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only", "connectivity": "USB-C wired", "hasWireless": false}}],
        ["B0B1F47J8W", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Renewed · HyperX Alloy Origins 65 – Red", "note": "Renewed Alloy Origins 65. Confirm the 65% layout, condition, USB cable and seller warranty on the selected listing.", "fields": {"condition": "Renewed", "hot_swap": null, "rgb": null}}],
        ["B07W86N3JV", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "HyperX Alloy Origins – Full Size, HyperX Red", "note": "This 104-key Alloy Origins includes a numpad. The detachable USB-C cable helps with transport, but the board still needs full-size desk space.", "fields": {"connectivity": "USB-C wired", "layout": "Full Size", "hasWireless": false}}],
        ["B0DY1BYPHH", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron K8 HE – White, QMK and Launcher", "note": "Match the white K8 HE to its approved magnetic switches. Check Lime or Double-Rail before buying spares. Use Keychron Launcher over USB for remapping.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only"}}],
        ["B0DY1DXBW4", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron K8 HE – Black, QMK and Launcher", "note": "Match the black K8 HE to its approved magnetic switches. Check Lime or Double-Rail before buying spares. Use Keychron Launcher over USB for remapping.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only"}}],
        ["B0BW4TR6KM", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Leopold FC750RBT – White/Pink, MX Red", "note": "Look for FC750RBTR/ELPPD for linear Red switches. The matching model supports Bluetooth and wired USB-C.", "fields": {"connectivity": "Bluetooth / USB-C wired", "hasWireless": true}}],
        ["B0BW4Q8QC1", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Leopold FC750RBT – White/Pink, MX Brown", "note": "Check FC750RBTN/ELPPD for tactile Brown switches. Verify the code before choosing between the two white and pink boards.", "fields": {"connectivity": "Bluetooth / USB-C wired", "hasWireless": true}}],
        ["B08HR68MQZ", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Corsair K100 RGB – US, MX Speed Silver", "note": "Check CH-912A014-NA for the North American Cherry MX Speed version. Verify the switch label before choosing a K100.", "fields": {"connectivity": "USB wired", "hasWireless": false}}],
        ["B0CLHC34YW", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "CHERRY KC 200 MX – MX2A Brown, Black/Bronze", "note": "Look for G80-3950LIBUS-2 for the black and bronze US model with tactile MX2A Brown switches.", "fields": {"connectivity": "USB-A wired", "rgb": false, "hasWireless": false}}],
        ["B0CLH96LY4", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "CHERRY KC 200 MX – MX2A Silent Red, White/Silver", "note": "Choose G80-3950LHBUS-1 for MX2A Silent Red switches. Silver describes the finish on this white US model.", "fields": {"connectivity": "USB-A wired", "rgb": false, "hasWireless": false}}],
        // R3-D1-O. See docs/R3-D1-O.md. Keep seller aliases separate from verified features.
        ["B0DXZPH1GN", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron K10 HE – verify magnetic edition", "note": "Check for Double-Rail Nebula or Lime before ordering spares. Match the keyboard edition to its approved magnetic switches.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only"}}],
        ["B0DXZF4D4S", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "Keychron K10 HE – White, wood trim", "note": "The white frame does not identify the socket. Match replacement magnetic switches to the exact K10 HE edition.", "fields": {"hot_swap": null, "swapScope": "Edition-specific magnetic switches only"}}],
        ["B0G5F43GXK", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron C3 HE – wired TKL", "note": "For C3H-H1, use only Keychron Ultra-fast Lime magnetic switches.", "fields": {"swapScope": "C3H-H1 accepts Ultra-fast Lime only"}}],
        ["B0DCHKYNWF", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK 3 – White, verify condition", "note": "Verify the condition, seller warranty and included accessories on this white GMMK 3 listing.", "fields": {"connectivity": "USB-C wired", "hot_swap": null, "rgb": null, "hasWireless": false}}],
        ["B0DCH5GHVR", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK 3 HE – Black, full size", "note": "This model accepts 3-pin and 5-pin MX mechanical switches. Use Glorious HE switches for magnetic operation.", "fields": {"connectivity": "USB-C wired", "hot_swap": true, "swapScope": "3/5-pin MX or Glorious HE", "hasWireless": false}}],
        ["B0B169JSRT", {"grade": "B", "priority": true, "auditPriority": "P0", "name": "SteelSeries Apex 9 TKL – OptiPoint optical", "note": "Use SteelSeries OptiPoint switches only. Standard MX and other optical switches are incompatible.", "fields": {"connectivity": "USB wired", "hot_swap": null, "swapScope": "SteelSeries OptiPoint only", "switch_type": "OptiPoint optical", "hasWireless": false}}],
        ["B0DGZLHN8G", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "SteelSeries Apex Pro TKL Gen 3 – Wired", "note": "Check for the wired Gen 3 TKL with OmniPoint 3.0 before choosing this listing.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B07RWDX9TW", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "SteelSeries Apex 7 – verify layout", "note": "Listings disagree on the layout. Model 64636 has a number pad. Confirm the box and key layout before choosing a case.", "fields": {"layout": null, "switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B07VFK33Q6", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "SteelSeries Apex 7 TKL – verify 64646", "note": "Look for 64646 and the US TKL layout before choosing the Red switch option.", "fields": {"connectivity": "USB wired", "hasWireless": false}}],
        ["B07TGQ7CNF", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "SteelSeries Apex 7 TKL – Linear Red", "note": "This wired TKL uses linear Red switches. Expect some noise when keys bottom out.", "fields": {"connectivity": "USB wired", "hasWireless": false}}],
        ["B0FRPGVP9G", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Razer Huntsman V3 Pro TKL 8KHz – Black", "note": "Check for RZ03-0552 and the 8 kHz label. Connect with the supplied USB cable.", "fields": {"connectivity": "USB-C wired", "hasWireless": false}}],
        ["B0FH7QJ6QQ", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Razer BlackWidow V4 Low Profile TKL HyperSpeed – Orange", "note": "For wired input, select wired mode and connect the USB cable. This listing specifies low-profile Orange switches.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB wired", "switch_type": "Low-profile Orange (tactile)", "hasWireless": true}}],
        ["B0CH3MRGK7", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Corsair K70 CORE RGB – US, with palm rest", "note": "Match CH-910981E-NA to the full-size keyboard with palm rest.", "fields": {}}],
        ["B0D7J5XVXG", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Corsair K70 CORE TKL – Wired", "note": "Choose CH-911911E-NA for the wired TKL and check the US key layout.", "fields": {}}],
        ["B0D7J3T8LH", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Corsair K70 CORE TKL Wireless", "note": "Choose Bluetooth for device pairing, the 2.4 GHz receiver for gaming or USB for wired input.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB wired", "hasWireless": true}}],
        ["B07QQB9VCV", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Logitech G PRO – GX Blue Clicky", "note": "Look for 920-009388 and GX Blue Clicky. The detachable cable is for wired input.", "fields": {"connectivity": "USB wired", "switch_type": "GX Blue (clicky)", "hasWireless": false}}],
        ["B098J8XTLG", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Logitech G PRO – League of Legends Edition", "note": "Check the League of Legends edition for tactile GX switches and a detachable cable.", "fields": {"connectivity": "USB wired", "switch_type": "GX Tactile", "hasWireless": false}}],
        ["B0D1G53TZ2", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Logitech G915 X Wired – GL Red Linear", "note": "Check 920-012950 for the wired linear G915 X. A wireless connection requires a different model.", "fields": {}}],
        ["B09LK2Q3HL", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Logitech MX Mechanical – Full Size, Linear", "note": "Use Bluetooth or Logi Bolt for typing. USB-C charges the keyboard.", "fields": {}}],
        ["B0FZMMNZ95", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Bulk packaging · Logitech MX Mechanical – Tactile Quiet", "note": "Confirm the condition, seller warranty and whether a Bolt receiver is included before ordering this bulk pack.", "fields": {"hot_swap": null, "rgb": null}}],
        ["B0G13JTSY9", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Keychron Q6 Ultra 8K – verify switch", "note": "The listing mixes switch codes. Check the box for Q6U-M4 (Banana) or Q6U-M1 (Red) before ordering.", "fields": {"switch_type": null, "hot_swap": null, "rgb": null}}],
        ["B0G13KDQRW", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron Q6 Ultra 8K – Silk POM Brown", "note": "For Q6U-M3 Brown, use USB or 2.4 GHz for up to 8 kHz. Bluetooth runs at 125 Hz.", "fields": {"switch_type": "Silk POM Brown (tactile)"}}],
        ["B0G13KFDFQ", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron Q6 Ultra 8K – Silk POM Red", "note": "Match Q6U-M1 to Silk POM Red. Use Keychron Launcher with the ZMK firmware. Bluetooth runs at 125 Hz.", "fields": {"switch_type": "Silk POM Red (linear)"}}],
        ["B0G3FWCFPP", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron V6 Ultra 8K – Red", "note": "Use Keychron Launcher for the V6 Ultra. Choose wired or 2.4 GHz mode for up to 8 kHz.", "fields": {}}],
        // R3-D1-Q. See docs/R3-D1-Q.md. Keep seller aliases separate from verified features.
        ["B0D4YKXSPD", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron Q1 HE – Double-Rail magnetic", "note": "Use USB-C for wired input. This Q1 HE takes Gateron Double-Rail magnetic switches only.", "fields": {"hot_swap": null, "swapScope": "Gateron Double-Rail magnetic only", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true}}],
        ["B0FN3FZX1S", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Keychron K3 V2 – RGB, verify optical switch", "note": "Check the switch label on the RGB K3 V2. Records disagree between Optical Red and Optical Brown.", "fields": {"hot_swap": null, "swapScope": "Verify low-profile optical version", "switch_type": "Low-profile optical", "rgb": null}}],
        ["B09GG1ZD6V", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron K3 V2 – White LED, Optical Brown", "note": "Look for K3-D3 and white backlighting. Match the original low-profile optical switch.", "fields": {"hot_swap": null, "swapScope": "K3 V2 low-profile optical only", "rgb": false}}],
        ["B096S17LLZ", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "GK61 / SK61 – Milan, verify model", "note": "Records mention GTSP and Guffercty kred. Verify the model and Gateron Optical Yellow socket before choosing software or switches.", "fields": {"hot_swap": null, "swapScope": "Verify optical socket", "brand": "Other", "searchAlias": "GTSP Guffercty kred", "rgb": null}}],
        ["B0DP42TFQL", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "NuPhy Air75 HE – low-profile magnetic", "note": "Match the Air75 HE to an approved low-profile magnetic switch before buying spares.", "fields": {"hot_swap": null, "swapScope": "Air75 HE low-profile magnetic only"}}],
        ["B0GD7FLJFF", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Keychron J2 HE 8K – Ultra-fast Lime", "note": "Check the J2 HE switch list for Ultra-fast Lime before ordering replacements.", "fields": {"hot_swap": null, "swapScope": "Verify Ultra-fast Lime compatibility"}}],
        ["B0F1D8Y8G6", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Jet 75 – White, verify maker", "note": "Listing names include JOMKIZ and MCHOSE. Verify the maker and model on the white Jet 75 before downloading software.", "fields": {"hot_swap": null, "swapScope": "Verify magnetic socket", "brand": "Other", "searchAlias": "JOMKIZ MCHOSE", "rgb": null}}],
        ["B0F1MWG455", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Jet 75 – Black, verify maker", "note": "Listing names include JOMKIZ and MCHOSE. Check the label on the black Jet 75 and confirm the support provider.", "fields": {"hot_swap": null, "swapScope": "Verify magnetic socket", "brand": "Other", "searchAlias": "JOMKIZ MCHOSE", "rgb": null}}],
        ["B0G4TFGJC3", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "HERO 99 – verify manufacturer", "note": "Records mention Strikonx and AULA. Confirm the manufacturer on the underside of this HERO 99 before choosing a driver.", "fields": {"hot_swap": null, "swapScope": "Verify magnetic socket", "brand": "Other", "searchAlias": "Strikonx AULA", "rgb": null}}],
        ["B0CK43NCL2", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Renewed · Razer BlackWidow V4 – Green", "note": "Renewed BlackWidow V4. Check the wrist rest, condition and seller warranty.", "fields": {"connectivity": "USB wired", "layout": "Full Size", "condition": "Renewed", "hasWireless": false}}],
        ["B08M38ZWPS", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Renewed · Razer BlackWidow V3 – Green", "note": "Check the number pad, Green switch label, wrist rest and seller warranty before ordering.", "fields": {"connectivity": "USB wired", "layout": "Full Size", "condition": "Renewed", "hasWireless": false}}],
        ["B08HMNS8B3", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Renewed · HyperX Alloy Origins Core – Aqua", "note": "Check the Aqua switch label, cable and return policy. A slim case does not identify a low-profile switch.", "fields": {"connectivity": "USB wired", "condition": "Renewed", "hasWireless": false}}],
        ["B0891L5SS3", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Renewed · HyperX Alloy Origins – verify layout", "note": "A compact chassis can still have a number pad. Verify the product code, layout and warranty.", "fields": {"layout": null, "condition": "Renewed"}}],
        ["B095ST5TSW", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Renewed · HyperX Alloy Origins 60 – Red", "note": "For this renewed 60% model, check the USB cable, keycaps and return terms.", "fields": {"connectivity": "USB wired", "condition": "Renewed", "hasWireless": false}}],
        ["B0DCHR635V", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Renewed · Glorious GMMK 3 – Black, full size", "note": "Renewed GMMK 3. Confirm the exact build, accessories and warranty separately.", "fields": {"connectivity": "USB wired", "condition": "Renewed", "hasWireless": false}}],
        ["B0D82LCXWP", {"grade": "C", "priority": false, "auditPriority": "P1", "name": "Renewed · CHERRY KC 200 MX – Bronze, MX2A Brown", "note": "Check the renewed listing for MX2A Brown and verify the seller warranty.", "fields": {"connectivity": "USB wired", "condition": "Renewed", "hasWireless": false}}],
        ["B0DQRCRS1G", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Renewed · Razer BlackWidow V4 Mini HyperSpeed – Orange", "note": "Check for the wireless receiver, socket wear and return window. Match parts to the 65% Mini.", "fields": {"connectivity": "Bluetooth / 2.4 GHz", "condition": "Renewed", "hasWireless": true}}],
        ["B0CN1MS518", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Renewed · Logitech MX Mechanical Mini for Mac – Space Gray", "note": "Use Bluetooth for typing and USB-C for charging. Confirm the Mac key layout, included accessories and warranty.", "fields": {"connectivity": "Bluetooth", "condition": "Renewed", "hasWireless": true}}],
        ["B0DCVPGB9N", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron K2 HE – check Black, K2H-F1", "note": "Check K2H-F1 and the original switch version before buying spares for the black board. Version 1 uses Double-Rail switches. Version 2 uses Lime.", "fields": {"hot_swap": null, "swapScope": "Version 1 Double-Rail or version 2 Lime only"}}],
        ["B0DCVSBSQG", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Keychron K2 HE – check White, K2H-Q1", "note": "Verify the white K2 HE model code and match its magnetic switch generation. Version 1 uses Double-Rail switches. Version 2 uses Lime.", "fields": {"hot_swap": null, "swapScope": "Version 1 Double-Rail or version 2 Lime only"}}],
        ["B0DT43NNNF", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "AULA WIN68 HE – 68 keys", "note": "Check the WIN68 HE edition and arrow cluster before choosing a keycap set.", "fields": {"hot_swap": null, "swapScope": "Verify WIN68 HE magnetic switch list"}}],
        ["B0F191HYH2", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "AULA HERO 68 HE – verify 68-key version", "note": "AULA lists the 68-key HERO 68 HE as 65%. Check the arrow cluster and exact edition before ordering a case.", "fields": {"hot_swap": null, "swapScope": "Verify HERO 68 HE switch list", "layout": "65%", "rgb": null}}],
        ["B08HR74WV4", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Corsair K100 RGB – US, OPX optical", "note": "Match CH-912A01A-NA to the full-size US OPX version. The Speed Silver model uses different switches.", "fields": {"layout": "Full Size"}}],
        ["B0FKHPRZ45", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Corsair VANGUARD PRO 96 – MGX magnetic", "note": "Check magnetic switch compatibility for the PRO 96 and recalibrate after replacement.", "fields": {"hot_swap": null, "swapScope": "Compatible magnetic switches only. Recalibrate after replacement."}}],
        // R3-D1-S. Model and listing evidence in docs/R3-D1-S.md.
        ["B0FFG49DGP", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Air75 V3 – Black, Blush Nano", "note": "Check for Black and Blush Nano on the V3 box.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 3.0 or NuPhy Panda Nano."}}],
        ["B0G24YWPPM", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Node75 – Low-profile, 84 keys", "note": "Check the profile first. The gray listing mentions Blush Nano. Confirm the switch on the box.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 3.0 or NuPhy Panda Nano."}}],
        ["B0FLDHKMWX", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Akko 5075B VIA – Black barebones kit", "note": "This VIA kit needs switches and keycaps. Check the PCB version.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "barebones": true, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": null}}],
        ["B0FKLTZL13", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "LOFREE Flow2 – Silver, 100 keys, Void", "note": "Look for the 100-key Flow2 with Void silent linear switches.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "switch_type": "Void (silent linear)", "swapScope": "Check Flow2 switch compatibility before ordering replacements."}}],
        ["B0FFFZ7R2K", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "NuPhy Air75 V3 – White, Blush Nano", "note": "Match White and Blush Nano on the V3 label.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 3.0 or NuPhy Panda Nano."}}],
        ["B0FFGSRLR2", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "NuPhy Air75 V3 – Black, Red Nano", "note": "Check for Red Nano on the black V3.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 3.0 or NuPhy Panda Nano."}}],
        ["B0CMXC46KH", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Air75 V2 – Brown", "note": "Check the V2 Brown switch label before ordering replacements.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 2.0, Cowberry, Moss, Aloe or Wisteria."}}],
        ["B0CMYYQDST", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "NuPhy Air75 V2 – White, Brown", "note": "Match the white V2 with low-profile Brown switches.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 2.0, Cowberry, Moss, Aloe or Wisteria."}}],
        ["B0DZMLL649", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Kick75 – Low-profile, 80 keys, Blush Nano", "note": "Changing to high profile requires conversion parts.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 3.0 or NuPhy Panda Nano."}}],
        ["B0D5PWYM8X", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Halo75 V2 – Black, Lemon 55gf", "note": "Match the black Halo75 V2 with Lemon 55gf.", "fields": {"switch_type": "Lemon 55gf"}}],
        ["B0DGQ4XG27", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "NuPhy Air75 V2 – Black, Moss", "note": "Check for Moss on the black Air75 V2.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Gateron 2.0, Cowberry, Moss, Aloe or Wisteria."}}],
        ["B09YZ3BNYP", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Glorious GMMK 2 – Black, 96% Fox prebuilt", "note": "Match the 96% Fox prebuilt with a number pad.", "fields": {"switch_type": "Fox (linear)"}}],
        ["B09963YS4P", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK PRO – Black barebones kit", "note": "The black PRO frame needs switches and keycaps.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "barebones": true, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": null}}],
        ["B09YZ3WTZ8", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK 2 – Black, 65% ANSI barebones kit", "note": "Check for the black 65% barebones frame.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "barebones": true, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": null}}],
        ["B0DCHP3ZSD", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK 3 – White, 75% wired prebuilt", "note": "Match the white wired GMMK 3 with Fox switches.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "switch_type": "Fox"}}],
        ["B09YZ538FY", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK 2 – White, 65% ANSI barebones kit", "note": "Confirm the white 65% barebones frame.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "barebones": true, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": null}}],
        ["B0DCGT7P3H", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK 3 – Black, full-size barebones kit", "note": "Check for the 100% mechanical barebones version.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "barebones": true, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": null}}],
        ["B0DDR3YLQS", {"grade": "B", "priority": false, "auditPriority": "P2", "name": "Glorious GMMK 3 PRO – Silver, 75% wireless MX", "note": "Check the FOX-WL-SIL-US suffix for the wireless MX model. Hall effect features require a different version.", "fields": {}}],
        ["B0DCHKHZNS", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Glorious GMMK – Black, verify model", "note": "Records disagree between GMMK 3 and GMMK PRO. Match the part number on the box before choosing a version.", "fields": {"layout": null, "hot_swap": null, "switch_type": null, "rgb": null, "connectivity": null, "hasWireless": null, "searchAlias": "GMMK 3 GMMK PRO", "purchasePaused": true, "url": "", "link": ""}}],
        ["B01MSVHZTT", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK – Original TKL barebones kit", "note": "Use 3-pin switches. Check the USB connector on the frame before ordering a cable.", "fields": {"connectivity": "Wired", "hasWireless": false, "barebones": true, "hot_swap": true, "swapScope": "3-pin hot-swap only", "switch_type": null}}],
        ["B09WRSX7JX", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK PRO – Black, Fox prebuilt", "note": "The PRO prebuilt includes Fox linear switches and keycaps.", "fields": {"connectivity": "Wired", "hasWireless": false, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": "Fox (linear)", "excludeSwitchGrid": true}}],
        ["B09966HJT6", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "Glorious GMMK PRO – White barebones kit", "note": "Confirm the finish and buy switches and keycaps separately.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "barebones": true, "hot_swap": true, "swapScope": "5-pin hot-swap sockets", "switch_type": null}}],
        ["B0DP2W7BRF", {"grade": "B", "priority": false, "auditPriority": "P1", "name": "LOFREE Flow Lite84 – Off-White, Specter", "note": "Check the Specter compatibility list for Flow Lite84.", "fields": {"swapScope": "Low-profile sockets. Check Flow Lite84 compatibility separately from Flow2."}}],
        ["B0FKVBZ2PD", {"grade": "C", "priority": true, "auditPriority": "P0", "name": "Glorious GMBK 75% – Membrane keyboard", "note": "Membrane keyboard with MX-compatible keycaps. Switches cannot be swapped.", "fields": {"connectivity": "USB-C wired", "hasWireless": false, "referenceOnly": true, "switch_type": "Membrane", "hot_swap": false, "purchasePaused": true, "url": "", "link": ""}}],
        // R3-D1-U. Listing evidence and compatibility limits in docs/R3-D1-U.md.
        ["B0G1SJCCP9", {"name": "Redragon CASTOR K631 HE – 68 keys, strap edition", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check for the wired HE model with 68 keys and a strap.", "fields": {"hot_swap": null, "swapScope": "Check K631 HE magnetic switch compatibility."}}],
        ["B098785CL3", {"name": "Redragon HORUS K618 – Low-profile Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Some sellers use K618 PRO. Match the model label and low-profile Red switches.", "fields": {"hot_swap": null, "swapScope": "Verify the K618 low-profile socket before ordering switches.", "searchAlias": "K618 PRO"}}],
        ["B0DBV65LH9", {"name": "Keychron K3 V3 – RGB, low-profile Red", "grade": "B", "priority": true, "auditPriority": "P0", "note": "Check K3X-H1 and the RGB hot-swap option. Use low-profile Red switches.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap only: Keychron Milk POM or compatible Gateron or Keychron mechanical switches. Optical switches will not fit."}}],
        ["B08LSJ4RHH", {"name": "Keychron K3 V2 – White backlight, low-profile Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "K3A3 originally used Gateron Brown. Confirm the maker on the box before buying.", "fields": {"hot_swap": null, "swapScope": "Check the mechanical edition. The optical hot-swap socket is different."}}],
        ["B0DM8QFPWG", {"name": "Keychron K3 V3 – RGB, check Banana option", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Verify the Banana switch and hot-swap option separately on K3X-B4.", "fields": {"hot_swap": null, "swapScope": "Check the exact K3X-B4 PCB before swapping switches.", "switch_type": "Low-profile mechanical"}}],
        ["B08QTXDBJ8", {"name": "Razer Huntsman V2 Analog – Black", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check RZ03-0361. The wrist rest attaches magnetically. The switches are analog optical.", "fields": {"hot_swap": null, "swapScope": "Analog optical switches. Check V2 Analog compatibility.", "layout": "Full Size", "connectivity": "Wired", "hasWireless": false}}],
        ["B0FFJDH7GM", {"name": "Razer Huntsman Mini – Mercury, linear optical", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Match Mercury and Linear Optical on the 60% Mini box.", "fields": {"hot_swap": null, "swapScope": "Check compatibility with Huntsman Mini optical switches.", "connectivity": "USB-C wired", "hasWireless": false}}],
        ["B07ZGDD6B1", {"name": "SteelSeries Apex 5 – Hybrid Blue, membrane actuation", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Hybrid Blue combines a mechanical click with membrane actuation. Check the regional layout.", "fields": {"hot_swap": null, "swapScope": "Hybrid membrane actuation. Standard MX switches will not fit.", "layout": "Full Size", "connectivity": "Wired", "hasWireless": false, "hybrid": true, "switch_type": "Hybrid Blue (membrane actuation)"}}],
        ["B0G3TGDDNW", {"name": "ProtoArc K310 Pro – Low-profile Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Use Bluetooth or the 2.4 GHz receiver. The USB-C port is listed for charging.", "fields": {"hot_swap": null, "swapScope": "Verify the K310 Pro low-profile switch assembly."}}],
        ["B09G9SZTZZ", {"name": "CHERRY MX 10.0N RGB – US, Low Profile Speed", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match G8A-25010LVBUS-2 and the low-profile Speed switch.", "fields": {"hot_swap": null, "swapScope": "Check the MX Low Profile Speed footprint.", "layout": "Full Size", "connectivity": "Wired", "hasWireless": false}}],
        ["B0BZWLX9VN", {"name": "CHERRY MV 3.0 – White, VIOLA", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for MV 3.0 and VIOLA on the box before buying replacement parts.", "fields": {"hot_swap": null, "swapScope": "Check VIOLA compatibility before ordering parts."}}],
        ["B0FJRGTFF3", {"name": "TMKB T68-C HE – 68 keys with dedicated arrows", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Check the 68-key layout and dedicated arrows instead of relying on the percentage.", "fields": {"hot_swap": null, "swapScope": "Check T68-C magnetic switch compatibility.", "connectivity": "USB-C wired", "hasWireless": false, "layout": "68-key", "switch_type": "Hall Effect magnetic"}}],
        ["B0DB1WY5L9", {"name": "Logitech G915 X LIGHTSPEED – Black, GL Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for 920-012696 and LIGHTSPEED on the linear version.", "fields": {"hot_swap": null, "swapScope": "Verify the low-profile GL switch assembly.", "layout": "Full Size"}}],
        ["B0G4TZN7NJ", {"name": "LEOBOG A80 RT – 75% magnetic", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the RT suffix and sensor compatibility before choosing magnetic switches.", "fields": {"hot_swap": null, "swapScope": "Check the A80 RT magnetic sensor and switch pairing."}}],
        ["B0D1G3NYJJ", {"name": "Logitech G915 X – Wired, GL Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Match 920-012937 and the wired GL Tactile version.", "fields": {"hot_swap": null, "swapScope": "Verify the low-profile GL switch assembly.", "layout": "Full Size", "switch_type": "GL Brown (tactile)"}}],
        ["B0FYDG91JK", {"name": "Keychron J1 (KJ1) – White, low-profile Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the full KJ1 part code for the white J1 with Red switches.", "fields": {"hot_swap": null, "swapScope": "Low-profile mechanical. Check the J1 PCB for hot-swap support.", "brand": "Keychron"}}],
        ["B0FYDFJGHK", {"name": "Keychron J1 (KJ1) – Black, low-profile Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match the black J1 with Red switches and verify the full KJ1 code.", "fields": {"hot_swap": null, "swapScope": "Low-profile mechanical. Check the J1 PCB for hot-swap support.", "brand": "Keychron"}}],
        ["B0GK8ZFLVJ", {"name": "Keychron K3 Max SE – Low-profile, tri-mode", "grade": "B", "priority": true, "auditPriority": "P0", "note": "A Banana option is listed. Check the switch on the box before choosing a replacement.", "fields": {"hot_swap": null, "swapScope": "Low-profile hot-swap. Check K3 Max SE compatibility before ordering replacement switches.", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "switch_type": "Low-profile mechanical"}}],
        ["B07MNNC2VJ", {"name": "Filco Stingray Ninja – Verify model and key count", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing could refer to an 87-key or 104-key version. Verify FKBS87XMRL/EFB or FKBS104XMRL/EFB on the label.", "fields": {"hot_swap": null, "swapScope": "Verify the exact Stingray model first.", "purchasePaused": true, "layout": null, "switch_type": null, "link": "", "url": ""}}],
        ["B0D4RKYZJ5", {"name": "SteelSeries Apex Pro Gen 3 – Full size", "grade": "B", "priority": false, "auditPriority": "P1", "note": "OmniPoint 3.0 covers the main typing area. The number pad, arrows and function keys use standard Red switches.", "fields": {"hot_swap": null, "swapScope": "Mixed switch types. Confirm the key position before ordering parts.", "layout": "Full Size", "connectivity": "Wired", "hasWireless": false, "switch_type": "OmniPoint 3.0 (main typing area)"}}],
        ["B07SVJJCP3", {"name": "SteelSeries Apex Pro – Check model 64626", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Verify 64626 and the hardware generation. Firmware features alone cannot identify the edition.", "fields": {"hot_swap": null, "swapScope": "Verify the OmniPoint generation before ordering parts.", "layout": "Full Size", "connectivity": "Wired", "hasWireless": false}}],
        ["B0CG7FQML2", {"name": "Razer Huntsman V3 Pro – Full size", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match the full-size V3 Pro and check the exact model before assuming an 8K edition.", "fields": {"hot_swap": null, "swapScope": "Check compatibility with Gen-2 analog optical switches.", "layout": "Full Size", "connectivity": "USB-C wired", "hasWireless": false, "switch_type": "Analog Optical Gen-2"}}],
        ["B0FH7V1TRN", {"name": "Razer BlackWidow V4 Low-profile HyperSpeed – Yellow", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Select Wired mode for USB input and check for low-profile Yellow switches.", "fields": {"hot_swap": null, "swapScope": "Check for the low-profile Yellow assembly.", "layout": "Full Size", "switch_type": "Low-profile Yellow (linear)", "excludeSwitchGrid": true, "connectivity": "Bluetooth / 2.4 GHz / USB wired", "hasWireless": true}}],
        ["B09LK63PKB", {"name": "Logitech MX Mechanical Mini for Mac – Pale Gray", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for the pale gray Mac edition with Tactile Quiet switches. USB-C is listed for charging.", "fields": {"hot_swap": null, "swapScope": "Verify the Mac edition and low-profile switch assembly."}}],
        // R3-D1-W. Listing evidence and compatibility limits in docs/R3-D1-W.md.
        ["B09LJTPXCF", {"name": "Logitech MX Mechanical Mini Wireless – Clicky", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check 920-010552 for Clicky. USB-C charges the keyboard.", "fields": {"swapScope": "Low-profile switches. Check the exact Mini assembly."}}],
        ["B08FQTGFT5", {"name": "Razer BlackWidow V3 – Quartz Green", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match the wired Quartz edition to RZ03-03541800-R3M1.", "fields": {"swapScope": "Green mechanical switches. Check the V3 assembly before replacing parts.", "layout": "Full Size"}}],
        ["B0C6RK64Z2", {"name": "Razer BlackWidow V4 – Green", "grade": "B", "priority": true, "auditPriority": "P0", "note": "Check RZ03-04690200-R3U1 for the wired Green model.", "fields": {"swapScope": "Clicky mechanical switches with a fixed actuation point.", "layout": "Full Size"}}],
        ["B0D4NMMFXB", {"name": "Razer BlackWidow V4 Pro – Orange", "grade": "B", "priority": true, "auditPriority": "P0", "note": "Match RZ03-04683500-R3M1 to the wired Orange edition.", "fields": {"swapScope": "Tactile mechanical switches. The magnetic attachment is for the wrist rest.", "layout": "Full Size"}}],
        ["B07NZX84HB", {"name": "Razer BlackWidow – Green listing", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Confirm the generation, region and RZ03 code on the box.", "fields": {"swapScope": "Verify the Green switch version before ordering parts."}}],
        ["B0C8QTMK43", {"name": "Razer BlackWidow V4 X – Green", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for six macro keys and check RZ03-04700200-R3U1 on the US box.", "fields": {"swapScope": "Green mechanical switches. Check V4 X part compatibility.", "layout": "Full Size"}}],
        ["B08CGNI2K3", {"name": "Filco Ninja Majestouch-2", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the model label, front legends and number pad. The key count is unresolved.", "fields": {"swapScope": "Confirm the switch color on the box.", "layout": null, "switch_type": null, "hot_swap": null}}],
        ["B07KFHQX8L", {"name": "Filco Majestouch Convertible II", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the exact model and key count. The series offers Bluetooth and wired input.", "fields": {"swapScope": "Confirm the switch color and regional layout.", "layout": null, "switch_type": null, "hot_swap": null}}],
        ["B0G3PN1VS4", {"name": "Corsair GALLEON 100 SD – MLX Pulse", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check CH-912A31I-NA. Stream Deck controls replace the number pad.", "fields": {"swapScope": "Hot-swappable mechanical switches. Check the GALLEON socket before buying replacements.", "excludeSwitchGrid": true, "switch_type": "MLX Pulse (linear)"}}],
        ["B0FMD2Z3N2", {"name": "Logitech Alto Keys K98M Wireless – Off White", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check 920-013576 and the regional box contents for a Bolt receiver.", "fields": {"swapScope": "Hot-swappable Marble switches. Check replacement fit for K98M.", "layout": "98%", "switch_type": "Marble (linear)", "hot_swap": true, "excludeSwitchGrid": true}}],
        ["B0F3SH26P9", {"name": "be quiet! DARK MOUNT – Silent Tactile", "grade": "B", "priority": true, "auditPriority": "P0", "note": "Check BT002US for the black tactile switches and detachable number pad. USB input only.", "fields": {"swapScope": "Hot-swappable 5-pin MX mechanical sockets."}}],
        ["B0F3SCQ658", {"name": "be quiet! DARK MOUNT – Silent Linear", "grade": "B", "priority": true, "auditPriority": "P0", "note": "Check BT001US for the orange linear switches and detachable number pad. USB input only.", "fields": {"swapScope": "Hot-swappable 5-pin MX mechanical sockets."}}],
        ["B089YFHYYS", {"name": "Logitech K845 – TTC Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check 920-009862 for the wired TTC Brown edition.", "fields": {"swapScope": "Tactile TTC switches. Confirm the exact switch maker before ordering parts.", "switch_type": "TTC Brown (tactile)"}}],
        ["B0FMD1DGS8", {"name": "Logitech Alto Keys K98M Wireless – Graphite", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check 920-013575 and the regional box contents for a Bolt receiver.", "fields": {"swapScope": "Hot-swappable Marble switches. Check replacement fit for K98M.", "layout": "98%", "switch_type": "Marble (linear)", "hot_swap": true, "excludeSwitchGrid": true}}],
        ["B088KRJ28T", {"name": "Logitech K845 – TTC Blue", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Look for 920-009860 on the wired TTC Blue edition.", "fields": {"swapScope": "Clicky TTC switches. Check the switch maker on the box.", "switch_type": "TTC Blue (clicky)"}}],
        ["B07SWNSXQN", {"name": "SteelSeries Apex 7 – Red listing", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Sources cite 64636 and 64623 and disagree on key count. Verify the number pad and regional label.", "fields": {"swapScope": "Check the Red switch variant before ordering parts."}}],
        ["B07SRCSML4", {"name": "SteelSeries Apex 7 – Blue listing", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Sources cite 64774 and 64621. Confirm the US layout and model number on the box.", "fields": {"swapScope": "Check the Blue mechanical switch version."}}],
        ["B0BDMLY69R", {"name": "Corsair K100 AIR Wireless – Ultra Low Profile", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check CH-913A01U-NA for Bluetooth, SLIPSTREAM and wired USB input.", "fields": {"swapScope": "Ultra-low-profile CHERRY MX switches require dedicated parts. Standard MX hot-swap parts do not fit.", "layout": "Full Size", "excludeSwitchGrid": true, "switch_type": "CHERRY MX Ultra Low Profile (tactile)", "searchAlias": "low profile ULP SLIPSTREAM"}}],
        ["B0FKHNFR8G", {"name": "Corsair VANGUARD 96 Wired – MLX Fusion", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check CH-91E901F-NA for the wired tactile model.", "fields": {"swapScope": "3-pin and 5-pin mechanical hot-swap. Magnetic PRO parts are incompatible.", "hot_swap": true}}],
        ["B09GTRMJXY", {"name": "Corsair K65 RGB MINI – White", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check CH-9194114-NA for the wired 60% White edition.", "fields": {"swapScope": "CHERRY MX Speed Silver. Verify the MINI assembly before replacing switches.", "switch_type": "CHERRY MX Speed Silver (linear)"}}],
        ["B0D9W9KBT3", {"name": "Corsair K65 PLUS Wireless – MLX Fusion", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check CH-91D441F-NA for the tactile edition and 2.4 GHz receiver.", "fields": {"swapScope": "Mechanical hot-swap with MLX Fusion switches."}}],
        ["B0GNSBL1H3", {"name": "Corsair VANGUARD 96 Wireless – MLX Plasma", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check CH-91F901E-NA for SLIPSTREAM V2. Polling rates vary by connection.", "fields": {"swapScope": "Mechanical hot-swap. Check the wireless edition before ordering switches.", "excludeSwitchGrid": true, "switch_type": "MLX Plasma (linear)", "searchAlias": "SLIPSTREAM V2"}}],
        ["B0FKJBZHTW", {"name": "Corsair VANGUARD 96 Wired – MLX Plasma", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match CH-91E901E-NA to the wired linear edition.", "fields": {"swapScope": "3-pin and 5-pin mechanical hot-swap. Magnetic PRO parts are incompatible.", "hot_swap": true, "excludeSwitchGrid": true, "switch_type": "MLX Plasma (linear)"}}],
        ["B0FCVB8QNR", {"name": "Razer BlackWidow V4 X – Pokémon Green", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check RZ03-04704200-R3M1 and the Pokémon artwork on the US box.", "fields": {"swapScope": "Green mechanical switches. Check V4 X part compatibility.", "layout": "Full Size"}}],
        // R3-D1-Y. Listing evidence and compatibility limits in docs/R3-D1-Y.md.
        ["B0CSXYG85H", {"name": "Keychron Q6 Max – Black, Brown switches", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the print position on the black model before comparing it with the side-printed edition.", "fields": {"switch_type": "Gateron Brown (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0CSYD3W8W", {"name": "Keychron Q6 Max – Black, side-printed", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match Q6M-M3S to the assembled black version with side-printed keycaps.", "fields": {"switch_type": "Gateron Jupiter Brown (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0CSYGRQ5Q", {"name": "Keychron Q6 Max – White barebones kit", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Switches and keycaps are sold separately. Assembly is required.", "fields": {"switch_type": null, "swapScope": "Hot-swap sockets on a bare frame. Supply your own switches and keycaps.", "barebones": true}}],
        ["B0CSXXJLVC", {"name": "Keychron Q6 Max – White, Brown switches", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the keycap legends and confirm the assembled white version with switches installed.", "fields": {"switch_type": "Gateron Brown (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0DYNTXNYN", {"name": "Keychron Q13 Max Alice – 96% with number pad", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check Q13M-M1. The split Alice layout needs a matching keycap set, including split spacebars.", "fields": {"switch_type": "Red (linear)", "swapScope": "Hot-swappable mechanical switches. Check Alice keycap sizes separately.", "layout": "96%"}}],
        ["B0C49N4MKS", {"name": "Keychron Q5 Pro – Gray, verify model", "grade": "C", "priority": false, "auditPriority": "P1", "note": "The gray listing could not be matched to a specific product code. Verify the label and switches.", "fields": {"switch_type": null, "swapScope": "Purchase paused pending model confirmation.", "purchasePaused": true, "url": "", "link": "", "hot_swap": null}}],
        ["B0C49KC6P2", {"name": "Keychron Q5 Pro – White, K Pro Banana", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The Banana switch has an early tactile bump. This Pro uses Bluetooth or a wired connection.", "fields": {"switch_type": "K Pro Banana (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model.", "excludeSwitchGrid": true}}],
        ["B0CMTR3VJC", {"name": "Keychron Q5 Pro – Purple, K Pro Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check the purple finish and linear Red switches on the 96% Pro.", "fields": {"switch_type": "K Pro Red (linear)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0C49H3BN1", {"name": "Keychron Q5 Pro – Black, check switch option", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The black listing describes both K Pro Banana and Brown. Check the selected switch on the box.", "fields": {"switch_type": null, "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0CR14LGX6", {"name": "Keychron V1 Max – Jupiter Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Look for the 75% Max with its 2.4 GHz receiver.", "fields": {"switch_type": "Gateron Jupiter Brown (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0DMCXJ9VB", {"name": "Keychron V6 Max – Silent Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Confirm the Silent Red option and switch series on the box. Other V6 Max versions use different switches.", "fields": {"switch_type": "Silent Red (linear)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0G3FRLCXW", {"name": "Keychron V6 8K – Wired, check switch option", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing names both Super Brown and Super Banana. Confirm the factory switch before ordering.", "fields": {"switch_type": null, "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0F2FF1J8K", {"name": "Keychron C2 Pro 8K – RGB, check switch series", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Some sellers specify Red. Confirm the switch series and noise profile on the selected 8K model.", "fields": {"switch_type": null, "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0BLG3G54L", {"name": "Keychron C2 Pro – White backlight, Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for single-color lighting and Brown switches. The RGB 8K edition has different specifications.", "fields": {"switch_type": "Brown (tactile)", "swapScope": "Hot-swap support is unconfirmed for this white-backlit edition.", "rgb": false}}],
        ["B0F43XFV36", {"name": "Keychron C3 Pro 8K – Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for the Super Red label and wired 8K version.", "fields": {"switch_type": "Super Red (linear)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0F47NZ6DM", {"name": "Keychron C3 Pro 8K – Check switch series", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The Banana option appears under both Apex and Super. Verify the switch series on the package.", "fields": {"switch_type": null, "swapScope": "Check the installed switch series and socket before buying replacements."}}],
        ["B0DJQZ9S92", {"name": "Keychron K2 Version 3 – Super Banana", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Use Bluetooth or USB for input. Verify the socket option on the box before pulling a switch.", "fields": {"switch_type": "Super Banana (tactile)", "swapScope": "Only the hot-swap edition accepts plug-in replacements.", "excludeSwitchGrid": true, "connectivity": "Bluetooth / USB-C wired", "hasWireless": true, "searchAlias": "K2 V3"}}],
        ["B0G492WCX4", {"name": "Keychron R3 Retro – Check switch option", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The selector and description disagree between Super Brown and Banana. Confirm the box label.", "fields": {"switch_type": null, "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model."}}],
        ["B0DT3LPDGP", {"name": "Keychron K10 – Verify generation and switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Listings mix Silent K Pro Red with a Version 2 Banana option. Check the generation and sound profile.", "fields": {"switch_type": null, "swapScope": "Verify the socket and installed switch before choosing parts."}}],
        ["B0B2DP88SD", {"name": "Keychron K10 Pro – White backlight, verify series", "grade": "C", "priority": true, "auditPriority": "P0", "note": "K Pro Brown and Super Brown both appear for this listing. Confirm the series on the package.", "fields": {"switch_type": null, "swapScope": "Hot-swappable mechanical switches. Check replacement fit for this model.", "rgb": false}}],
        ["B0D96H4TSK", {"name": "Lenovo Legion K510 Mini Pro – US 84-key layout", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The US layout has 84 keys with dedicated arrows and a function row.", "fields": {"switch_type": "Tactile mechanical", "swapScope": "Hot-swappable. Confirm the socket and pin count with Lenovo before ordering switches.", "excludeSwitchGrid": true}}],
        ["B0BV3T6FSV", {"name": "CHERRY MX BOARD 3.0S – White, MX Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check the wired white model with Red switches.", "fields": {"switch_type": "MX Red (linear)", "swapScope": "Verify the socket before replacing switches."}}],
        ["B0DD4Z4PMG", {"name": "CHERRY MX 3.0S Wireless – White, verify version", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The exact white wireless configuration is unconfirmed. Match the regional part number and receiver.", "fields": {"switch_type": null, "swapScope": "Purchase paused pending model confirmation.", "purchasePaused": true, "url": "", "link": "", "hot_swap": null, "connectivity": null, "hasWireless": null}}],
        ["B0B8FR938D", {"name": "CHERRY MX BOARD 3.0S – Black, MX Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for the wired black model and Brown switches.", "fields": {"switch_type": "MX Brown (tactile)", "swapScope": "Verify the socket before replacing switches."}}],
        // R3-D1-AA. Listing evidence and compatibility limits in docs/R3-D1-AA.md.
        ["B08B5WFP9S", {"name": "Keychron K8 – RGB, Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match K8-B3 to the RGB mechanical edition. Check the switch maker on the box.", "fields": {"switch_type": "Brown (tactile)", "swapScope": "Verify the socket first. Optical and mechanical versions use different switches."}}],
        ["B07Z4Z35D3", {"name": "Keychron K2 V2 – Aluminum frame, RGB Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Confirm the 84-key aluminum-frame model and the selected Brown option. Photos vary.", "fields": {"switch_type": "Brown (tactile)", "swapScope": "Hot-swap support is unconfirmed for this option.", "searchAlias": "Version 2"}}],
        ["B07ZT7W5FP", {"name": "Keychron K6 – 68 keys, K Pro Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the 68-key layout and K Pro Brown option.", "fields": {"switch_type": "K Pro Brown (tactile)", "swapScope": "Check the socket before buying parts. Optical and mechanical K6 editions differ."}}],
        ["B09JG7KRC7", {"name": "Keychron C2 Retro – Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Confirm the regional Enter key and retro keycaps. The number of keys can vary by region.", "fields": {"switch_type": "Brown (tactile)", "swapScope": "Hot-swap support is unconfirmed for this option.", "rgb": false}}],
        ["B0B2DMMMG2", {"name": "Keychron V3 – Carbon Black with knob", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Look for the opaque case and rotary knob on this wired TKL.", "fields": {"switch_type": "K Pro Brown (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit."}}],
        ["B07WS7KSGT", {"name": "Keychron K4 V2 – 100 keys, white backlight", "grade": "C", "priority": false, "auditPriority": "P1", "note": "K4-A3 records name Gateron G Pro Brown and Super Brown. Verify the installed series.", "fields": {"switch_type": null, "swapScope": "Verify the exact switch and socket before choosing parts.", "hot_swap": null, "rgb": false, "searchAlias": "Version 2"}}],
        ["B08MKSNYJD", {"name": "Keychron K10 – White backlight, Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "K10-A3 appears with both Super and Gateron G Pro switches. Check the batch label.", "fields": {"switch_type": "Brown (tactile)", "swapScope": "Hot-swap support is unconfirmed for this option.", "rgb": false}}],
        ["B0B2DMCFZD", {"name": "Keychron V3 – Frosted Black, verify version", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing pairs Brown with V3-C1. Keychron lists K Pro Red for V3-C1 and Brown for V3-C3. Check the knob and label.", "fields": {"switch_type": null, "swapScope": "Hot-swap is listed. Verify the exact variant and socket before choosing parts.", "hot_swap": null}}],
        ["B0B2DQHV7Z", {"name": "Keychron K10 Pro – White backlight, K Pro Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Confirm the assembled white-backlit Pro with Bluetooth and wired input.", "fields": {"switch_type": "K Pro Red (linear)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit.", "rgb": false}}],
        ["B08CNBBHQ1", {"name": "Keychron C2 – White backlight, verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Listings show C2-G3-USA Brown and C2-K1Z Red. Match the full regional code to the selected switch.", "fields": {"switch_type": null, "swapScope": "Hot-swap is listed. Verify the exact variant and socket before choosing parts.", "hot_swap": null, "rgb": false}}],
        ["B0B2DMKFM5", {"name": "Keychron V6 – Black with knob", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check the opaque case and knob on the full-size wired V6.", "fields": {"switch_type": "K Pro Brown (tactile)", "swapScope": "Hot-swappable mechanical switches. Check replacement fit."}}],
        ["B09JG8H5R8", {"name": "Keychron C2 Retro – Red, hot-swappable", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Select the explicit hot-swap option. The C2-A3 code alone cannot identify the socket.", "fields": {"switch_type": "Keychron Red (linear)", "swapScope": "Hot-swappable edition. Confirm pin support before buying replacements.", "rgb": false}}],
        ["B07QBPCGY2", {"name": "Keychron K2 V2 – 84 keys, white backlight", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title and option fields disagree on Red and Brown. Confirm the selected switch and K2 version.", "fields": {"switch_type": null, "swapScope": "Verify the exact switch and socket before choosing parts.", "hot_swap": null, "rgb": false, "searchAlias": "Version 2"}}],
        ["B0F2FC8HSZ", {"name": "Keychron C2 Pro 8K – RGB, verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Listings describe Silent Red and Banana switches. Verify the selected option before relying on a noise rating.", "fields": {"switch_type": null, "swapScope": "Hot-swap is listed. Verify the exact variant and socket before choosing parts.", "hot_swap": null}}],
        ["B08LYMDYV9", {"name": "Keychron K4 V2 – RGB aluminum frame, 100 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check K4C3 and the aluminum frame. The white-backlit edition has separate options.", "fields": {"switch_type": "Gateron Brown (tactile)", "swapScope": "Hot-swap support is unconfirmed for this option.", "searchAlias": "Version 2"}}],
        ["B09JG81YRT", {"name": "Keychron C2 Retro – Red, verify socket", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The C2-A3 code also appears on a separate hot-swap listing. Confirm the socket on this item.", "fields": {"switch_type": "Keychron Red (linear)", "swapScope": "Hot-swap support is unconfirmed for this option.", "rgb": false}}],
        ["B0DT3HZYVZ", {"name": "Keychron K2 – White backlight, verify version", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The selector names Silent K Pro Red while a summary describes Super Banana. Verify the box before buying for quiet use.", "fields": {"switch_type": null, "swapScope": "Verify the exact switch and socket before choosing parts.", "hot_swap": null, "rgb": false}}],
        ["B08MLJMDNN", {"name": "Keychron K10 – White backlight, Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "K10-A1 records name several Red switch series. Check the batch before choosing replacement parts.", "fields": {"switch_type": "Red (linear)", "swapScope": "Hot-swap support is unconfirmed for this option.", "rgb": false}}],
        ["B0CR17L7C4", {"name": "Keychron V5 Max – 96% with number pad", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing pairs Brown with V5M-D1. Keychron lists Jupiter Red for V5M-D1 and Brown for V5M-D3. Verify the box.", "fields": {"switch_type": null, "swapScope": "Hot-swap is listed. Verify the exact variant and socket before choosing parts.", "hot_swap": null}}],
        ["B08CNDQJDN", {"name": "Keychron C2 – White backlight, Gateron Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check C2A3 and the white backlight. C2-G3 is a separate socket option.", "fields": {"switch_type": "Gateron G Pro Brown (tactile)", "swapScope": "Hot-swap support is unconfirmed for this option.", "rgb": false}}],
        ["B0C77GZYP6", {"name": "Geeky GK61 – US 61-key, verify version", "grade": "C", "priority": true, "auditPriority": "P0", "note": "USB-C is listed. Blue can describe the case. Verify the selected switch because sources name Red, Blue and Speed Silver.", "fields": {"switch_type": null, "swapScope": "Check the PCB and socket. HK GAMING specifications do not establish compatibility for Geeky.", "hot_swap": null}}],
        ["B0CHQJK59Y", {"name": "HK GAMING GK61 v3 – White, mechanical Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the US 61-key layout and mechanical v3 model before ordering.", "fields": {"switch_type": "Mechanical Brown (tactile)", "swapScope": "Mechanical v3 supports 3-pin and 5-pin mechanical switches. Optical switches do not fit.", "connectivity": "USB-C wired", "hasWireless": false}}],
        ["B0DHV3MG2N", {"name": "LEOBOG A75 Alice – Black and purple", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Verify the black and purple edition, joystick and Barbie option. Check keycap sizes for the split Alice layout.", "fields": {"switch_type": "Barbie (linear)", "swapScope": "Hot-swappable mechanical switches. Verify socket fit before ordering.", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "excludeSwitchGrid": true, "searchAlias": "tri-mode"}}],
        ["B0DCZYQ5XL", {"name": "CHERRY MX 2.0S – White, verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Listings describe both clicky MX2A Blue and linear MX2A Red. Match the G80 code and switch label.", "fields": {"switch_type": null, "swapScope": "Verify the exact switch and socket before choosing parts.", "hot_swap": null, "layout": "Full Size"}}],
        // R3-D1-AC. Listing evidence and compatibility limits in docs/R3-D1-AC.md.
        ["B0CLLHSWRL", {"name": "AULA F99 – Gray and white, Graywood", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check the Graywood linear option on the box. The switch generation can vary.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering."}}],
        ["B0CQ4TBV2N", {"name": "AULA F99 – Blue, purple and white", "grade": "B", "priority": false, "auditPriority": "P2", "note": "This colorway uses pre-lubed linear switches. The case colors do not identify the switch.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering."}}],
        ["B0D5LKZD3J", {"name": "AULA F99 series – Black side print", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The model field also says F99 Pro. Check the box and knob before selecting a version.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "searchAlias": "AULA F99"}}],
        ["B0D9NZNLYF", {"name": "AULA F99 – Blue, white and black, 99 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the number pad and linear feel. Check the exact switch before ordering.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "switch_type": "Linear", "excludeSwitchGrid": true, "keyCount": 99}}],
        ["B0GGGD5KJR", {"name": "AULA F99 – Pink", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The silent linear description conflicts with a Brown switch specification. Verify the installed switch before choosing this for quiet work.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "switch_type": null}}],
        ["B0CX4SCGT3", {"name": "AULA F99 – Blue and white", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Use Bluetooth to switch devices, the receiver for 2.4 GHz or USB for wired input.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true}}],
        ["B0DKNDPKV3", {"name": "AULA F99 Pro – Black side print, knob", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the knob and number pad. Published totals differ between 99 and 100 keys.", "fields": {"swapScope": "Hot-swappable. Verify the replacement switch footprint.", "hot_swap": true}}],
        ["B0DS7SF7BJ", {"name": "AULA F99 Pro – Pink side print, knob", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Confirm the key diagram and switch option. Published counts vary between 99 and 100.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering."}}],
        ["B0F2MNWCB6", {"name": "AULA F108 Pro – Gradient black", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Records differ on the Pro suffix and 104 versus 108 keys. Check the regional layout and input modes on the box.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering."}}],
        ["B0F7RTZ5SS", {"name": "AULA F108 Pro – White and red, 104 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "This full-size version supports Bluetooth, receiver and wired USB input. F108 is the model name.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "keyCount": 104}}],
        ["B0G3PTHM36", {"name": "AULA F75 – White and brown, 80 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Brown describes the case color. This version has linear switches.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "keyCount": 80}}],
        ["B0F8H61968", {"name": "AULA F75 Pro – Line White, 80 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the side-printed keycaps and knob. Check the switch label separately from the sound description.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "keyCount": 80}}],
        ["B0DZ28ZGYL", {"name": "AULA S99 – Green and beige, 99 keys", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Reference only. This membrane keyboard has 99 keys in a 98% layout. It does not accept mechanical switches.", "fields": {"swapScope": "Membrane construction. No mechanical hot-swap sockets.", "purchasePaused": true, "referenceOnly": true, "link": "", "url": "", "layout": "98%", "switch_type": "Membrane", "hot_swap": false, "keyCount": 99}}],
        ["B0FQJ3HBBW", {"name": "AULA S75 Pro – Gradient black, 80 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for a display, knob and side printing. Confirm the installed linear switch before ordering.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "switch_type": "Linear", "excludeSwitchGrid": true, "keyCount": 80}}],
        ["B0DKNFPVT9", {"name": "AULA S98 Pro – White and blue", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the display and knob. Published totals differ between 96 and 98 keys. Compare the number pad with the photo.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "layout": "Compact with numpad"}}],
        ["B0DKNLMD9D", {"name": "AULA S98 Pro – Black side print", "grade": "C", "priority": false, "auditPriority": "P1", "note": "The guide and series page disagree on 96 versus 98 keys. Check the function row and knob.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "layout": "Compact with numpad"}}],
        ["B0CLP634KF", {"name": "AULA F98 Pro – Transparent keycaps, 99 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the screen and number pad. The model number does not describe the physical key count.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "layout": "Compact with numpad", "keyCount": 99}}],
        ["B09DKQWTNC", {"name": "AULA F2088 – Round keycaps, 104 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for the wired Blue switch edition with a wrist rest and knob. The Air version differs.", "fields": {"swapScope": "Confirm the socket type before removing switches.", "layout": "Full Size", "keyCount": 104}}],
        ["B0CQ2MSP2B", {"name": "RK Royal Kludge S98 – Clay Green", "grade": "C", "priority": false, "auditPriority": "P1", "note": "The listing says 98 keys and the series page says 96. Check the key diagram and Cream switch option.", "fields": {"swapScope": "Confirm the socket type before removing switches.", "layout": "Compact with numpad"}}],
        ["B0CQ2L9PCB", {"name": "RK Royal Kludge S98 – Sky Blue", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title and specifications disagree on 98 versus 96 keys. Check whether the selected switch is tactile.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering."}}],
        ["B0CQ2MSKJM", {"name": "RK Royal Kludge S98 – Turquoise Green", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the screen, knob and number pad. The 96% layout does not resolve the conflicting 96 and 98 key totals.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering."}}],
        ["B0F1XS3JCQ", {"name": "RK Royal Kludge R98 Pro – Black, tri-mode", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Verify the receiver and key diagram. A 104-key specification conflicts with the 98-key series information.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "searchAlias": "RK Royal Kludge R98 Pro wireless"}}],
        ["B0DWMX5TXV", {"name": "RK Royal Kludge R98 Pro – Black, wired only, 98 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "This 96% version requires a cable. Choose the separate tri-mode version for wireless use.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "searchAlias": "RK Royal Kludge R98 Pro wired", "keyCount": 98}}],
        ["B0FL19HHYS", {"name": "RK Royal Kludge M65 – Black, Cream option", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title says 60% and the description says 65%. Confirm the arrow cluster, navigation column and switch option.", "fields": {"swapScope": "Hot-swappable. Check socket and switch pin compatibility before ordering.", "layout": null, "switch_type": null}}],
        // R3-D1-AE. Listing evidence and compatibility limits in docs/R3-D1-AE.md.
        ["B0DK8WN5B7", {"name": "Redragon K689 PRO – Wireless, 108 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Use Bluetooth, a receiver or a cable. Check the round keycaps and switch option because damping layers vary by listing.", "fields": {"standardKeys": 104, "shortcutKeys": 4, "keyCount": 108, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0CDWP1D58", {"name": "Redragon K668 – Wired Red, 108 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for linear Red switches and the mixed-color cap sets. The gasket version has a separate listing.", "fields": {"standardKeys": 104, "shortcutKeys": 4, "keyCount": 108, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0FKBJ5L2Y", {"name": "Redragon K668 – Wired gasket, 108 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Choose this listing for the gasket build and custom linear feel. Check the keycap shape and exact switch on the box.", "fields": {"standardKeys": 104, "shortcutKeys": 4, "keyCount": 108, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0CS68QV83", {"name": "Redragon K580 PRO – Tri-mode Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The Pro supports Bluetooth, 2.4 GHz and wired input. The wired-only VATA editions have separate listings.", "fields": {"standardKeys": 104, "macroKeys": 5, "swapScope": "Mechanical hot-swap. Check the socket revision before choosing replacements. HE switches require a different board."}}],
        ["B0CF3VGQFL", {"name": "Redragon K671 – Wired Red, 104 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match the K671 label and PBT keycaps. Multiple lighting patterns do not confirm per-key RGB.", "fields": {"layout": "Full Size", "keyCount": 104, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0C5XH23ZK", {"name": "Redragon K565 RUDRA – Wired Red, 104 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the Enter key and regional layout. The wired RUDRA has a full number pad.", "fields": {"hot_swap": true, "keyCount": 104, "swapScope": "Hot-swap reported for the mechanical version. Confirm the socket before ordering spare switches."}}],
        ["B0F93FMYD5", {"name": "Redragon K742 – Check color", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The same listing appears in black and white. Check the color, knob and number pad in the selected photos before buying.", "fields": {"swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0DG2SYQKR", {"name": "Redragon K688 – Black and gray, 98 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Use USB-C for wired typing, Bluetooth for paired devices or the 2.4 GHz receiver. Look for the volume knob.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "keyCount": 98, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B07VPVFJDD", {"name": "Redragon K580 VATA – Wired Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "This wired edition uses tactile Brown switches. Choose the separate Pro version for wireless input.", "fields": {"layout": "Full Size", "connectivity": "Wired", "hasWireless": false, "standardKeys": 104, "macroKeys": 5, "swapScope": "Mechanical hot-swap. Check the socket revision before choosing replacements. HE switches require a different board."}}],
        ["B0B87N1714", {"name": "RK Royal Kludge RK98 – White, check variant", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The white listing mixes Brown and clicky switch descriptions. Check the regional key map, switch label and physical count.", "fields": {"layout": "Compact with numpad", "switch_type": null, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0B87RCDLZ", {"name": "RK Royal Kludge RK98 – Blue case, check variant", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Blue describes the case. Red and Brown switch records conflict. Check the language and number pad against the actual key diagram.", "fields": {"layout": "Compact with numpad", "switch_type": null, "swapScope": "Socket type unconfirmed. Check before removing switches."}}],
        ["B098Q6CF65", {"name": "RK Royal Kludge RK84 – Black, Brown switches, 84 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The 75% layout retains a function row. Match the black case and tactile Brown option to the wireless version.", "fields": {"keyCount": 84, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B098Q6SHS8", {"name": "RK Royal Kludge RK84 – Black, Red switches, 84 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for the tri-mode board with linear Red switches. A quiet description does not establish a dedicated silent switch.", "fields": {"keyCount": 84, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B07XVCP7F5", {"name": "RK Royal Kludge S108 – Typewriter, 108 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Look for the USB cable, round keycaps and clicky Blue switches. Removable keycaps do not establish removable switches.", "fields": {"keyCount": 108, "swapScope": "Socket type unconfirmed. Check before removing switches."}}],
        ["B07G11G2X8", {"name": "Redragon K580 VATA – Wired Blue", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for mechanical Blue switches and the USB cable. This is the clicky option, separate from the magnetic HE version.", "fields": {"layout": "Full Size", "connectivity": "Wired", "hasWireless": false, "hot_swap": true, "switch_type": "Clicky Blue", "excludeSwitchGrid": true, "standardKeys": 104, "macroKeys": 5, "swapScope": "Mechanical hot-swap. Check the socket revision before choosing replacements. HE switches require a different board."}}],
        ["B0DJNMXZXF", {"name": "Redragon K689 – Wired, 108 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the language and Enter key shape before ordering. This wired version does not inherit the wireless Pro battery.", "fields": {"hot_swap": true, "switch_type": "Linear", "excludeSwitchGrid": true, "standardKeys": 104, "shortcutKeys": 4, "keyCount": 108, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B08WQX1XS3", {"name": "Redragon K550 YAMA – Clicky Purple", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the wrist rest and dedicated G keys. The extra USB port does not provide wireless input.", "fields": {"standardKeys": 104, "macroKeys": 12, "swapScope": "Custom clicky Purple switches. Socket compatibility unconfirmed."}}],
        ["B0DT6CKGT4", {"name": "Redragon K686 series – Check edition", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The model field and Pro title disagree. Verify gradient gray versus Blue Himmel, the knob and the installed switch before choosing a version.", "fields": {"layout": "Compact with numpad", "searchAlias": "Redragon K686", "swapScope": "Check the exact edition before choosing replacement switches."}}],
        ["B08G4H448Q", {"name": "Redragon K556 – Wired Red, 104 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Match the standard aluminum model and linear Red option. A separate Brown version shares the model number.", "fields": {"keyCount": 104, "swapScope": "Hot-swappable. Check the socket and pin layout before buying replacement switches."}}],
        ["B0FDKPF9QJ", {"name": "Redragon K745 PRO – Mint Mambo, 108 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The Mint Mambo option has a linear feel. Check the round keycaps and select USB, Bluetooth or the receiver for input.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "switch_type": "Mint Mambo (linear)", "excludeSwitchGrid": true, "standardKeys": 104, "shortcutKeys": 4, "keyCount": 108, "swapScope": "Hot-swappable Mint Mambo linear switches. Check the socket footprint before substituting another switch."}}],
        ["B08Y8NKX6Z", {"name": "Redragon K630 Dragonborn – White Red, 61 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The white mechanical edition has linear Red switches. Driver support refers to the configuration software.", "fields": {"hot_swap": true, "keyCount": 61, "swapScope": "Hot-swap reported for the mechanical version. Confirm the socket before ordering spare switches."}}],
        ["B0BXW81W3W", {"name": "Redragon K556 SE – Gradient blue, check switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Blue describes the finish. Red, Brown and custom linear switch records conflict. Check the switch label for this edition.", "fields": {"switch_type": null, "swapScope": "Hot-swappable. Verify the fitted switch and socket before selecting replacements."}}],
        ["B07KCRTN9Q", {"name": "Redragon K582 SURARA – Wired Red, 104 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "This USB version uses linear Red switches. Check the selected switch color before ordering. The sound level depends on the build.", "fields": {"connectivity": "Wired", "hasWireless": false, "keyCount": 104, "swapScope": "Socket type unconfirmed. Check before removing switches."}}],
        ["B0DKHHWJT3", {"name": "Redragon K719 – Jade Cloud, check edition", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Check the model suffix and serial number before installing display software. Screen dimensions vary across records for this 95-key board.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "keyCount": 95, "swapScope": "Socket type unconfirmed. Check before removing switches."}}],
        // R3-D1-AG. Listing evidence and compatibility limits in docs/R3-D1-AG.md.
        ["B0FZSYY892", {"name": "SOLAKAKA A99 Pro – Milk Coffee Brown, 97 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the display and metal knob. Brown describes the case color. Check the installed switch separately.", "fields": {"layout": "96%", "keyCount": 97, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0FPQ8GRMB", {"name": "SOLAKAKA A75 – White, black and gray, 81 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match the three-color keycaps and multifunction knob. This is a conventional 75% layout.", "fields": {"keyCount": 81, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0FPQ6MTV5", {"name": "SOLAKAKA A75 – Blue-purple gradient, 81 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check the gradient caps and knob. The colors describe the case and caps, not the switch.", "fields": {"keyCount": 81, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0G1M6QL9M", {"name": "SOLAKAKA A99 Pro – Mint green, 97 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The display and knob sit alongside a compact number pad. Confirm the exact linear switch option.", "fields": {"layout": "96%", "switch_type": "Linear", "excludeSwitchGrid": true, "keyCount": 97, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0F6376QK8", {"name": "SOLAKAKA KI99 Pro – Gradient black, non-silent", "grade": "B", "priority": true, "auditPriority": "P0", "note": "This version uses standard linear switches. For damped switches, choose the separate black and blue Silent edition.", "fields": {"connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "silentSwitch": false, "switch_type": "Linear", "excludeSwitchGrid": true, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0FWCG4NDG", {"name": "SOLAKAKA KI99 Pro – Black and blue, Silent", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the Silent switch option. The 96% layout label does not establish a specific key count.", "fields": {"layout": "96%", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "silentSwitch": true, "searchAlias": "Quiet", "switch_type": "Silent linear", "excludeSwitchGrid": true, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0DRHV9BGN", {"name": "YUNZII AL65 – Black, check layout", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing says 60% while the manufacturer specifies 65% with 68 keys. Verify the arrow cluster and Gateron Zero option.", "fields": {"layout": null, "switch_type": null, "hot_swap": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0FF9WN7R1", {"name": "YUNZII B75 PRO – Matcha green, 82 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Choose the Cocoa Cream V2 option for linear travel. The knob is separate from the 82 keys.", "fields": {"switch_type": "Cocoa Cream V2 (linear)", "excludeSwitchGrid": true, "keyCount": 82, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical switches."}}],
        ["B0FLX7FFY5", {"name": "YUNZII C75 – Beige, 84 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the beige cake design and the Milk V2 option. The board retains a function row.", "fields": {"switch_type": "Milk V2 (linear)", "excludeSwitchGrid": true, "keyCount": 84, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical switches."}}],
        ["B0FLX6H62D", {"name": "YUNZII C75 – Blue, 84 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Blue describes the case. Check the legends and the Milk V2 linear switch option for your region.", "fields": {"switch_type": "Milk V2 (linear)", "excludeSwitchGrid": true, "keyCount": 84, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical switches."}}],
        ["B0DT72GPXF", {"name": "YUNZII AL80 – Black, 80 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match the display, knob and Cocoa Cream V2 switches. A barebones kit needs separate switches and caps.", "fields": {"switch_type": "Cocoa Cream V2 (linear)", "excludeSwitchGrid": true, "keyCount": 80, "swapScope": "Hot-swappable. Check the socket and switch footprint before ordering replacements."}}],
        ["B0D9Y4NY7F", {"name": "YUNZII YZ98 – Black, check key count", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The product title lists 99 keys while the specification field lists 98. Check the number pad and Cocoa Cream V2 selection.", "fields": {"switch_type": null, "hot_swap": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0BQJF5G4X", {"name": "EPOMAKER RT100 – Flamingo, 97 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check the key legends and Enter key shape for your region. This is the original RT100 with a detachable display.", "fields": {"switch_type": "Flamingo (linear)", "excludeSwitchGrid": true, "keyCount": 97, "swapScope": "Hot-swappable. Flamingo is a 5-pin linear switch. Check the socket before changing switch families."}}],
        ["B0FK55ZMXK", {"name": "EPOMAKER Galaxy100 Lite – Creamy white, 100 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "The 1800 layout includes a number pad and a separate knob. Confirm the Wisteria option instead of Marble White.", "fields": {"layout": "96%", "keyCount": 100, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical switches."}}],
        ["B0FSKC87NC", {"name": "A98 – Green, verify brand", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title names LEOBOG while the brand field lists CORBOBO. Check the box, key map and switch label before selecting a version.", "fields": {"brand": "Other", "searchAlias": "LEOBOG CORBOBO", "switch_type": null, "hot_swap": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0GL6Y4MVQ", {"name": "A98 – Pink listing, verify color", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The same item code appears with pink and green cases under LEOBOG and CORBOBO. Confirm the manufacturer and color on the box.", "fields": {"brand": "Other", "searchAlias": "LEOBOG CORBOBO", "purchasePaused": true, "url": "", "link": "", "hot_swap": null, "rgb": null, "connectivity": null, "hasWireless": null, "switch_type": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0DH27NBTB", {"name": "Womier WK61 V2 – Black Kanagawa, 61 keys", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Match the wired version with POM linear Red switches. Use the function layer for arrows.", "fields": {"keyCount": 61, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical switches."}}],
        ["B0F598Z1QQ", {"name": "Womier VK66 Pro – Pink, check layout", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title says 60% while Womier lists 65% with 66 keys and a knob. Verify the arrows and VIA support for the selected revision.", "fields": {"layout": null, "switch_type": null, "hot_swap": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0C9ZJHQHM", {"name": "S-K80 / SK80 – Black Kanagawa, verify edition", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Records use both XVX and Womier. The maker lists 81 keys while a seller counts 82 buttons. Verify the display and switch label.", "fields": {"brand": "Other", "searchAlias": "XVX Womier", "switch_type": null, "hot_swap": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0DF2KPGJ3", {"name": "FL·ESPORTS OG87 – Check model", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The same code appears on both OG87 and OG104 listings. Check for a number pad before relying on the layout or connection details.", "fields": {"layout": null, "purchasePaused": true, "url": "", "link": "", "hot_swap": null, "rgb": null, "connectivity": null, "hasWireless": null, "switch_type": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0GKB2HVGC", {"name": "FL·ESPORTS OG104 – Check listing", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The manual describes a 104-key tri-mode board. The exact item code could not be matched to that version.", "fields": {"layout": null, "purchasePaused": true, "url": "", "link": "", "hot_swap": null, "rgb": null, "connectivity": null, "hasWireless": null, "switch_type": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0FNWWKG4N", {"name": "AK35i V4 – Check brand and screen", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title names Ajazz while the brand field lists DAIDAI. Match the screen, knob and underside label before selecting a driver.", "fields": {"brand": "Other", "searchAlias": "Ajazz DAIDAI", "switch_type": null, "hot_swap": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        ["B0GJ4WYQ5B", {"name": "AOC GK330 – Reaper", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the regional key map and switch maker. The knob has tactile feedback, which does not establish the switch feel.", "fields": {"swapScope": "Hot-swappable. Verify the Reaper switch and pin layout on the selected board."}}],
        ["B0FR54RGQN", {"name": "K108 Pro – White and pink, verify brand", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title names LINGBAO while the brand field lists CORBOBO. Check the label, number pad and receiver before choosing an edition.", "fields": {"layout": null, "brand": "Other", "searchAlias": "LINGBAO CORBOBO", "purchasePaused": true, "url": "", "link": "", "hot_swap": null, "rgb": null, "connectivity": null, "hasWireless": null, "switch_type": null, "swapScope": "Verify the exact edition and socket before selecting replacement switches."}}],
        // R3-D1-AI. Listing evidence and compatibility limits in docs/R3-D1-AI.md.
        ["B09RYS67W9", {"name": "Ducky One 3 Matcha – Full size, verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing mixes clicky Blue and Silent Red options. Confirm the switch label on the 108-key box before choosing a sound profile.", "fields": {"layout": "Full Size", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B09RYVRTHC", {"name": "Ducky One 3 Matcha – 108 keys, MX Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the wired DKON2108 with tactile Brown switches and a number pad. Check the PBT keycap revision on the box.", "fields": {"layout": "Full Size", "switch_type": "Tactile Brown", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": true, "rgb": false, "swapScope": "Mechanical MX-style hot-swap sockets. Check pin fit before replacing switches.", "keyCount": 108}}],
        ["B09Y2GV7LM", {"name": "Ducky One 3 Pure White – Check switch and size", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Silver and Silent Red appear under the same listing. Check the DKON model code, layout and switch suffix before choosing.", "fields": {"layout": null, "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches."}}],
        ["B09RYS2BCB", {"name": "Ducky One 3 Matcha TKL – Verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The title suggests Silent Red, but other fields list regular Red or Black. Verify the installed switch before choosing this for shared spaces.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B09Y2GGNFN", {"name": "Ducky One 3 TKL Pure White – 87 keys, MX Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check for DKON2187ST and linear Red switches on the US RGB version. The TKL layout omits the number pad.", "fields": {"layout": "TKL", "switch_type": "Linear Red", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": true, "rgb": true, "swapScope": "Mechanical MX-style hot-swap sockets. Check pin fit before replacing switches.", "keyCount": 87}}],
        ["B0BSNYZ9CH", {"name": "Ducky One 3 Aura Black – 108 keys, MX Blue", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The wired full-size model has RGB and clicky Blue switches. Check the box for keycap material because listings disagree.", "fields": {"layout": "Full Size", "switch_type": "Clicky Blue", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": true, "rgb": true, "swapScope": "Mechanical MX-style hot-swap sockets. Check pin fit before replacing switches.", "keyCount": 108}}],
        ["B0DHW5D8LM", {"name": "Ducky Zero 6108 Pure White – 108 keys, MX2A Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The white version uses tactile Brown switches. Use the receiver for 2.4 GHz or connect directly over USB-C.", "fields": {"layout": "Full Size", "switch_type": "Tactile MX2A Brown", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "hot_swap": true, "rgb": true, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical MX-style switches.", "keyCount": 108}}],
        ["B0DHW4GW5V", {"name": "Ducky Zero 6108 Classic Black – 108 keys, MX2A Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for linear Red switches on the black version. Bluetooth, the 2.4 GHz receiver and USB-C offer three input options.", "fields": {"layout": "Full Size", "switch_type": "Linear MX2A Red", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "hot_swap": true, "rgb": true, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical MX-style switches.", "keyCount": 108}}],
        ["B0D47V71DS", {"name": "Ducky One 3 Pro Nazca 8K – 108 keys, MX2A Speed Silver", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check DKON2308ST-CPUSPTCHNAZ001 for the full-size layout. The 8 kHz figure describes USB polling.", "fields": {"layout": "Full Size", "switch_type": "Linear MX2A Speed Silver", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": true, "rgb": true, "swapScope": "Mechanical MX-style hot-swap sockets. Check pin fit before replacing switches.", "keyCount": 108}}],
        ["B0C7C34Y6F", {"name": "Ducky One 3 Pro Nazca 8K – Verify layout and switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing combines the DKON2361ST Mini and full-size DKON2308ST. Check for a number pad and confirm the switch suffix on the box.", "fields": {"layout": null, "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B0DFWSHKHY", {"name": "Leopold FC730MBT V2 – Coral/Blue, 73 keys", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The keypad shares arrow and operator functions. Check FC730MBTL2_ERBPDW if you need MX2A Black switches. Other switch options share this color.", "fields": {"layout": "Compact with numpad", "switch_type": null, "connectivity": "Bluetooth / USB-C wired", "hasWireless": true, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 73}}],
        ["B0BVX8YJ37", {"name": "Leopold FC750RBT – White/Mint, 87 keys, MX Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The white and mint TKL uses linear Red switches. Use Bluetooth for wireless input or USB-C at your desk.", "fields": {"layout": "TKL", "switch_type": "Linear Red", "connectivity": "Bluetooth / USB-C wired", "hasWireless": true, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 87}}],
        ["B0F8RCNXDJ", {"name": "Leopold FC750RBT V2 – Coral/Blue, verify switch", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Speed Silver is one of several V2 options. Check the switch label before ordering this Bluetooth model.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": "Bluetooth", "hasWireless": true, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches."}}],
        ["B0BW4QFGYW", {"name": "Leopold FC750RBT – Purple/Grey, MX Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "The purple and grey model has tactile Brown switches. Check the US layout for 87 keys before ordering keycaps.", "fields": {"layout": "TKL", "switch_type": "Tactile Brown", "connectivity": "Bluetooth / USB-C wired", "hasWireless": true, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches."}}],
        ["B07CVDLPJG", {"name": "Leopold FC750R PD KOR – White, verify legends", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Look for wired USB, Korean and English legends and the Red switch label. The similarly named FC750RBT adds Bluetooth.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches."}}],
        ["B0BW25LPV6", {"name": "Leopold FC750RBT – Navy blue, verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The navy listing mentions both Brown and Silent Red. Confirm the switch before choosing between tactile feedback and damped linear travel.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": "Bluetooth", "hasWireless": true, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches."}}],
        ["B0BBV2HY6F", {"name": "Filco Majestouch 3 TKL – Verify part number", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Check FKBN87MRL/EMB3 for Red and FKBN87M/EMB3 for Brown. Both codes appear under this listing.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B0BBV4625G", {"name": "Filco Majestouch 3 – 104 keys, MX Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check FKBN104M/EMB3 and the Brown label for the wired US full-size board with a number pad.", "fields": {"layout": "Full Size", "switch_type": "Tactile Brown", "connectivity": "Wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 104}}],
        ["B08QRG6X3V", {"name": "Filco Majestouch 2SS TKL – Verify edition", "grade": "C", "priority": false, "auditPriority": "P1", "note": "The 87-key Speed Silver edition carries FKBN87MSS/ECSP2B. Verify that code before relying on the short linear travel.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches."}}],
        ["B0BGKS273R", {"name": "Filco Majestouch 3 Ninja TKL – 87 keys, MX Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for FKBN87M/EFMB3 with front legends, tactile Brown switches and a US navigation block.", "fields": {"layout": "TKL", "switch_type": "Tactile Brown", "connectivity": "Wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 87}}],
        ["B0BBV1SSW8", {"name": "Filco Majestouch 3 TKL – 87 keys, MX Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check FKBN87M/EMB3 for the wired US Brown version. The similar MRL code identifies a Red option.", "fields": {"layout": "TKL", "switch_type": "Tactile Brown", "connectivity": "Wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 87}}],
        ["B0FDW2GSDD", {"name": "Filco Majestouch 3 HAKUA TKL – Verify edition", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the US FKBN87M/EMW3 label, language and Brown switch option before choosing this HAKUA edition.", "fields": {"layout": "TKL", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact edition and socket before buying replacement switches."}}],
        ["B0BGKR52NX", {"name": "Filco Majestouch 3 Ninja – 104 keys, MX Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for FKBN104MRL/EFMB3 with front legends and a number pad. This wired version uses linear Red switches.", "fields": {"layout": "Full Size", "switch_type": "Linear Red", "connectivity": "Wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 104}}],
        ["B004VKUSG6", {"name": "Filco Majestouch 2 – 104 keys, MX Brown", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Check FKBN104M/EB2 for the wired US model with tactile Brown switches. The 2SS edition uses a different switch.", "fields": {"layout": "Full Size", "switch_type": "Tactile Brown", "connectivity": "Wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 104}}],
        // R3-D1-AK. Listing evidence and compatibility limits in docs/R3-D1-AK.md.
        ["B0CXY7Q7F1", {"name": "Ducky Origin Phantom Black – 108 keys, MX Red", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Match DKOR2308A-CRUSPDOECLAAA1 for the US full-size board with linear Red switches.", "fields": {"layout": "Full Size", "switch_type": "Linear Red", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "keyCount": 108, "silentSwitch": false, "partialHotSwap": true}}],
        ["B0CXY7ZKSG", {"name": "Ducky Origin Black – 108 keys, MX Speed Silver", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the Silver option on the US version for short linear travel. Black describes the case.", "fields": {"layout": "Full Size", "switch_type": "Linear MX Speed Silver", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "keyCount": 108, "partialHotSwap": true}}],
        ["B0CXYB18QT", {"name": "Ducky Origin Black – 108 keys, MX Blue", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check the US layout and the clicky Blue switch label on the black case.", "fields": {"layout": "Full Size", "switch_type": "Clicky Blue", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "keyCount": 108, "partialHotSwap": true}}],
        ["B0CXYBHG24", {"name": "Ducky Origin Black – Verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Look for DKOR2308A-CSUSPDOECLAAA1 if you need Silent Red. Other descriptions mix Blue and regular Red.", "fields": {"layout": "Full Size", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "partialHotSwap": true}}],
        ["B0CXY9B7Y5", {"name": "Ducky Origin Black – 108 keys, MX Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for DKOR2308A-CBUSPDOECLAAA1. The US layout has 108 physical keys including the extra keys above the number pad.", "fields": {"layout": "Full Size", "switch_type": "Tactile Brown", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "keyCount": 108, "partialHotSwap": true}}],
        ["B0CYCMKGXZ", {"name": "Ducky Origin Vintage – Verify part number", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The listing mixes CBUS Brown and CSUS Silent Red options. Check the full DKOR2308A code and switch label.", "fields": {"layout": "Full Size", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "purchasePaused": true, "url": "", "link": "", "partialHotSwap": true}}],
        ["B0CYCPSVN2", {"name": "Ducky Origin Vintage – 108 keys, MX Blue", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check DKOR2308A-CCUSPDOEVINHH1 for the US vintage colorway with clicky switches.", "fields": {"layout": "Full Size", "switch_type": "Clicky Blue", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "keyCount": 108, "partialHotSwap": true}}],
        ["B0CYCNP4GZ", {"name": "Ducky Origin Vintage – 108 keys, MX Silent Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Confirm DKOR2308A-CSUSPDOEVINHH1 for damped linear switches. Some descriptions mention Brown.", "fields": {"layout": "Full Size", "switch_type": "Linear Silent Red", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Partial hot-swap only (9 positions): Esc, Backspace, main Enter, both Shifts, Space and numpad 0, + and Enter.", "keyCount": 108, "partialHotSwap": true}}],
        ["B0GKDM7FRJ", {"name": "Ducky OK-M – Verify layout", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Both 75% and 65% versions appear under this listing. Verify the function row and the Wine Red option on the box.", "fields": {"layout": null, "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B0GKCP6CG1", {"name": "Ducky OK-M 75 – KTT Baby", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for a separate function row on the 75% version. KTT Baby has tactile feedback. Confirm the size because some listings show a 65% board.", "fields": {"layout": "75%", "switch_type": "Tactile KTT Baby", "connectivity": "Bluetooth / 2.4 GHz / USB-C wired", "hasWireless": true, "hot_swap": true, "rgb": true, "swapScope": "Hot-swappable with 3-pin and 5-pin mechanical MX-style switches.", "excludeSwitchGrid": true}}],
        ["B0GKCS2WFP", {"name": "Ducky OK-M 65 – Verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Listings mix tactile Baby and linear Wine Red switches and disagree on the key count. Check the switch label and key positions.", "fields": {"layout": "65%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B09NVKW45T", {"name": "PowerColor × Ducky One 2 SF – 67 keys, Kailh BOX Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check DKON1967ST-KUSPDAZTKP for the US collaboration with tactile Brown switches and dedicated arrows.", "fields": {"layout": "65%", "switch_type": "Tactile Kailh BOX Brown", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": true, "swapScope": "Hot-swap support unconfirmed. Check the PCB before pulling switches.", "keyCount": 67, "searchAlias": "DKON1967ST-KUSPDAZTKP"}}],
        ["B09NVG5JPR", {"name": "PowerColor × Ducky One 2 SF – 67 keys, Kailh BOX White", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Check DKON1967ST-KUSPDAZTWP for the US model. BOX White identifies a clicky switch.", "fields": {"layout": "65%", "switch_type": "Clicky Kailh BOX White", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": true, "swapScope": "Hot-swap support unconfirmed. Check the PCB before pulling switches.", "keyCount": 67, "excludeSwitchGrid": true, "searchAlias": "DKON1967ST-KUSPDAZTWP"}}],
        ["B0D8R1GGFS", {"name": "Ducky One 2 Pro Mini White – Verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Check the DKON2061ST suffix. PUSPDWWT2 identifies Speed Silver and BUSPDWWT2 identifies Brown.", "fields": {"layout": "60%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B0BWJPHNMF", {"name": "Ducky One 2 Mini – Verify revision", "grade": "C", "priority": false, "auditPriority": "P1", "note": "DKON2061ST-PUSPDAZT1 also appears as Mini v2. Check the label before choosing firmware for a Pro model.", "fields": {"layout": "60%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches."}}],
        ["B0DZ23N8C2", {"name": "Ducky One 2 Pro Pudding – 108 keys, MX2A Blue", "grade": "B", "priority": false, "auditPriority": "P1", "note": "Look for the US layout with clicky switches. The translucent keycaps let RGB light through.", "fields": {"layout": "Full Size", "switch_type": "Clicky MX2A Blue", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": true, "swapScope": "Socket specifications conflict. Verify the PCB before removing switches.", "keyCount": 108}}],
        ["B0CDJFK7WG", {"name": "Ducky × Dimanche Peter Pan Neverland One 2 Pro – 108 keys, EC Iris V2", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The Varmilo EC Iris V2 has a tactile bump. This edition uses white LED backlighting.", "fields": {"layout": "Full Size", "switch_type": "Tactile Varmilo EC Iris V2", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": null, "rgb": false, "swapScope": "Dedicated Varmilo EC PCB. Do not assume compatibility with MX switches.", "keyCount": 108, "excludeSwitchGrid": true}}],
        ["B09Y36RQF1", {"name": "Ducky One 3 White Mini – Verify edition", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the 60% case and Silent Red suffix. Pure White and Aura White have separate part numbers.", "fields": {"layout": "60%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches."}}],
        ["B0BSP35VRY", {"name": "Ducky One 3 Mini Aura Black – 61 keys, MX Red", "grade": "B", "priority": false, "auditPriority": "P2", "note": "Look for standard linear Red switches on the US 60% board. Arrow keys use a function layer.", "fields": {"layout": "60%", "switch_type": "Linear Red", "connectivity": "USB-C wired", "hasWireless": false, "hot_swap": true, "rgb": true, "swapScope": "Hot-swappable mechanical sockets. Check pin fit before ordering switches.", "keyCount": 61, "silentSwitch": false}}],
        ["B0BSP1Y7L4", {"name": "Ducky One 3 Mini Aura Black – Verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "The same listing shows both Silent Red and clicky Blue. Check the switch suffix before choosing a keyboard for shared spaces.", "fields": {"layout": "60%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B0BSP3HV18", {"name": "Ducky One 3 Mini Aura White – Verify switch", "grade": "C", "priority": true, "auditPriority": "P0", "note": "Confirm the DKON2161ST suffix. RUSPDAWWWWC1 and SUSPDAWWWWC1 identify standard and damped Red options respectively.", "fields": {"layout": "60%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches.", "purchasePaused": true, "url": "", "link": ""}}],
        ["B0BSNZPB6V", {"name": "Ducky One 3 SF Aura Black – Verify edition", "grade": "C", "priority": false, "auditPriority": "P1", "note": "Check the DKON2167ST label, dedicated arrows and Silent Red option on the 65% SF variant.", "fields": {"layout": "65%", "switch_type": null, "connectivity": null, "hasWireless": null, "hot_swap": null, "rgb": null, "swapScope": "Verify the exact revision and socket before buying switches."}}],
        ["B079HTZQYV", {"name": "TECWARE Phantom 87 RGB – 87 keys, Outemu Brown", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The original Phantom uses a braided USB cable. Check the cable and revision before buying accessories for the Phantom+.", "fields": {"layout": "TKL", "switch_type": "Tactile Outemu Brown", "connectivity": "USB wired", "hasWireless": false, "hot_swap": null, "rgb": true, "swapScope": "Replaceable Outemu switches. Check socket fit before trying other brands or 5-pin switches.", "keyCount": 87}}],
        ["B0DQXVG7B2", {"name": "RisoPhy Black – 104 keys, Blue switches, rainbow backlight", "grade": "B", "priority": false, "auditPriority": "P1", "note": "The wired board has clicky switches and multiple lighting effects. Verify individual color control if you need a single color.", "fields": {"layout": "Full Size", "switch_type": "Clicky Blue", "connectivity": "USB wired", "hasWireless": false, "hot_swap": null, "rgb": null, "swapScope": "Hot-swap support unconfirmed. Check the PCB before removing switches.", "keyCount": 104}}],
        // R3-D1-AM • See docs/R3-D1-AM.md for variant evidence.
        ["B0F6N6X2MQ",{"name":"abucow – Verify color and switch","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"White and red listings show Brown switches. Gray and black listings show clicky Blue. Check the box and switch label before ordering.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Replaceable keycaps do not establish hot-swap support.","purchasePaused":true,"url":"","link":""}}],
        ["B0CT4SP53Y",{"name":"iTastatur Miami – Verify layout","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"Check for the pink 68-key Miami board with arrows and Red switches. The 61-key Dark board has Blue switches and a different layout.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches.","purchasePaused":true,"url":"","link":"","searchAlias":"iTastatur Miami"}}],
        ["B0FBRV9WZX",{"name":"DAREU EK75 wired – Verify key count","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"The wired black and white Dream edition has a knob and rainbow lighting. Sources disagree on 80 versus 81 keys. Check the top row before buying keycaps.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches."}}],
        ["B0FLVJQ66S",{"name":"Gegago wired – Verify Red switch feel","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"The 98-key listing describes both smooth travel and tactile feedback. Check the switch part number before choosing a linear board.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches."}}],
        ["B0FGYBW71Y",{"name":"Meidosa AK96 Gray – Verify switch","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check the screen and knob version. Its specifications mix linear switches with clicky Blue. Match the firmware to the exact board.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches."}}],
        ["B0FH6MV5VY",{"name":"Gurjot 75% – Verify wireless revision","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check the color and Bluetooth revision on the box. Look for Bluetooth, a 2.4 GHz receiver and wired USB input. Spare Reaper switches do not identify the installed set.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches."}}],
        ["B0FPWR96KY",{"name":"Keymatic Foundation WK98 Pink – Verify connections","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Look for JB-WK98-98-FDY. The 98% layout label does not establish the key count. Verify Bluetooth, the receiver and wired data input before relying on all three modes.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches.","searchAlias":"JB-WK98-98-FDY"}}],
        ["B0FDW8TNWL",{"name":"GEEZER AK96 – Verify Red switch feel","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check the 96-key wired version with a knob. Sound descriptions alone cannot establish switch feel. Confirm the switch code on the box.","fields":{"layout":null,"switch_type":null,"connectivity":null,"hasWireless":null,"hot_swap":null,"rgb":null,"swapScope":"Verify the exact revision and socket before replacing switches."}}],
        ["B0FMFBZCVT",{"name":"TMKB T68E White – 66 keys, Blueberry","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The volume knob is separate. Look for pre-lubed linear Blueberry switches on the white wired board. Check the socket before ordering replacements.","fields":{"layout":"60%","switch_type":"Linear Blueberry","connectivity":"USB wired","hasWireless":false,"hot_swap":true,"rgb":true,"swapScope":"Most 3-pin and 5-pin mechanical switches are listed as compatible. Verify the PCB revision.","keyCount":66,"excludeSwitchGrid":true}}],
        ["B0FMK2JP7V",{"name":"TMKB T81E Black – 82 keys","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The wired 75% model includes a knob and RGB lighting. Confirm the installed switch option on the box before ordering.","fields":{"layout":"75%","switch_type":null,"connectivity":"USB wired","hasWireless":false,"hot_swap":true,"rgb":true,"swapScope":"Hot-swappable mechanical sockets. Check the pin layout before choosing switches.","keyCount":82}}],
        ["B0D1G3HPSH",{"name":"YOUSUOMASTER X82 White – 66 keys, Red","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Look for the wired white board with a separate knob and linear Red switches. Check the right edge before choosing a keycap set.","fields":{"layout":"60%","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":true,"rgb":true,"swapScope":"The X82 manual lists 3-pin and 5-pin mechanical switches. Verify your revision.","keyCount":66}}],
        ["B0F58SM5BT",{"name":"Newmen GM325Pro – 104 keys, Red","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Choose the black keycap version for linear Red switches. Rainbow lighting may limit your choice of individual colors.","fields":{"layout":"Full Size","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":true,"rgb":null,"swapScope":"Hot-swappable. Check the Pro socket before choosing replacement switches.","keyCount":104,"excludeSwitchGrid":true}}],
        ["B0CZPRDYV2",{"name":"Adesso AKB-670UB – 104 keys, Blue","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The US layout includes a number pad and Copilot key. Its clicky switches are audible in shared rooms.","fields":{"layout":"Full Size","switch_type":"Clicky Blue","connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":104}}],
        ["B0DBZGH5XM",{"name":"Kisnt KN85 – 85 keys","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check the selected switch and color. Package contents vary by batch, so verify spare keycaps separately.","fields":{"layout":"75%","switch_type":null,"connectivity":"Bluetooth / 2.4 GHz / USB-C wired","hasWireless":true,"hot_swap":true,"rgb":true,"swapScope":"Hot-swappable. The Retro Beige version supports 3-pin and 5-pin mechanical switches. Check other revisions.","keyCount":85}}],
        ["B0DP9VC6SL",{"name":"TMKB T63 White – 63 keys, Blue","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check the white clicky Blue version and included receiver. Match the model label before choosing firmware.","fields":{"layout":"60%","switch_type":"Clicky Blue","connectivity":"Bluetooth / 2.4 GHz / USB-C wired","hasWireless":true,"hot_swap":null,"rgb":true,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":63}}],
        ["B0D3L31BD1",{"name":"surmen Black – 68 keys, Red","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Ice Blue describes the backlight. This wired version uses linear Red switches with dedicated arrows.","fields":{"layout":"65%","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":68}}],
        ["B0BZ4CZNNZ",{"name":"Owpkeenthy Dark – 68 keys, Red","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check the wired Dark version with linear Red switches. RGB effects may be preset, so verify per-key control if needed.","fields":{"layout":"65%","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":true,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":68}}],
        ["B0CJ2Q799Z",{"name":"Merdia Brown Combo – 100 keys","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check for tactile Brown switches and the receiver. Confirm the box contents if you also need a mouse.","fields":{"layout":"100-key","switch_type":"Tactile Brown","connectivity":"Bluetooth / 2.4 GHz / USB-C wired","hasWireless":true,"hot_swap":null,"rgb":true,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":100}}],
        ["B0FGXKKG32",{"name":"MOFII AK96 Gray and Black – 96 keys","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Choose the gray and black wired model with a knob. Check the installed switch label before selecting a feel.","fields":{"layout":"96-key","switch_type":null,"connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":96}}],
        ["B0FGXHQR8S",{"name":"MOFII AK96 Gray and White – 96 keys","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Look for the lighter keycaps and wired USB connection. Verify the switch option on this colorway before ordering.","fields":{"layout":"96-key","switch_type":null,"connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":96}}],
        ["B0DPZL65J8",{"name":"Newmen GM681 – 68 keys, Red","grade":"B","priority":false,"auditPriority":"P2","reviewedAt":"2026-12-21","note":"Check for black, white and gray keycaps on the wired Red version. Verify the arrow cluster before buying keycaps.","fields":{"layout":"68-key","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":true,"rgb":null,"swapScope":"Hot-swappable. Check the socket and pin spacing before ordering switches.","keyCount":68}}],
        ["B0BGXZF1MD",{"name":"DIERYA T68SE White – 68 keys, Red","grade":"B","priority":false,"auditPriority":"P2","reviewedAt":"2026-12-21","note":"The white linear Red version has blue lighting. Confirm the switch label if you need a damped silent switch.","fields":{"layout":"68-key","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":68}}],
        ["B0BGYMYPDB",{"name":"DIERYA T68SE White – 68 keys, Blue","grade":"B","priority":false,"auditPriority":"P2","reviewedAt":"2026-12-21","note":"Choose this version for an audible click. The white case is also sold with quieter Red switches.","fields":{"layout":"68-key","switch_type":"Clicky Blue","connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":68}}],
        ["B098LG3N6R",{"name":"MageGee MK-Box – 68 keys, Red","grade":"B","priority":false,"auditPriority":"P2","reviewedAt":"2026-12-21","note":"Check the black and gray wired mechanical version. The magnetic edition uses different electronics and firmware.","fields":{"layout":"68-key","switch_type":"Linear Red","connectivity":"USB wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Check the PCB before pulling switches.","keyCount":68}}],
        // R3-D1-AO • Final catalog records. See docs/R3-D1-AO.md.
        ["B0D9XGS2CF",{"name":"Leopold FC630MBT Coral Blue – Verify switch","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"Check the 60-key US layout without Windows keys. The Coral Blue case comes with both clicky Blue (C2) and Silent Red (S2) switches. Match the full box code.","fields":{"layout":"60%","switch_type":null,"connectivity":"Bluetooth / USB-C wired","hasWireless":true,"hot_swap":false,"rgb":null,"swapScope":"No hot-swap on the standard board.","purchasePaused":true,"url":"","link":""}}],
        ["B0B3SB6RSC",{"name":"Leopold × MK FC660MBT Vapor – Verify switch","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"Look for the 66-key Bluetooth edition. FC660MBTN/EPMPD_MK identifies Brown and FC660MBTL/EPMPD_MK identifies Black. Confirm the suffix before ordering.","fields":{"layout":"65%","switch_type":null,"connectivity":"Bluetooth / USB-C wired","hasWireless":true,"hot_swap":false,"rgb":null,"swapScope":"No hot-swap on the standard board.","purchasePaused":true,"url":"","link":""}}],
        ["B0B8JZ43XX",{"name":"Leopold FC650MDSBT Blue/Grey – Verify version","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"The manual shows 65 keys, but some listings say 61. Check the split spacebar and the label for Blue (FC650MDSBTC/EGBPD) or Red (FC650MDSBTR/EGBPD).","fields":{"layout":"65%","switch_type":null,"connectivity":"Bluetooth / USB-C wired","hasWireless":true,"hot_swap":false,"rgb":null,"swapScope":"No hot-swap on the standard board.","purchasePaused":true,"url":"","link":""}}],
        ["B0BHSSZ8NJ",{"name":"TMKB T68SE White – Verify switch","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"The white 68-key wired listing mentions both clicky Blue and tactile Brown. Check the switch sticker. Separate arrows do not identify the installed switch.","fields":{"layout":"68-key","switch_type":null,"connectivity":"Wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Verify the socket before removing switches."}}],
        ["B0DP9X3FQT",{"name":"TMKB T63 Black – Verify switch","grade":"C","priority":true,"auditPriority":"P0","reviewedAt":"2026-12-21","note":"Check the 63-key black version and included receiver. Listings describe both clicky Blue and linear Red switches. Confirm the box label.","fields":{"layout":"60%","switch_type":null,"connectivity":"Bluetooth / 2.4 GHz / USB-C wired","hasWireless":true,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Verify the socket before removing switches."}}],
        ["B0B148M3TC",{"name":"surmen GT61 Sun – Verify layout","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The Sun listing mentions a 61-key Red board and a 68-key layout with arrows. Check the right edge and model sticker before ordering.","fields":{"layout":null,"switch_type":null,"connectivity":"Bluetooth / Wired","hasWireless":true,"hot_swap":null,"rgb":null,"swapScope":"Check the exact board and socket before purchasing replacements. Do not assume 5-pin support."}}],
        ["B0B8JZCMJG",{"name":"Leopold FC650MDS Blue/Grey PD – Verify part number","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"For the wired US model with Blue switches, check FC650MDSC/EGBPD. Verify the 65-key layout and split spacebar sizes before buying keycaps.","fields":{"layout":"65%","switch_type":null,"connectivity":"USB-C wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Verify the socket before removing switches."}}],
        ["B0B8FTS1WW",{"name":"Leopold FC650MDS White/Pink PD – Verify part number","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check for FC650MDSN/ELPPD on the wired Light Pink Brown version. Verify the split spacebar on the 65-key board before ordering keycaps.","fields":{"layout":"65%","switch_type":null,"connectivity":"USB-C wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Verify the socket before removing switches.","searchAlias":"Leopold Light Pink"}}],
        ["B08PB61J5F",{"name":"Leopold FC980M PD – Verify edition","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The listing mixes New Red Edition and White Blue Star. Check the wired 98-key board, colorway and switch label. Red in the edition name does not identify the switch.","fields":{"layout":null,"switch_type":null,"connectivity":"Wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Aftermarket socket upgrades do not establish factory hot-swap support.","searchAlias":"Leopold New Red Edition White Blue Star"}}],
        ["B0GMLLY8FK",{"name":"Duck mechanical keyboard – Verify build","grade":"C","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The duck sound is a feature, not a switch type. Check the maker, key layout and actual switch mechanism. No Ducky affiliation is confirmed.","fields":{"layout":null,"switch_type":null,"connectivity":"USB-C wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Verify the switch mechanism and socket before buying parts.","searchAlias":"Duck Quack Theme"}}],
        ["B0FVDVR1PC",{"name":"Keymatic M98 – 99 keys, screen and knob","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"The 96% layout has 99 keys. Check the selected switch on the box. Brown may describe the color scheme. Confirm battery capacity for your revision.","fields":{"layout":"96%","switch_type":null,"connectivity":"Bluetooth / 2.4 GHz / USB-C wired","hasWireless":true,"hot_swap":true,"rgb":null,"swapScope":"Hot-swappable. Verify the socket and pin layout before buying replacement switches.","keyCount":99}}],
        ["B0CWGR5KM9",{"name":"RK Royal Kludge R75 Black – 81 keys, Silver","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Look for the wired version with a separate knob. Check the Silver option before using switch travel figures for a Cream edition.","fields":{"layout":"75%","switch_type":"Silver","connectivity":"USB-C wired","hasWireless":false,"hot_swap":true,"rgb":true,"swapScope":"Hot-swappable. Check the PCB revision for pin compatibility.","keyCount":81}}],
        ["B0D437TXFM",{"name":"Leopold FC630MBT Blue/Grey – 60 keys, MX2A Brown","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check FC630MBTN2/EGBPD for tactile Brown switches. The US layout omits dedicated Windows keys. Verify the bottom row before ordering keycaps.","fields":{"layout":"60%","switch_type":"Tactile MX2A Brown","connectivity":"Bluetooth / USB-C wired","hasWireless":true,"hot_swap":false,"rgb":null,"swapScope":"No hot-swap on the standard board.","keyCount":60,"searchAlias":"Leopold GrayBlue WKL"}}],
        ["B0B3Y99WSZ",{"name":"Leopold × MK FC660M Vapor – 66 keys, MX Brown","grade":"B","priority":false,"auditPriority":"P1","reviewedAt":"2026-12-21","note":"Check FC660MN/EPMPDMK for the wired collaboration with tactile Brown switches. Use a Mini USB cable. The Bluetooth version has a different model number.","fields":{"layout":"65%","switch_type":"Tactile MX Brown","connectivity":"Mini USB wired","hasWireless":false,"hot_swap":false,"rgb":null,"swapScope":"No hot-swap on the standard board.","keyCount":66}}],
        ["B00NATU530",{"name":"i-rocks K71M Black – 107 keys, Gateron Blue","grade":"B","priority":false,"auditPriority":"P2","reviewedAt":"2026-12-21","note":"The full-size board has an additional media knob and a detachable USB-C cable. Check the Gateron Blue label for an audible click.","fields":{"layout":"Full Size","switch_type":"Clicky Gateron Blue","connectivity":"USB-C wired","hasWireless":false,"hot_swap":null,"rgb":true,"swapScope":"Hot-swap support unconfirmed. Verify the socket before removing switches.","keyCount":107}}],
        ["B0CRTQDQ9R",{"name":"Ussixchare Sound Wave – 68 keys, Red","grade":"B","priority":false,"auditPriority":"P2","reviewedAt":"2026-12-21","note":"The blue LED illuminates the keys. The wired Sound Wave version uses linear Red switches and has dedicated arrows.","fields":{"layout":"65%","switch_type":"Linear Red","connectivity":"Wired","hasWireless":false,"hot_swap":null,"rgb":null,"swapScope":"Hot-swap support unconfirmed. Verify the socket before removing switches.","keyCount":68}}],
    ]);

    function reviewFor(product) {
        if (!isAllowed(product)) return null;
        const ids = new Set(listingTargets(product));
        const review = ids.size === 1 ? pilot.get([...ids][0]) : null;
        // A kit must have its own review. Never apply an assembled variant to a frame.
        if (!!product.barebones !== !!review?.fields?.barebones) return null;
        // Repeated display passes may retain a warning, never restore a link.
        if (product.purchasePaused && !(review?.grade === 'C' && (review.fields?.condition === 'Renewed' || review.fields?.purchasePaused))) return null;
        if (product.condition && product.condition !== review?.fields?.condition) return null;
        return review;
    }

    // R3-D1-AS. Evidence and approval belong to a reviewed child ASIN, never to
    // imported catalog data. Intentionally empty until a separate approval.
    const recommendationGrants = new Map([]);
    const dayMs = 86400000;
    function utcTime(value) {
        if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value)) return NaN;
        const ms = Date.parse(value);
        return Number.isFinite(ms) && new Date(ms).toISOString() === value.replace('Z', '.000Z') ? ms : NaN;
    }
    function evidenceHost(value) {
        try {
            const url = new URL(value);
            if (url.protocol !== 'https:' || url.username || url.password || url.pathname === '/') return '';
            return url.hostname.replace(/^www\./, '');
        } catch { return ''; }
    }
    function canRecommend(product, surface, scenario) {
        if (!product || !['layout-fit', 'gaming', 'office', 'portable', 'quiet'].includes(scenario) ||
            product.reviewGrade !== 'A' || product.hybrid || product.referenceOnly ||
            product.barebones || product.purchasePaused || product.condition ||
            !['search', 'compare'].includes(surface) || reviewFor(product)?.grade !== 'A') return false;
        const target = purchaseUrl(product, surface);
        if (!target) return false;
        const asin = listingTargets(product)[0];
        const grant = recommendationGrants.get(asin);
        if (!grant || grant.asin !== asin || grant.target !== target || grant.market !== 'US' ||
            grant.approved !== true || grant.available !== true || grant.surface !== surface ||
            !scenario || grant.scenario !== scenario || grant.name !== product.name ||
            grant.name !== reviewFor(product).name || grant.switchType !== product.switch_type ||
            grant.layout !== product.layout || grant.connectivity !== product.connectivity) return false;
        const text = value => typeof value === 'string' && value.trim().length > 0;
        if (![grant.partNumber, grant.variant, grant.reviewer, grant.fit, grant.limit,
            grant.alternative, grant.selectionProof, grant.scenario, grant.switchType, grant.layout, grant.connectivity].every(text)) return false;
        const maker = evidenceHost(grant.manufacturer);
        const independent = evidenceHost(grant.independent);
        if (!maker || !independent || maker === independent ||
            maker.endsWith('.' + independent) || independent.endsWith('.' + maker)) return false;
        // Reviewers certify independent provenance, physical count, switch and socket
        // scope, input modes, condition, scenario and cross-page checks in the record.
        if (!['identity', 'sources', 'specs', 'purchase', 'fit', 'consistency']
            .every(key => grant.checks?.[key] === true)) return false;
        const now = Date.now();
        const selected = utcTime(grant.selectedAt);
        const approved = utcTime(grant.approvedAt);
        const expires = utcTime(grant.expiresAt);
        return selected <= approved && approved - selected <= dayMs && approved <= now &&
            now < expires && expires <= selected + 30 * dayMs;
    }

    // Do not infer support from an HE label, adjustable actuation or a seller title.
    // Sources and key-zone restrictions are recorded in docs/R3-D1-AS.md.
    const rapidScopes = new Map([
        ['B0D83TJ5RB', '61 MGX keys on ANSI only. The 23 MLX keys have fixed actuation.'],
        ['B0FKHPRZ45', 'MGX keys only. Check the key map in iCUE.'],
        ['B0DY1BYPHH B0DY17T591 B0DY1DXBW4', 'Supported magnetic keys in Keychron Launcher.'],
        ['B0DCVPGB9N B0DCVQBMVP B0DCVSBSQG B0DXZ97PCG B0DXZPH1GN B0DXZF4D4S', 'Supported magnetic keys in Keychron Launcher.'],
        ['B0D4YKXSPD', 'Supported magnetic keys in Keychron Launcher.'],
        ['B0G5F43GXK', 'Supported magnetic keys in Keychron Launcher.'],
        ['B08QTXDBJ8', 'Analog optical keys. Keep the latest Razer Synapse running.'],
        ['B0CG7BWG7J B0CG7FQML2', 'Gen-2 analog optical keys on the V3 Pro.'],
        ['B0FRPGVP9G', 'Gen-2 analog optical keys on the TKL 8KHz edition.'],
        ['B0B16JFF54', 'OmniPoint keys only. Check firmware in SteelSeries GG.'],
        ['B0D4RKYZJ5 B0DGZLHN8G', 'OmniPoint 3.0 keys only. Check the key map in SteelSeries GG.'],
        ['B0DP42TFQL', 'Magnetic keys on the HE edition.'],
        ['B0FQBTRTFY', 'Magnetic keys on the HE edition.'],
        ['B0G1SJCCP9', 'Magnetic keys on the HE edition.'],
        ['B0DT43NNNF', 'Magnetic keys on the HE edition. Check the version before tuning.'],
        ['B0DCH5GHVR', 'Compatible magnetic switches only. Mechanical MX switches cannot use this feature.']
    ].flatMap(([ids, scope]) => ids.split(' ').map(id => [id, scope])));
    const lightspeedTriMode = new Set(['B0D1DN9GR2', 'B0DB1WY5L9']);
    function applyCapabilities(item, asin, conflict) {
        item.rapidTrigger = null;
        item.rapidTriggerScope = null;
        item.triMode = false;
        if (conflict || !['A', 'B'].includes(item.reviewGrade) || item.hybrid ||
            item.referenceOnly || item.purchasePaused || item.condition || !reviewFor(item)) return;
        const modes = item.connectivity || '';
        item.triMode = /\bBluetooth\b/i.test(modes) && /\bwired\b/i.test(modes) &&
            (/\b2\.4\s*GHz\b/i.test(modes) || (lightspeedTriMode.has(asin) && /\bLIGHTSPEED\b/i.test(modes)));
        if (item.barebones) return;
        const scope = rapidScopes.get(asin);
        if (scope) {
            item.rapidTrigger = true;
            item.rapidTriggerScope = scope;
        }
    }

    function applyReview(product) {
        const review = reviewFor(product);
        if (!review) return;
        const {grade, priority, name, note, fields} = review;
        if (review.auditPriority) product.auditPriority = review.auditPriority;
        const label = fields.condition === 'Renewed' ? 'Condition check.' : review.auditPriority && grade === 'C' ? 'Listing check.' : grade === 'C' ? 'Retail listing only.' : 'Check the variant.';
        if (fields.purchasePaused) product.amazon_asin = listingTargets(product)[0];
        Object.assign(product, fields, {name, reviewGrade: grade, reviewPriority: priority,
            reviewedAt: review.reviewedAt || '2026-12-19', reviewNote: note, tagline: label + ' ' + note});
        product.switch = product.switch_type;
        product.description = [product.tagline];
        product.pros = [];
    }

    // Reference-only devices can be identified in search but never enter a mechanical grid.
    function forDisplay(product, index, rows) {
        const item = forComparison(product, index, rows);
        return item?.hybrid ? null : item;
    }

    // Comparison and switch browsing have dedicated hybrid sections.
    function forComparison(product, index, rows) {
        const item = forSearch(product, index, rows);
        return item?.referenceOnly ? null : item;
    }

    function forSearch(product, index, rows) {
        const item = reconcileListing(product, index, rows);
        if (!item) return null;
        const targets = listingTargets(item);
        const conflict = targets.some(key => key !== targets[0]);
        if (conflict && targets.some(id => pilot.get(id)?.fields.purchasePaused)) return null;
        const reviewed = listingFeatures.get(targets[0]);
        const result = {...item};
        applySpecs(result, targets[0], conflict);
        if (!conflict && Object.prototype.hasOwnProperty.call(catalogTitles, targets[0])) {
            result.name = catalogTitles[targets[0]];
        }
        // R3-B12-A1: keep source records intact and retain identity on repeated display passes.
        if (!conflict && targets[0] === 'B0DCHR635V') {
            result.amazon_asin = targets[0];
            result.condition = 'Renewed';
            result.purchasePaused = true;
            result.url = '';
            result.link = '';
            result.tagline = 'Refurbished keyboard. Check the condition and warranty before buying.';
        }
        if (!conflict && targets[0] === 'B0G3PN1VS4') {
            result.tagline = 'Stream Deck controls replace the traditional number pad.';
        }
        // Legacy 80-character title excerpts repeat the heading and can end mid-word.
        // Preserve independent editorial notes, including condition and kit warnings.
        if (result.tagline && (result.name?.includes(result.tagline) || item.name?.includes(result.tagline) ||
            (legacyExcerptIds.has(targets[0]) && result.tagline.length === 80) ||
            (targets[0] === 'B0BGYMYPDB' && result.tagline.endsWith('Blue Switche')))) {
            result.tagline = '';
        }
        for (const key of ['hot_swap', 'rgb']) {
            result[key] = conflict ? null : reviewed ? reviewed[key] : featureValue(item[key]);
        }
        if (Array.isArray(item.pros)) {
            result.pros = item.pros.filter(pro => {
                if (/^wireless( connectivity)?$/i.test(pro)) return result.hasWireless === true;
                if (!matchesLayout(pro, result.layout)) return false;
                if (/^hot-swappable( custom keyboard)?$/i.test(pro)) return result.hot_swap === true;
                if (/^rgb backlight$/i.test(pro)) return result.rgb === true;
                return true;
            });
        }
        delete result.magneticSwap;
        delete result.colorway;
        delete result.manufacturerParts;
        if (!conflict) applyReview(result);
        applyCapabilities(result, targets[0], conflict);
        // Hold unidentified special sockets out of general MX results. Preserve
        // explicit dual compatibility (e.g. GMMK 3 HE) and all original inputs.
        if (result.hot_swap === true && !result.swapScope &&
            /\b(optical|magnetic|hall effect|omnipoint|hypermagnetic)\b/i.test(result.switch_type || '')) {
            result.hot_swap = null;
            result.swapScope = 'Verify compatible switches for this edition';
            if (result.pros) result.pros = result.pros.filter(x => !/^hot-swappable/i.test(x));
        }
        return result;
    }
    // R3-D1-A. These sets only restrict existing links. An ASIN never grants a URL.
    // Search has no approved direct target for these 30 Compare listings.
    const searchRestricted = new Set([
        'B07CVDLPJG B07KXS9N69 B07W86N3JV B089GN2KBT B08PB61J5F B0B3SB6RSC',
        'B0B3Y99WSZ B0B8FTS1WW B0B8JZ43XX B0B8JZCMJG B0BW25LPV6 B0BW4Q8QC1',
        'B0BW4QFGYW B0BW4TR6KM B0CD31TDHZ B0D1G53TZ2 B0D437TXFM B0D9XGS2CF',
        'B0DKNDPKV3 B0F1XS3JCQ B0F2MNWCB6 B0F62XJWMF B0F8RCNXDJ B0FFG49DGP',
        'B0FKLTZL13 B0FR54RGQN B0FVDVR1PC B0FYDFJGHK B0FZSYY892 B0GMLLY8FK',
    ].join(' ').split(' '));
    // No direct destination on either surface. Includes paused and redirect-only rows.
    const unavailable = new Set([
        'B00NATU530 B07KFHQX8L B07Z4Z35D3 B0891L5SS3 B08CGNI2K3 B08HMNS8B3',
        'B095ST5TSW B096S17LLZ B09Y2GV7LM B09Y2KY2NV B0B148M3TC B0B1F47J8W',
        'B0B87N1714 B0BHSSZ8NJ B0BSP3XGQY B0BTDGXZ9V B0BWZLQFL4 B0C9THQ36P',
        'B0CP5SZ2JB B0CSXYG85H B0CWGR5KM9 B0D82LCXWP B0DBV65LH9 B0DCHR635V',
        'B0DP9X3FQT B0DRHV9BGN B0DRNHQG82 B0F3MKVPPT B0FR55BYWP B0G24YWPPM',
        'B0G3TGDDNW B0FKVBZ2PD B0DCHKHZNS B07MNNC2VJ B0C49N4MKS B0DD4Z4PMG B0DZ28ZGYL',
        'B0GL6Y4MVQ B0DF2KPGJ3 B0GKB2HVGC B0FR54RGQN',
        'B09RYS67W9 B09RYS2BCB B0C7C34Y6F B0BBV2HY6F',
        'B0CYCMKGXZ B0GKDM7FRJ B0GKCS2WFP B0D8R1GGFS B0BSP1Y7L4 B0BSP3HV18',
        'B0F6N6X2MQ B0CT4SP53Y',
        'B0D9XGS2CF B0B3SB6RSC B0B8JZ43XX',
    ].join(' ').split(' '));

    // Guide references are discoverable separately. Never create catalog rows from them.
    const guidePicks = Object.freeze([
        ['B0FR478KBZ', 'Redragon K631 PRO', '65%', '/65_percent.html#pick-k631-pro'],
        ['B09MNC15FF', 'Keychron K6 Pro', '65%', '/65_percent.html#pick-k6-pro'],
        ['B09RLMCVJT', 'Ducky One 3 SF Daybreak', '65%', '/65_percent.html#pick-ducky-daybreak'],
        ['B0CMWK8YGY', 'Ajazz AK820 Pro', '75%', '/compare/60-vs-75-keyboard.html#pick-ak820-pro'],
        ['B0CR1JHZ6R', 'Keychron Q1 Max', '75%', '/compare/60-vs-75-keyboard.html#pick-q1-max']
    ].map(([asin, name, layout, href]) => Object.freeze({asin, name, layout, href, reviewGrade: pilot.get(asin).grade, reviewNote: pilot.get(asin).note, auditPriority: pilot.get(asin).auditPriority, reviewedAt: "2026-12-19"})));

    function purchaseUrl(product, surface) {
        if (!['search', 'compare'].includes(surface) || !isAllowed(product) || product.purchasePaused) return null;
        const targets = new Set(listingTargets(product));
        const [asin] = targets;
        if (targets.size !== 1 || !/^[A-Z0-9]{10}$/.test(asin) || unavailable.has(asin)) return null;
        if (surface === 'search' && (product.searchAsin !== asin || searchRestricted.has(asin))) return null;
        if (guidePicks.some(pick => pick.asin === asin)) return null;
        const direct = product.url;
        if (product.link && product.link !== direct) return null;
        return direct === 'https://www.amazon.com/dp/' + asin + '/' ? direct : null;
    }

    function getSwitchCategory(switchType) {
        // Match explicit feel or a known variant, never a substring of a switch name.
        const label = (switchType || '').trim().toLowerCase();
        const feel = label.match(/\b(linear|tactile|clicky)\b/);
        if (feel) return feel[1];
        if (['gateron red', 'optical red', 'outemu red', 'jupiter red', 'silk pom red',
            'silent k pro red', 'mx2a red', 'cherry mx low profile red', 'mx speed',
            'cherry mx silver', 'cherry silver', 'mlx red v2'].includes(label)) return 'linear';
        if (label === 'optical brown') return 'tactile';
        return '';
    }


    // A switch name and its feel are separate. Never use the case color or transport.
    const switchWords = new Set('red blue brown orange yellow green purple silver linear tactile clicky'.split(' '));
    function switchMatch(product, word) {
        if (!switchWords.has(word)) return null;
        if (product.reviewGrade === 'C' || product.barebones || !product.switch_type) return false;
        if (['linear', 'tactile', 'clicky'].includes(word)) {
            return getSwitchCategory(product.switch_type) === word;
        }
        return product.switch_type.toLowerCase().split(/[^a-z0-9]+/).includes(word);
    }

    // Capture DOM rows before moving any cards into separate groups.
    function groupCatalog(grid, items) {
        const cards = Array.from(grid.children);
        const hybrids = cards.filter((_, i) => items[i]?.hybrid && !items[i]?.condition);
        groupRenewed(grid, items);
        if (hybrids.length) {
            groupCards(grid, hybrids, 'hybrid', 'Hybrid keyboards',
                'A mechanical click and a membrane contact work together. Check the switch design before choosing replacement parts.',
                hybrids.length === cards.length);
        }
    }

    function groupRenewed(grid, items, expanded = false) {
        const cards = Array.from(grid.children);
        const renewed = cards.filter((_, i) => items[i]?.condition === 'Renewed');
        if (!renewed.length) return;
        return groupCards(grid, renewed, 'renewed', 'Renewed keyboards',
            'These listings describe refurbished units. Check the seller warranty, return window and included accessories.',
            expanded || cards.length === renewed.length);
    }

    function groupCards(grid, entries, kind, heading, message, expanded) {
        const panel = document.createElement('details');
        panel.className = 'col-span-full rounded-xl border border-amber-300/30 bg-amber-950/20 p-4';
        panel.dataset[kind] = '';
        panel.open = expanded;
        const title = document.createElement('summary');
        title.className = 'cursor-pointer font-semibold text-amber-200';
        title.textContent = heading + ' (' + entries.length + ')';
        const note = document.createElement('p');
        note.className = 'my-3 text-sm text-slate-300';
        note.textContent = message;
        const list = document.createElement('div');
        list.className = 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3';
        list.append(...entries);
        panel.append(title, note, list);
        grid.prepend(panel);
        return panel;
    }

    root.ProductQuarantine = Object.freeze({groupCatalog, groupRenewed, forComparison, getSwitchCategory, switchMatch, isSwitchWord: word => switchWords.has(word), records, accessoryTypes, isAllowed, forDisplay, forSearch, listingTargets, purchaseUrl, guidePicks, canRecommend});
})(globalThis);
