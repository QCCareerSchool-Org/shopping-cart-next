import { Suspense } from 'react';

import { Grooming20261128 } from './_carts/2026/11/28';
import { Grooming20261209 } from './_carts/2026/12/09';
import { Grooming20261223 } from './_carts/2026/12/23';
import { PetFallback } from './_carts/fallback';
import { getDate } from '@/lib/getDate';
import { december09, december23, november28 } from '@/periods';
import type { PageComponent } from '@/serverComponent';

const PetPage: PageComponent = async props => {
  const searchParams = await props.searchParams;
  const date = await getDate(searchParams.date);

  return (
    <Suspense>
      {/* TODO: add grooming fallback */}
      {december23.contains(date)
        ? <Grooming20261223 date={date} period={december23.toDTO()} />
        : december09.contains(date)
          ? <Grooming20261209 date={date} period={december09.toDTO()} />
          : november28.contains(date)
            ? <Grooming20261128 date={date} period={november28.toDTO()} />
            : <PetFallback date={date} />
      }
    </Suspense>
  );
};

export default PetPage;
