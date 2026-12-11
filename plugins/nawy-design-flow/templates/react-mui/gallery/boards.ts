import React from 'react';

export interface DesignSystemBoardEntry {
  /** Used in the address: /playground/design-system?board=<id>. */
  id: string;
  title: string;
  group: string;
  page: React.LazyExoticComponent<React.FC>;
}

/** The gallery pages, in the order of the "{{Product}} Design" artifact boards (DS-*). */
export const DESIGN_SYSTEM_BOARDS: DesignSystemBoardEntry[] = [
  { id: 'color', title: 'Colour', group: 'Foundations', page: React.lazy(() => import('./boards/ColorBoard')) },
  { id: 'type', title: 'Type', group: 'Foundations', page: React.lazy(() => import('./boards/TypeBoard')) },
  { id: 'color', title: 'Colour', group: 'Foundations', page: React.lazy(() => import('./boards/ColorBoard')) },
  // one entry per board, in the order of the design artifact's DS-* boards
];
