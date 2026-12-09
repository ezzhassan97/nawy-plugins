# The product's Design System page

The first page of the product's single design artifact. It documents what the code already has (learned
read-only), not a wish list; gaps are listed as "missing" for the audit and stories.

## Sections, in order

1. **Header**: product, "Design System", last updated, source (repo + commit or "from screenshots").
2. **Principles**: 3–5 one-liners (e.g. "Flat: borders, no shadows", "One primary action per area").
3. **Tokens**, each as a swatch or sample with its code name:
   - colours: brand, text (primary, muted, faint), borders, fills, status (success, warning, danger, info, ai),
     data palette;
   - type scale: each style's size/line-height/weight with a sample line;
   - spacing, radius, control heights, row heights, shadows (or "none").
4. **Components**: one card per component: live rendered example (HTML/CSS that matches the product's look), its
   code name and import path, variants and sizes, when to use, one do and one don't. Order: buttons, icon buttons,
   inputs, selects, search, checkbox/radio/switch, tags/pills/status, counts, tables, pagination, cards, stat cards,
   dialogs (sizes), drawers (sizes), tabs, breadcrumbs, toasts, empty states.
5. **Patterns**: list page (header → filters → table), details page, create/edit form, confirmation dialog, bulk
   actions, empty and error states.
6. **Missing / inconsistent**: what has no shared component yet, linked to the latest audit.

## Rules

- Rendered in the product's own look (its font and colours), wrapped in the Nawy artifact style only for the page
  chrome.
- Compact: a component card fits on one screen; no long prose.
- Navigation: a left list of sections with anchors; each section and component has a `#hash` for sharing.
- The artifact's later pages are designs: one page per feature, newest first, each linking its story.

IMS reference: the frontend's `src/themes/ims-tokens.ts`, `src/ui-component/design-system/` (`Ims*` components) and
the in-app gallery at Tech Playground › Design system are the source of truth for IMS.
