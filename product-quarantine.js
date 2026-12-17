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
        B0DKNDPKV3: ["AULA","AULA F99 Pro Wireless Mechanical Keyboard","Compact with numpad",null,"Bluetooth / 2.4GHz / USB-C","Wireless keyboard with a control knob and number pad."],
        B0D1G53TZ2: ["Logitech","Logitech G915 X Wired – GL Red Linear","Full Size","Linear Red","Wired","Low-profile wired gaming keyboard with a number pad."],
        B004VKUSG6: ["Filco","Filco Majestouch 2 – Cherry MX Brown","Full Size","Tactile Brown","Wired","Full-size wired keyboard with tactile switches."],
        B0CQ2MSP2B: ["RK Royal Kludge","RK Royal Kludge S98 Wireless Mechanical Keyboard","98-key",null,"Bluetooth / 2.4GHz / USB-C","98 keys with a display and control knob."]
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
        B0G3PN1VS4: {"brand":"Corsair","switch_type":"MLX Pulse","layout":"Full Size"},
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

    function forDisplay(product, index, rows) {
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
    root.ProductQuarantine = Object.freeze({records, accessoryTypes, isAllowed, forDisplay});
})(globalThis);
