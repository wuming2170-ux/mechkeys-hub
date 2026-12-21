# R3-D1-AW · Candidate specifications

2026-12-21 · Preview on 6e2c8d3

AV matched the selected Amazon US ASINs on all six listings. Delivery was unavailable for the observed destination. US offers, sellers and fulfillment remain unconfirmed. All six retain grade B and existing purchase permissions.

| ASIN | Variant | Physical keys | Reviewed part | Evidence |
| --- | --- | ---: | --- | --- |
| B0F2GVF5HC | Razer Huntsman Mini | 61 | RZ03-03393200-R3U1 | [1](https://www.razer.com/gaming-keyboards/razer-huntsman-mini) · [2](https://ddtech.mx/producto/teclado-gamer-razer-huntsman-mini-60-61-teclas-switches-razer-linear-optical-chroma-rgb-doubleshot-pbt-usb-c-1000hz-negro-rz03-03393200-r3u1-ddescuentos) · [3](https://www.memoryexpress.com/Products/MX00137341) |
| B09698GFZJ | Razer BlackWidow V3 TKL | 87 | RZ03-03491800-R3M1 | [1](https://www.razer.com/gaming-keyboards/razer-blackwidow-v3-tenkeyless/RZ03-03491800-R3M1) · [2](https://www.ark-pc.co.jp/i/50284039/) · [3](https://www.sofmap.com/product_detail.aspx?sku=22102057) |
| B0BSP4RDYL | Ducky One 3 Mini Aura White | 61 | DKON2161ST-SUSPDAWWWWC1 | [1](https://ducky.global/products/one-aura) · [2](https://www.pccasegear.com/products/60539/ducky-one-3-aura-mini-white-rgb-hot-swap-keyboard-cherry-silent) · [3](https://mechanicalkeyboards.com/products/ducky-one-3-mini-aura-white?sacode=042505) |
| B0D83KCLPR | AULA F75 Pro Gradient Blue | 81 | No unique part | [1](https://www.aulagaming.com/products/aula-f75-pro?_pos=10&_sid=5e7fededd&_ss=r) · [2](https://www.flexgaming.net/products/aula-f75-pro-wireless-mechanical-keyboard) · [3](https://www.eyeontheprice.com/p/B0D83KCLPR) |
| B0DY17T591 | Keychron K8 HE Black | 87 | No unique part | [1](https://www.keychron.com/collections/ergonomic-mechanical-keyboard/products/keychron-k8-he-wireless-magnetic-switch-custom-keyboard) · [2](https://keebdepot.com/keyboards/keychron-k8-he) · [3](https://www.tomshardware.com/peripherals/keyboards/keychron-k8-he-special-edition-review) |
| B0D83TJ5RB | Corsair K70 PRO TKL | 84 | CH-911911G-NA | [1](https://www.corsair.com/us/en/p/keyboards/ch-911911g-na/k70-pro-tkl-hall-effect-programmable-gaming-keyboard-ch-911911g-na) · [2](https://www.corsair.com/us/en/explorer/gamer/keyboards/k70-pro-tkl/) · [3](https://www.rtings.com/keyboard/reviews/corsair/k70-pro-tkl) · [4](https://www.techradar.com/computing/keyboards/corsair-k70-pro-tkl-review) |

## Interpretation

- Huntsman Mini retains USB-C. Razer and the matching retail part agree despite the marketplace Micro USB field.
- The English BlackWidow V3 TKL Yellow listing labels its damped switches Silent Switches. Do not generalize this label to other Yellow boards.
- Aura White uses detachable USB-C. Keycap material remains disputed.
- F75/99 Pro-DE is shared. It establishes neither a unique part nor a US or German layout. The 81-key count applies to this Gradient Blue F75 Pro listing. The switch brand is unknown.
- K8 HE is the Nebula option. Aluminum frame and ABS base. Keep Lime and MX separate. Do not index the generic K8 HE name as a part.
- K70 PRO TKL uses USB-C at the board. Its 61 MGX and 23 MLX switches total 84. Keep general socket compatibility unconfirmed.

## Verification

Run `node tests/r3-d1-as.cjs` from the repository root. Compare the six records in Search and Compare. Verify incorrect region suffixes, Blue switches, general hot-swap and the 61-key query exclude incompatible products. The 47 baseline queries changed only for 87-key and USB-C spellings.
