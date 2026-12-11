import { {{Prefix}}Shimmer, PageHeader } from '@/ui-component/design-system';
import { Box } from '@mui/material';
import { Suspense, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BoardSwitcher } from './BoardSwitcher';
import { DESIGN_SYSTEM_BOARDS } from './boards';

/** {{GalleryMenu}} › Design system: one page per design board, every shared component live. */
const DesignSystemPlayground = () => {
  const [params, setParams] = useSearchParams();
  const found = DESIGN_SYSTEM_BOARDS.findIndex((board) => board.id === params.get('board'));
  const index = found < 0 ? 0 : found;
  const Board = DESIGN_SYSTEM_BOARDS[index].page;

  const go = useCallback(
    (next: number) => {
      setParams({ board: DESIGN_SYSTEM_BOARDS[next].id });
      window.scrollTo({ top: 0 });
    },
    [setParams],
  );

  return (
    <>
      <PageHeader
        title="Design system"
        subtitle="Every shared {{Product}} component, live. Import from @/ui-component/design-system; build new shared UI there first."
        actions={<BoardSwitcher index={index} onChange={go} />}
      />
      <Box sx={{ pb: 4 }}>
        <Suspense fallback={<{{Prefix}}Shimmer height={480} />}>
          <Board />
        </Suspense>
      </Box>
    </>
  );
};

export default DesignSystemPlayground;
