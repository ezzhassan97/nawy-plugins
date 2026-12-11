import { {{PREFIX}}_COLORS, {{PREFIX}}_TYPE, {{Prefix}}Button, {{Prefix}}IconButton, {{Prefix}}MenuList } from '@/ui-component/design-system';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeftOutlined';
import ChevronRightIcon from '@mui/icons-material/ChevronRightOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMoreOutlined';
import { Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { DESIGN_SYSTEM_BOARDS } from './boards';

/** Places where ← → belong to the control: typing, pop-ups, sliders, tabs, lists, trees, grids, menus. */
const OWN_ARROWS = [
  'input',
  'textarea',
  '[contenteditable="true"]',
  ...['dialog', 'slider', 'tab', 'tablist', 'listbox', 'tree', 'grid', 'menu'].map((role) => `[role="${role}"]`),
  // An open MUI pop-up: focus sits on its root, outside the role="dialog" paper.
  '.MuiModal-root',
].join(', ');

/** ‹ Board name · n of total › — arrows, a menu of every board, and the ← → keys. */
export const BoardSwitcher: React.FC<{ index: number; onChange: (index: number) => void }> = ({ index, onChange }) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const total = DESIGN_SYSTEM_BOARDS.length;
  const board = DESIGN_SYSTEM_BOARDS[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      // A component that used the arrows (preventDefault), or one whose arrows move inside it, keeps them.
      if (event.defaultPrevented || target.closest(OWN_ARROWS)) {
        return;
      }
      if (event.key === 'ArrowLeft' && index > 0) {
        onChange(index - 1);
      }
      if (event.key === 'ArrowRight' && index < total - 1) {
        onChange(index + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onChange, total]);

  return (
    <Stack direction="row" alignItems="center" gap={1}>
      <{{Prefix}}IconButton label="Previous board (←)" disabled={index === 0} onClick={() => onChange(index - 1)}>
        <ChevronLeftIcon />
      </{{Prefix}}IconButton>
      <{{Prefix}}Button
        variant="neutral"
        endIcon={<ExpandMoreIcon />}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{ minWidth: 220, justifyContent: 'space-between' }}
      >
        <span>
          <Typography component="span" sx={{ ...{{PREFIX}}_TYPE.caption, color: {{PREFIX}}_COLORS.muted, mr: 0.75 }}>
            {board.group}
          </Typography>
          {board.title}
        </span>
      </{{Prefix}}Button>
      <Typography sx={{ ...{{PREFIX}}_TYPE.caption, color: {{PREFIX}}_COLORS.muted, minWidth: 48, textAlign: 'center' }}>
        {index + 1} of {total}
      </Typography>
      <{{Prefix}}IconButton label="Next board (→)" disabled={index === total - 1} onClick={() => onChange(index + 1)}>
        <ChevronRightIcon />
      </{{Prefix}}IconButton>
      <{{Prefix}}MenuList
        anchor={anchor}
        onClose={() => setAnchor(null)}
        items={DESIGN_SYSTEM_BOARDS.map((entry, i) => ({ label: `${entry.group} · ${entry.title}`, onClick: () => onChange(i) }))}
      />
    </Stack>
  );
};
