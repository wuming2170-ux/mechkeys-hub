# R3-D1-AS | Verified features and scoped recommendation approval

2026-12-21 · Preview on a67d925 · Evidence reviewed at model level only. No ASIN promotion, seller verification or new purchase permission.

## Three inputs

The 123 reviewed Bluetooth + 2.4 GHz + wired records retain their prior eligibility, including two kits. The following reviewed models explicitly support three input modes. Matching a LIGHTSPEED word, a charging port or a family name alone cannot add a result.

- B0D1DN9GR2 · [G515 LIGHTSPEED TKL](https://www.logitechg.com/en-us/shop/p/g515-tkl-wireless-keyboard.920-012535)
- B0DB1WY5L9 · [G915 X LIGHTSPEED](https://www.logitechg.com/en-us/shop/p/g915-x-wireless-mechanical-gaming-keyboard)

## Rapid Trigger evidence

Positive only. No inference from a magnetic switch, adjustable actuation, polling rate, Snap Tap or an RT suffix. Compare reports unconfirmed status for all other listings. Keep model lookup for A80 RT. Do not generalize evidence to another generation, child configuration, switch or zone.

- B0D83TJ5RB · [K70 PRO TKL](https://www.corsair.com/ww/en/p/keyboards/ch-911911g-na/k70-pro-tkl-hall-effect-programmable-keyboard-ch-911911g-na) · 61 MGX keys on ANSI only. The 23 MLX keys have fixed actuation.
- B0FKHPRZ45 · [VANGUARD PRO 96](https://www.corsair.com/us/en/explorer/gamer/keyboards/corsair-vanguard-96-vs-vanguard-pro-96-vs-vanguard-air-99/) · MGX keys only. Check the key map in iCUE.
- B0DY1BYPHH B0DY17T591 B0DY1DXBW4 · [K8 HE](https://www.keychron.com/collections/keychron-k-he-series-keyboard/products/keychron-k8-he-wireless-magnetic-switch-custom-keyboard) · Supported magnetic keys in Keychron Launcher.
- B0DCVPGB9N B0DCVQBMVP B0DCVSBSQG B0DXZ97PCG B0DXZPH1GN B0DXZF4D4S · [K2 HE and K10 HE](https://www.keychron.com/blogs/news/hall-effect-keyboard-for-typing-k10-he-k2-he) · Supported magnetic keys in Keychron Launcher.
- B0D4YKXSPD · [Q1 HE](https://www.keychron.com/collections/magnetic-keyboards/products/keychron-q1-he-qmk-wireless-custom-keyboard) · Supported magnetic keys in Keychron Launcher.
- B0G5F43GXK · [C3 HE](https://www.keychron.com/products/keychron-c3-he-magnetic-switch-keyboard) · Supported magnetic keys in Keychron Launcher.
- B08QTXDBJ8 · [Huntsman V2 Analog](https://www.razer.com/technology/rapid-trigger-mode) · Analog optical keys. Keep the latest Razer Synapse running.
- B0CG7BWG7J B0CG7FQML2 · [Huntsman V3 Pro / TKL](https://www.razer.com/technology/rapid-trigger-mode) · Gen-2 analog optical keys on the V3 Pro.
- B0FRPGVP9G · [Huntsman V3 Pro TKL 8KHz](https://www.razer.com/gaming-keyboards/razer-huntsman-v3-pro-tenkeyless-8khz) · Gen-2 analog optical keys on the TKL 8KHz edition.
- B0B16JFF54 · [Apex Pro Mini Wireless](https://support.steelseries.com/hc/en-us/articles/21370541133965-Which-keyboards-are-compatible-with-Rapid-Trigger) · OmniPoint keys only. Check firmware in SteelSeries GG.
- B0D4RKYZJ5 B0DGZLHN8G · [Apex Pro Gen 3 / TKL](https://steelseries.com/gaming-keyboards/apex-pro-gen-3) · OmniPoint 3.0 keys only. Check the key map in SteelSeries GG.
- B0DP42TFQL · [Air75 HE](https://nuphy.com/products/nuphy-air75-he-magnetic-switch-gaming-keyboard) · Magnetic keys on the HE edition.
- B0FQBTRTFY · [K617 HE](https://redragonshop.com/collections/redragon-product/products/fizz-k617-magnetic-switch-keyboard) · Magnetic keys on the HE edition.
- B0G1SJCCP9 · [K631 HE](https://redragonshop.com/products/castor-k631-he-rapid-trigger-gaming-keyboard) · Magnetic keys on the HE edition.
- B0DT43NNNF · [WIN68 HE](https://www.aulagaming.com/products/aula-win68-he) · Magnetic keys on the HE edition. Check the version before tuning.
- B0DCH5GHVR · [GMMK 3 HE](https://www.gloriousgaming.com/products/gmmk-3-he-prebuilt-keyboard) · Compatible magnetic switches only. Mechanical MX switches cannot use this feature.

- [K70 PRO TKL manual](https://www.corsair.com/us/en/explorer/gamer/keyboards/k70-pro-tkl/) covers the ANSI split. The ISO and JP counts differ.
- Pending better evidence for B0GD7FLJFF (J2 HE 8K) and B0G4TZN7NJ (A80 RT). No support claim or negative assertion. Keep disputed C listings out of capability results.
- Keep brand card data-rapid-trigger and data-trimode in sync with the reviewed IDs. Test brand filters, TKL and full-size as well as Search.

## Approval protocol

The empty private recommendationGrants registry is intentional. Grade A alone cannot authorize placement. Use canRecommend(product, surface, scenario) with a normalized item and a specific approved context. Only search and compare are eligible, subject to their own existing purchase restrictions. No general or missing-context fallback. Manual browse lists are independent. No automated monitoring is installed.

Before a grant, a reviewer must check the selected US child ASIN and new condition, part number, variant, seller and available offer. Preserve dated selection evidence, maker and independent retailer sources, physical layout and count, switch and socket scope, actual inputs, scenario fit and limits, an alternative, and cross-page consistency. Review independence manually. Two URLs alone cannot establish independent sourcing. Explicit user approval is required. Keep private receipts out of public files.

The registry supports one approved surface and scenario per ASIN. Store only a public-safe evidence reference and review identifier. See tests/r3-d1-as.cjs for field names. Mark all six checks true only after human review. Timestamps must be UTC to whole seconds. Selection must be no more than 24 hours before approval. Expiry must be no later than 30 days after selection. The browser checks the clock on each decision. Withdraw the grant on stock, identity, safety or source changes. Recheck before renewal. Expiry blocks recommendations but does not change grade or purchase links.

## Regression

Run node tests/r3-d1-as.cjs from the repository root. The isolated synthetic example exercises both acceptance and denial. No production grants. Expect 467 ASIN and title lookups, 125 tri-mode records, 25 Rapid Trigger records, 27 purchase holds, 385 search and 410 comparison destinations. Preserve 437 comparison records. Revisit these snapshot expectations after an approved catalog change.
