import { {{PREFIX}}_COLORS, {{PREFIX}}_TYPE, {{prefix}}SurfaceSx } from '@/ui-component/design-system';
import { Box, Stack, Typography } from '@mui/material';
import React from 'react';

/** One gallery page, drawn like its canvas board: overline, title, one line on use, then the live parts. */
export const DesignSystemBoard: React.FC<{ overline: string; title: string; text: React.ReactNode; children: React.ReactNode }> = ({
  overline,
  title,
  text,
  children,
}) => (
  <Box sx={{ ...{{prefix}}SurfaceSx, p: { xs: 2.5, md: 4 } }}>
    <Stack gap={0.5} sx={{ mb: 3 }}>
      <Typography sx={{ ...{{PREFIX}}_TYPE.overline, color: {{PREFIX}}_COLORS.primary }}>{overline}</Typography>
      <Typography sx={{ ...{{PREFIX}}_TYPE.pageTitle, color: {{PREFIX}}_COLORS.text }}>{title}</Typography>
      <Typography sx={{ ...{{PREFIX}}_TYPE.body, color: {{PREFIX}}_COLORS.muted }}>{text}</Typography>
    </Stack>
    <Stack gap={3}>{children}</Stack>
  </Box>
);

/** A titled block inside a board (the board's h2: 14/600). */
export const BoardBlock: React.FC<{ title?: React.ReactNode; note?: React.ReactNode; children: React.ReactNode }> = ({
  title,
  note,
  children,
}) => (
  <Stack gap={1.25}>
    {title && <Typography sx={{ ...{{PREFIX}}_TYPE.cardTitle, color: {{PREFIX}}_COLORS.text }}>{title}</Typography>}
    {children}
    {note && <Typography sx={{ ...{{PREFIX}}_TYPE.caption, color: {{PREFIX}}_COLORS.muted }}>{note}</Typography>}
  </Stack>
);

/** The grey "Rules" band at the foot of a board. */
export const BoardRules: React.FC<{ label?: string; children: React.ReactNode }> = ({ label = 'Rules', children }) => (
  <Box
    sx={{ display: 'flex', gap: 3, py: 1.75, px: 2, bgcolor: {{PREFIX}}_COLORS.subtle, border: `1px solid ${{{PREFIX}}_COLORS.border}`, borderRadius: 2 }}
  >
    <Typography sx={{ ...{{PREFIX}}_TYPE.bodyStrong, color: {{PREFIX}}_COLORS.text, flex: 'none' }}>{label}</Typography>
    <Typography sx={{ ...{{PREFIX}}_TYPE.body, color: {{PREFIX}}_COLORS.text2 }}>{children}</Typography>
  </Box>
);
