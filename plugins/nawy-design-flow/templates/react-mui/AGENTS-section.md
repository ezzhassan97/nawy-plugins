## {{Product}} design system

Every UI change uses the {{Product}} design system: read `.agents/skills/{{product}}-design-system/SKILL.md` first.
Import shared UI from `@/ui-component/design-system` (live gallery: {{GalleryMenu}} › Design system); a new reusable
component is built there first, then used by the page; colours, type and radius come only from
`src/themes/{{product}}-tokens.ts`. Run `yarn check:design-system` after every UI change; it must pass (Claude Code
also runs it at the end of each turn through the Stop hook in `.claude/settings.json`). When no shared component
fits, ask the user before building a new one in the library. A record that already has a card or drawer is always
shown with that one, never a new version.
