import type { FC } from 'react';

import DesktopEnds from './desktop-training-ends.jpg';
import Desktop from './desktop-training.jpg';
import MobileEnds from './mobile-training-ends.jpg';
import Mobile from './mobile-training.jpg';
import { PromoImage } from '@/components/promoImage';

interface Props {
  variant?: 'lastChance';
}

export const Hero20261209: FC<Props> = ({ variant }) => {

  const [ desktopSrc, mobileSrc ] = variant === 'lastChance'
    ? [ DesktopEnds, MobileEnds ]
    : [ Desktop, Mobile ];

  return <PromoImage desktopSrc={desktopSrc} mobileSrc={mobileSrc} />;
};
