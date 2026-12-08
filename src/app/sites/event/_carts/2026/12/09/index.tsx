import type { FC } from 'react';

import { Event20261209Promo } from './promo';
import { agreementLinks } from '@/app/sites/event/agreementLinks';
import { courseGroups } from '@/app/sites/event/courseGroups';
import { Guarantee } from '@/app/sites/event/guarantee';
import { BogoEventDynamicCourseMessage } from '@/components/dynamicCourseMessages/bogoEvent';
import { Save50CourseMessage } from '@/components/dynamicCourseMessages/save50';
import { Form } from '@/components/form';
import type { LastChancePeriodDTO } from '@/lib/period';

interface Props {
  date: number;
  period: LastChancePeriodDTO;
}

export const Event20261209: FC<Props> = ({ date, period }) => (
  <>
    <Event20261209Promo date={date} period={period} />
    <Form
      date={date}
      courseGroups={courseGroups}
      school="QC Event School"
      guarantee={Guarantee}
      successLink="https://www.qceventplanning.com/welcome-to-the-school"
      agreementLinks={agreementLinks}
      dynamicCourseDescriptions="HIDE"
      visualPaymentPlans
      promoCodeDefault="BOGO"
      dynamicCourseMessages={[ BogoEventDynamicCourseMessage, Save50CourseMessage ]}
    />
  </>
);
