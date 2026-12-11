// The ONE import point for {{Product}} UI: `import { {{Prefix}}Button } from '@/ui-component/design-system'`.
// Tokens first, then raw components, then entity (record) components. Every export has a gallery board.
export * from '@/themes/{{product}}-tokens';

// Raw components (one file each: {{Prefix}}<Thing>.tsx)
export * from './{{Prefix}}Button';
// export * from './{{Prefix}}IconButton';  {{Prefix}}TextField, {{Prefix}}Select, {{Prefix}}Dialog, {{Prefix}}Drawer, {{Prefix}}Tag,
// {{Prefix}}StatusPill, {{Prefix}}CountTag, {{Prefix}}Card, {{Prefix}}Tabs, {{Prefix}}EmptyState, {{Prefix}}Shimmer, {{Prefix}}Toast, …

// Shell: PageHeader, {{Prefix}}Breadcrumbs, the sidebar and top bar parts

// Entity components: one card + one drawer per record, variants by prop (never a copy)
// export * from './entities/{{Prefix}}<Record>Card';
