'use client';

import Image from 'next/image';
import type { FC } from 'react';
import { FaAward, FaUsers } from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';

import BonusItemsImage from './career-toolkit.jpg';
import { PromoModal } from '@/components/promoModal';

interface Props {
  show: boolean;
  onHide: () => void;
}

export const Design20261223Modal: FC<Props> = props => {
  return (
    <PromoModal
      show={props.show}
      onHide={props.onHide}
      heading={<Design20261223ModalHeading />}
      left={<Design20261223ModalLeft />}
      right={<Design20261223ModalRight />}
      headerAside={<Design20261223ModalOffer />}
      footerDisclaimer="* Flexible payment plans available."
      footerMessage="Start your journey today for only $198."
      bodyClassName="bg-white"
      footerClassName="bg-light"
    />
  );
};

const Design20261223ModalHeading: FC = () => {
  return (
    <div className="position-relative z-1 flex-grow-1 text-center text-lg-start">
      <h2 className="fs-2 fw-bolder mb-2" style={{ color: '#0A0F3D' }}>
        Unlock Your Professional Design Certification
      </h2>
      <p className="text-secondary mb-0">Enroll in any design course and receive a <strong>second course FREE, plus $100 off.</strong></p>
    </div>
  );
};

const Design20261223ModalOffer: FC = () => (
  <div className="position-relative z-1 text-center text-lg-end bg-light p-3 rounded-3 border mx-auto" style={{ maxWidth: 500 }}>
    <div className="small fw-bold text-center">Save up to an additional</div>
    <div className="fs-2 fw-bold text-center text-primary" style={{ lineHeight: 1.1 }}>$300</div>
    <div className="small fw-bold text-center">when you pay in full today!*</div>
  </div>
);

const Design20261223ModalLeft: FC = () => (
  <div className="d-flex flex-column gap-4">
    {features.map(feature => (
      <div key={feature.title} className="d-flex gap-3">
        <div className="flex-shrink-0 d-flex align-items-center justify-content-center bg-black border shadow-sm" style={{ width: 48, height: 48, borderRadius: '50%' }}>
          {feature.icon}
        </div>
        <div>
          <h4 className="fs-5 sans-serif mb-1" style={{ color: '#0A0F3D' }}>{feature.title}</h4>
          <p className="text-secondary mb-0">{feature.description}</p>
        </div>
      </div>
    ))}
  </div>
);

const Design20261223ModalRight: FC = () => (
  <>
    <div className="container p-0 rounded overflow-hidden border">
      <Image src={BonusItemsImage} alt="" className="img-fluid" />
      <div className="p-4 rounded bg-light">
        <h4 className="fw-bold mb-2">CAREER-LAUNCH TOOLKIT INCLUDED</h4>
        <p className="mb-0">Every course enrollment includes ready-to-use client contracts, invoice templates, marketing and business planning tools, plus 4 months of access to DesignFiles.</p>
      </div>
    </div>
  </>
);

const features = [
  {
    icon: <FaUsers className="fs-4 text-primary" />,
    title: 'Learn From Expert Instructors',
    description: 'We\'ve hand-selected the top home design professionals in the industry to guide you through your course material.',
  },
  {
    icon: <FaAward className="fs-4 text-primary" />,
    title: 'Industry-Recognized Certifications',
    description: 'Graduate with professional design certifications and open up a world of career & business opportunities.',
  },
  {
    icon: <FaArrowTrendUp className="fs-4 text-primary" />,
    title: 'Business Training Included',
    description: 'Each course includes built-in business training to help you launch your career and grow your clientele as a newly certified decorator or designer.',
  },
];
