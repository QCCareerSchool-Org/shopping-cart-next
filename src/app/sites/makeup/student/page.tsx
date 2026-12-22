import { Suspense } from 'react';

import { MakeupStudent20261116 } from './_carts/2026/11/16';
import { MakeupStudent20261128 } from './_carts/2026/11/28';
import { MakeupStudent20261223 } from './_carts/2026/12/23';
import { MakeupStudentFallback } from './_carts/fallback';
import { getDate } from '@/lib/getDate';
import { december23, november16, november28 } from '@/periods';
import type { PageComponent } from '@/serverComponent';

const MakeupStudentPage: PageComponent = async props => {
  const searchParams = await props.searchParams;
  const date = await getDate(searchParams.date);

  return (
    <Suspense>
      {december23.contains(date)
        ? <MakeupStudent20261223 date={date} period={december23.toDTO()} />
        : november28.contains(date)
          ? <MakeupStudent20261128 date={date} period={november28.toDTO()} />
          : november16.contains(date)
            ? <MakeupStudent20261116 date={date} period={november16.toDTO()} />
            : <MakeupStudentFallback date={date} />
      }
    </Suspense>
  );
};

export default MakeupStudentPage;
