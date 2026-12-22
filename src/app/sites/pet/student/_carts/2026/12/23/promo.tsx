'use client';

import type { FC } from 'react';

import { HeroStudent20261223 } from './hero';
import { CountDownTimerWrapper } from '@/components/countDownTimer/countDownTimerWrapper';
import { Section } from '@/components/section';
import type { LastChancePeriodDTO } from '@/lib/period';

const backgroundColor = '#c0c1cf';

interface Props {
  date: number;
  period: LastChancePeriodDTO;
}

export const PetStudent20261223Promo: FC<Props> = ({ date, period }) => {

  return (
    <>
      <Section style={{ backgroundColor }} noPadding>
        <HeroStudent20261223 />
      </Section>
      <CountDownTimerWrapper
        date={date}
        showDate={period.lastChance}
        endDate={period.end}
        message={<span style={{ textTransform: 'uppercase' }}>This special offer ends soon!</span>}
        className="bg-primary text-light"
      />
    </>
  );
};
