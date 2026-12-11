/**
 * {{Product}} design tokens: the only colours, fonts, sizes and radii {{Product}} uses.
 * The theme reads them, so plain MUI components already follow them.
 * Fill every value from the scan (the colours the product already uses most) or from the chosen direction.
 * A value not here is a design decision: ask, then add it here.
 */

export const {{PREFIX}}_COLORS = {
  /** Buttons, links, focus, active filter. */
  primary: '#015A9A',
  primaryHover: '#014B84',
  /** Count tags, selected option. */
  primaryTint: '#EFF6FF',
  /** Titles, values. */
  text: '#1B1B1D',
  /** Labels, body. */
  text2: '#374151',
  /** Captions, IDs, times, counts. */
  muted: '#6B7280',
  /** Placeholders, hints, disabled, icons. */
  faint: '#9CA3AF',
  /** Inputs, filter triggers, hovered surfaces. */
  controlBorder: '#D5D7DA',
  /** Cards, dividers. */
  border: '#E5E7EB',
  /** Tab bar, image frame. */
  fill: '#F3F4F6',
  /** Table header and footer bands. */
  subtle: '#F8FAFC',
  /** Page background. */
  page: '#EEF2F6',
  /** Cards, inputs, drawers, pop-ups. */
  surface: '#FFFFFF',
} as const;

/** Status colours: `base` drives the 12% fill and 25% border, `text` the label. */
export const {{PREFIX}}_STATUS = {
  success: { base: '#16A34A', text: '#16A34A' },
  warning: { base: '#F59E0B', text: '#B45309' },
  danger: { base: '#EF4444', text: '#DC2626' },
  info: { base: '#2563EB', text: '#2563EB' },
  ai: { base: '#7C3AED', text: '#7C3AED' },
  neutral: { base: '#6B7280', text: '#4B5563' },
} as const;
export type {{Prefix}}StatusTone = keyof typeof {{PREFIX}}_STATUS;

/** Notice fills, lines and inks. */
export const {{PREFIX}}_TINTS = {
  dangerSoft: '#FEF2F2', dangerLine: '#FECACA', dangerInk: '#991B1B',
  successSoft: '#F0FDF4', successLine: '#BBF7D0', successInk: '#166534',
  warningSoft: '#FFFBEB', warningLine: '#FDE68A', warningInk: '#92400E',
} as const;

/** Text and controls on dark or filled surfaces. */
export const {{PREFIX}}_ON_DARK = { text: '#FFFFFF', muted: 'rgba(255,255,255,0.75)', divider: 'rgba(255,255,255,0.14)' } as const;

/** Charts and value tags, always in this order; `_OTHER` for "Other". Validate with the dataviz skill. */
export const {{PREFIX}}_DATA_PALETTE = ['#015A9A', '#00A3B4', '#D97706', '#7C3AED', '#FF7043', '#DB2777'] as const;
export const {{PREFIX}}_DATA_OTHER = '#9CA3AF';

export const {{PREFIX}}_FONT = `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`;

/** Ten text styles; sizes only 11, 12, 13, 14, 16, 20. Spread one into `sx`, never a raw fontSize. */
export const {{PREFIX}}_TYPE = {
  pageTitle: { fontSize: 20, lineHeight: '28px', fontWeight: 600 },
  section: { fontSize: 16, lineHeight: '24px', fontWeight: 600 },
  cardTitle: { fontSize: 14, lineHeight: '20px', fontWeight: 600 },
  body: { fontSize: 13, lineHeight: '20px', fontWeight: 400 },
  bodyStrong: { fontSize: 13, lineHeight: '20px', fontWeight: 600 },
  label: { fontSize: 12, lineHeight: '16px', fontWeight: 500 },
  caption: { fontSize: 12, lineHeight: '16px', fontWeight: 400 },
  overline: { fontSize: 11, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' as const },
  fine: { fontSize: 11, lineHeight: '16px', fontWeight: 400 },
  number: { fontSize: 20, lineHeight: '28px', fontWeight: 700 },
} as const;

/** Radius: 8 surfaces and controls, 6 pills nested in a bar, 4 checkboxes, round tags and avatars. */
export const {{PREFIX}}_RADIUS = 8;
export const {{PREFIX}}_RADIUS_SM = 6;
export const {{PREFIX}}_RADIUS_XS = 4;
export const {{PREFIX}}_RADIUS_ROUND = 999;

/** Control and row heights. */
export const {{PREFIX}}_CONTROL_HEIGHT = 32;
export const {{PREFIX}}_CONTROL_HEIGHT_SM = 28;
export const {{PREFIX}}_CONTROL_HEIGHT_LG = 36;
export const {{PREFIX}}_ROW_HEIGHT = 48;
export const {{PREFIX}}_ROW_HEIGHT_COMPACT = 40;

/** A surface: white, 1px border, no shadow (flat). */
export const {{prefix}}SurfaceSx = {
  bgcolor: {{PREFIX}}_COLORS.surface,
  border: `1px solid ${{{PREFIX}}_COLORS.border}`,
  borderRadius: `${{{PREFIX}}_RADIUS}px`,
} as const;
