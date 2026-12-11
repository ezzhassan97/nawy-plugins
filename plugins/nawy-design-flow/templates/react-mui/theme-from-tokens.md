# The theme reads the tokens (React + MUI)

So plain MUI already looks right before any page changes. In the product's `src/themes/` (keep its file names):

- `palette.primary.main` = `{{PREFIX}}_COLORS.primary`, `text.primary/secondary` = `text` / `text2`, `divider` =
  `border`, `background.default` = `page`, `background.paper` = `surface`; status colours from `{{PREFIX}}_STATUS`.
- `typography.fontFamily` = `{{PREFIX}}_FONT`, `fontSize` 13; map `h1…h6`, `body1/2`, `caption`, `overline` to
  `{{PREFIX}}_TYPE` styles.
- `shape.borderRadius` = `{{PREFIX}}_RADIUS`; `shadows` all `'none'` (flat).
- `components`: `MuiButton` / `MuiTextField` / `MuiSelect` heights from `{{PREFIX}}_CONTROL_HEIGHT`; `MuiPaper`
  `elevation` → border instead of shadow; `MuiTableRow` height `{{PREFIX}}_ROW_HEIGHT`; `MuiTooltip` dark ink.
- Never change behaviour (default props that alter what a control does) in the theme: look only.

After it lands, open 3 busy pages (a list, a details page, a form) and compare with before: the look may shift,
nothing may break.
