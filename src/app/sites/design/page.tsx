import { Suspense } from 'react';

import { Design20261128 } from './_carts/2026/11/28';
import { Design20261209 } from './_carts/2026/12/09';
import { Design20261223 } from './_carts/2026/12/23';
import { DesignFallback } from './_carts/fallback';
import { getDate } from '@/lib/getDate';
import { december09, december23, november28 } from '@/periods';
import type { PageComponent } from '@/serverComponent';

const DesignPage: PageComponent = async props => {
  const searchParams = await props.searchParams;
  const date = await getDate(searchParams.date);

  return (
    <Suspense>
      {december23.contains(date)
        ? <Design20261223 date={date} period={december23.toDTO()} />
        : december09.contains(date)
          ? <Design20261209 date={date} period={december09.toDTO()} />
          : november28.contains(date)
            ? <Design20261128 date={date} period={november28.toDTO()} />
            : <DesignFallback date={date} />
      }
    </Suspense>
  );
};

export default DesignPage;
