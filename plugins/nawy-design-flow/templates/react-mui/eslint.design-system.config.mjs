// The {{Product}} design-system check: pages use the shared library (`@/ui-component/design-system`) and the tokens
// (`src/themes/{{product}}-tokens.ts`), never plain MUI controls or raw colours. Run with `yarn check:design-system`
// (changed lines only) or `yarn check:design-system --all` (every file). Rules: `.agents/skills/{{product}}-design-system/SKILL.md`.
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import reactHooks from 'eslint-plugin-react-hooks';

const LIBRARY_HINT = 'If no shared component fits, build it in src/ui-component/design-system first (gallery page + {{Product}} Design board).';

/** Plain MUI controls that have a shared {{Product}} component. */
const MUI_TO_LIBRARY = {
  Button: '{{Prefix}}Button',
  IconButton: '{{Prefix}}IconButton',
  TextField: '{{Prefix}}TextField, {{Prefix}}NumberField or {{Prefix}}DateField',
  Select: '{{Prefix}}Select / {{Prefix}}MultiSelect',
  Autocomplete: '{{Prefix}}Select or the shared pickers',
  Dialog: '{{Prefix}}Dialog',
  DialogTitle: '{{Prefix}}Dialog',
  DialogContent: '{{Prefix}}Dialog',
  DialogActions: '{{Prefix}}Dialog',
  Drawer: '{{Prefix}}Drawer',
  Chip: '{{Prefix}}Tag, {{Prefix}}StatusPill or {{Prefix}}CountTag',
  Table: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TableHead: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TableBody: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TableRow: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TableCell: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TableContainer: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TableSortLabel: '{{Prefix}}Table or {{Prefix}}CompactTable',
  TablePagination: '{{Prefix}}Table',
  Pagination: '{{Prefix}}Table',
  Tabs: '{{Prefix}}Tabs',
  Tab: '{{Prefix}}Tabs',
  Checkbox: '{{Prefix}}Checkbox',
  Radio: '{{Prefix}}Radio',
  RadioGroup: '{{Prefix}}Radio or {{Prefix}}ChoiceCard',
  Switch: '{{Prefix}}Switch',
  ToggleButton: '{{Prefix}}Segmented',
  ToggleButtonGroup: '{{Prefix}}Segmented',
  Menu: '{{Prefix}}ActionsMenu or {{Prefix}}DropdownButton',
  Skeleton: '{{Prefix}}Shimmer / {{Prefix}}TableShimmer',
  CircularProgress: '{{Prefix}}Progress, or loading on {{Prefix}}Button',
  LinearProgress: '{{Prefix}}Progress',
  Avatar: '{{Prefix}}Avatar',
  AvatarGroup: '{{Prefix}}AvatarGroup',
  Stepper: '{{Prefix}}Stepper',
  Step: '{{Prefix}}Stepper',
  StepLabel: '{{Prefix}}Stepper',
  Snackbar: 'enqueueSnackbar',
  Alert: '{{Prefix}}Notice, or enqueueSnackbar for a toast',
  Card: '{{Prefix}}Card',
  CardContent: '{{Prefix}}Card',
  Tooltip: '{{Prefix}}Tooltip',
  MenuItem: '{{Prefix}}MenuRow (or {{Prefix}}MenuList items)',
  Popover: '{{Prefix}}Popover',
  Popper: '{{Prefix}}Popper',
  Badge: '{{Prefix}}Badge',
  Slider: '{{Prefix}}Slider',
  FormControlLabel: '{{Prefix}}ControlLabel',
  Accordion: '{{Prefix}}Accordion (or {{Prefix}}AccordionPanel for a custom header)',
  AccordionSummary: '{{Prefix}}Accordion (or {{Prefix}}AccordionHeader)',
  AccordionDetails: '{{Prefix}}Accordion (or {{Prefix}}AccordionBody)',
  Breadcrumbs: '{{Prefix}}Breadcrumbs',
};

const muiMessage = (name) => `Plain MUI ${name}: use ${MUI_TO_LIBRARY[name]} from '@/ui-component/design-system'. ${LIBRARY_HINT}`;

const restrictedImports = {
  paths: [
    ...['@mui/material', '@mui/material/index'].map((name) => ({
      name,
      importNames: Object.keys(MUI_TO_LIBRARY),
      message: `Plain MUI control: use its {{Prefix}}* component from '@/ui-component/design-system' (see .agents/skills/{{product}}-design-system/SKILL.md, "Which component"). ${LIBRARY_HINT}`,
    })),
    ...Object.keys(MUI_TO_LIBRARY).map((name) => ({ name: `@mui/material/${name}`, message: muiMessage(name) })),
    { name: '@mui/lab', importNames: ['LoadingButton'], message: `Use {{Prefix}}Button with loading. ${LIBRARY_HINT}` },
    { name: '@mui/lab/LoadingButton', message: `Use {{Prefix}}Button with loading. ${LIBRARY_HINT}` },
    { name: 'react-dropzone', message: `Use {{Prefix}}DropZone. ${LIBRARY_HINT}` },
  ],
};

const HEX = '#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\\b|^#[0-9a-fA-F]{3}$|rgba?\\(';
const TOKEN_MESSAGE = 'Raw colour: use a token ({{PREFIX}}_COLORS, {{PREFIX}}_STATUS, {{PREFIX}}_TINTS, {{PREFIX}}_ON_DARK, {{PREFIX}}_DATA_*, {{PREFIX}}_MAP). A colour the tokens lack is a design decision: ask, then add it to src/themes/{{product}}-tokens.ts.';

const SHADOW_MESSAGE = 'Shadows are not used (flat design): a 1 px {{PREFIX}}_COLORS.border line instead (an inset line is fine).';

const restrictedSyntax = [
  { selector: `Literal[value=/${HEX}/]`, message: TOKEN_MESSAGE },
  { selector: `TemplateElement[value.raw=/${HEX}/]`, message: TOKEN_MESSAGE },
  // An inset shadow is a line drawn inside the box (selection ring, accent bar), so it is allowed.
  {
    selector: "Property[key.name='boxShadow'] Literal[value=/^(?!none$|inset )./]",
    message: SHADOW_MESSAGE,
  },
  {
    selector: "Property[key.name='boxShadow'] TemplateLiteral > TemplateElement:first-child[value.raw=/^(?!inset )./]",
    message: SHADOW_MESSAGE,
  },
  {
    selector: "Property[key.name='fontSize'][value.type='Literal'][value.raw!=/^(14|16|18|20|24|32|'inherit'|'small'|'medium'|'large'|'1rem')$/]",
    message: 'Raw font size: spread an {{PREFIX}}_TYPE style (body, label, caption, …). Icons may use 14 (inline with a caption), 16, 18, 20, 24 or 32.',
  },
  {
    selector: "Property[key.name='borderRadius'][value.type='Literal'][value.raw!=/^(0|'50%'|999|'999px')$/]",
    message: 'Raw radius: use `${{{PREFIX}}_RADIUS}px` (8), {{PREFIX}}_RADIUS_SM (6), {{PREFIX}}_RADIUS_XS (4) or {{PREFIX}}_RADIUS_ROUND.',
  },
];

/** The shared library itself is built on MUI and the tokens, so it is not checked here. */
export const DESIGN_SYSTEM_LIBRARY = [
  'src/ui-component/design-system/**',
  'src/themes/**',
  // Add other folders the library is built from (a table, filters, pickers) and the gallery page.
  'src/pages/playground/design-system/**',
];

export default [
  { ignores: DESIGN_SYSTEM_LIBRARY },
  {
    files: ['src/**/*.{ts,tsx}'],
    // Loaded only so existing eslint-disable comments for their rules resolve; none of their rules run here.
    plugins: { '@typescript-eslint': typescriptEslint, 'react-hooks': reactHooks },
    languageOptions: { parser: tsParser, ecmaVersion: 2022, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } },
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    rules: {
      'no-restricted-imports': ['error', restrictedImports],
      'no-restricted-syntax': ['error', ...restrictedSyntax],
    },
  },
];
