# R3-D1-AU · Candidate specifications and part search

2026-12-21 · Preview based on 3e37b20

AT established the configurations below. The current selection and availability on Amazon US remain unconfirmed. Keep all three at B with their existing purchase links. No recommendation grant was issued.

| ASIN | Configuration | Reviewed input and switch details | AT sources |
| --- | --- | --- | --- |
| B09LK1P1RD | MX Mechanical full-size Tactile Quiet · 920-010547 | Bluetooth and Logi Bolt. USB-C charging only. Fixed switches. | [Manufacturer](https://www.logitech.com/en-us/shop/p/mx-mechanical.920-010547) · [Retail listing](https://www.bestbuy.com/product/p/6502579) · [Technical evidence](https://www.tomshardware.com/reviews/logitech-mx-mechanical-keyboard) |
| B07YMHGP86 | Alloy Origins Core black US 87-key HyperX Red · HX-KB7RDX-US or 4P5P3AA#ABA | Detachable USB-C wired. Soldered linear switches. | [Manufacturer](https://hyperx.com/products/hyperx-alloy-origins-core-mechanical-gaming-keyboard) · [Retail listing](https://www.bestbuy.com/product/hyperx-alloy-origins-core-tkl-wired-mechanical-linear-red-switch-gaming-keyboard-with-rgb-back-lighting-black/6386792) · [Technical evidence](https://www.microcenter.com/support/644652/alloy_origins_core_tenkeyless_mechanical_gaming_keyboard_red_switches) · [Switch evidence](https://www.bestbuy.com/site/questions/hyperx-alloy-origins-core-tkl-wired-mechanical-linear-red-switch-gaming-keyboard-with-rgb-back-lighting-black/10749722) |
| B0D1DN9GR2 | G515 LIGHTSPEED TKL white tactile · 920-012535 | Bluetooth, LIGHTSPEED 2.4 GHz and USB-C wired. Fixed switches. | [Manufacturer](https://www.logitechg.com/en-us/shop/p/g515-tkl-wireless-keyboard.920-012535) · [Retail listing](https://www.bestbuy.com/product/logitech-g515-lightspeed-tkl-wireless-mechanical-tactile-brown-switch-gaming-keyboard-with-lightsync-rgb-white/J7H7ZYGYRQ) · [Technical evidence](https://www.tomshardware.com/peripherals/gaming-keyboards/logitech-g515-lightspeed-tkl-review) · [Switch evidence](https://www.windowscentral.com/accessories/keyboards/logitech-g515-lightspeed-tkl-wireless-gaming-keyboard-review) |

Both Logitech physical key counts remain unverified. The HyperX base code 4P5P3AA is a search alias. A different regional suffix must yield no match. Use %23 for the hash in links. Matching is limited to reviewed parts on these three records. Do not index free-text notes as input modes or part numbers.

## Verification

Run `node tests/r3-d1-as.cjs` from the repository root. Check the Logitech brand filter and full-size directory for 920-010547. Check G515 USB-C and G515 2.4 GHz in Search. Confirm 87 keys and Hot-Swappable No in Compare for the HyperX variant.

The 47-query baseline comparison adds the G515 to USB-C and 2.4 GHz variants and the Core to 87-key variants. All 467 identity and title lookups pass. Purchase URLs, 27 holds and the empty recommendation grant list remain unchanged.
