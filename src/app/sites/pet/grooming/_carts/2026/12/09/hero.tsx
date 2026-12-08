import type { FC } from 'react';

import DesktopEnds from './desktop-grooming-ends.jpg';
import Desktop from './desktop-grooming.jpg';
import MobileEnds from './mobile-grooming-ends.jpg';
import Mobile from './mobile-grooming.jpg';
import { PromoImage } from '@/components/promoImage';

interface Props {
  variant?: 'lastChance';
}

export const Hero20261209: FC<Props> = ({ variant }) => {
  const [ desktopSrc, mobileSrc ] = variant === 'lastChance' ? [ DesktopEnds, MobileEnds ] : [ Desktop, Mobile ];

  return <PromoImage desktopSrc={desktopSrc} mobileSrc={mobileSrc} />;
};
