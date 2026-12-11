# Nawy design-artifact style

Every HTML page, deck, prototype board, analysis or reference page made by this plugin follows it, so pages from
any squad member look like one team made them. Product UI inside a repo follows that repo's own design system
instead (see the design skill).

## Type and colour (from nawy.com)

| Token | Value | Use |
|---|---|---|
| Font | **Poppins only**, 400/500/600/700 (Google Fonts, or the files in `skills/demo-video/assets/fonts/`) | everything; no second font, no system fallbacks shown |
| Navy | `#1E4164` | text, headings, dark buttons, cover backgrounds |
| Blue | `#015C9A` | primary buttons, links, key numbers, active tab |
| Orange | `#FF7043` | one highlight per view at most |
| Teal / cyan | `#7DCBC1` / `#00BDCF` | chart series, diagram fills |
| Muted | `#5B6573` | captions, notes, sources |
| Border | `#E6E6E6` | cards, tables |
| Page / soft | `#FFFFFF` / `#F5F7FA` | background / alternating sections |

Light theme only. Logo: `skills/weekly-review/assets/site/brand/nawy-logo.svg`, inlined, on white, never recoloured or redrawn.

## Compact by default

- Tight spacing: 8 px grid; section gaps 24–32 px, card padding 16 px, table rows 36–40 px. No hero banners, no
  big empty bands.
- Short text: headings ≤ 6 words, one-line leads, bullets ≤ 12 words. Conclusion first, detail after.
- No filler: no decorative icons, stock images, gradients, glows or "lorem"; no intro paragraph that repeats the title.
- Cards: white, radius 12 px, shadow `0 0 4px rgba(0,0,0,.04), 0 8px 16px rgba(0,0,0,.08)`. Buttons and inputs 8 px.
- Base size 14 px body, 12 px captions, 20–28 px headings; numbers in Blue, 28–40 px.
- Tables over paragraphs for comparisons; one chart per idea; every number says its source and date.
- One self-contained HTML file per deliverable (CSS inline, images in an `assets/` folder next to it), opens in any
  browser, no build.
- Check at 1440 and 390 px wide: no sideways scroll, nothing overflowing, no console errors.

`/impeccable critique` and `/impeccable polish` (when installed) on the finished page; keep its fixes inside these rules.
