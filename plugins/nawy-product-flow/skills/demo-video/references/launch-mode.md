# Launch mode: a 20–45 s launch film

Sells one idea fast: the problem in a line, the product doing the thing, the payoff, the name. Not a tutorial.

## 1. Pick the tooling (check, say plainly what you can do)

| Available | Use | What it can really do |
|---|---|---|
| `hyperframes` skills installed (HTML → video) | `hyperframes` (read it first), `hyperframes-registry` for kinetic type, transitions, title cards | real motion design: kinetic type, masked reveals, camera moves over screenshots, transitions; renders MP4 locally |
| `remotion:*` skills installed | `remotion:remotion-create` / `remotion-render` | same class of output, React-based; needs Node and a first `npm install` (~200 MB) |
| neither | this skill's own renderer (`scripts/`, walkthrough storyboard) | title card + 3–4 zoomed product shots with short captions, faster pacing (`seconds` 2–3 per scene), outro. No kinetic type, no music, no 3D |

Say the limits before building: no stock footage or AI-generated product UI (real screens only), no voice-over unless
the person provides one, music is **not** added: the film is cut to a beat grid (every 0.5 s at 120 BPM) so they can
drop a licensed track in later (or the `media-use` skill if installed and they ask). Paid generation (AI video,
voice) only after showing the cost and getting a yes.

## 2. Script (show it, settle it)

A table, 5–7 beats, total 20–45 s:

| # | Seconds | On screen | Text (≤ 6 words) | Motion |
|---|---|---|---|---|
| 1 | 0–3 | navy, logo | "Floor plans took days." | type slams in word by word |
| 2 | 3–7 | product shot, zoom to the upload | "Now: drop a brochure." | push-in, highlight ring |
| … | | | | |
| last | | logo + product | "Live in IMS" | settle, hold 2 s |

Rules: one idea per beat, the product on screen by second 5, real numbers only if Verified, Poppins only, Nawy
colours (navy ground, blue and teal accents, one orange hit), logo on its white badge, never recoloured.

## 3. Two variations (always offer both)

- **A · Bold**: fast cuts (≈ 1.5 s), big kinetic type, high contrast navy/white, 20–25 s.
- **B · Calm**: slower glides (≈ 3 s), product-first, light ground, captions small, 35–45 s.
Render a 3-frame preview of each (stills at key beats), let the person pick, then render the full one (or both).

## 4. Deliver

1920×1080 MP4 (and 1080×1920 vertical on request), silent, in `<workspace>/outputs/videos/<feature>-launch/`. Give the
path, the beat list, and how to add music (any editor, or ask for it).
