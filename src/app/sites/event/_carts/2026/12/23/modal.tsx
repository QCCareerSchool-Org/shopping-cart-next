'use client';

import type { FC } from 'react';
import { FaCheckCircle, FaPlusCircle } from 'react-icons/fa';

import { PromoModal, PromoModalDarkBlueBox } from '@/components/promoModal';

interface Props {
  show: boolean;
  onHide: () => void;
}

export const Event20261223Modal: FC<Props> = props => (
  <PromoModal
    show={props.show}
    onHide={props.onHide}
    heading={<Event20261223ModalHeading />}
    left={<Event20261223ModalLeft />}
    right={<Event20261223ModalRight />}
    headerAside={<Event20261223ModalOffer />}
    footerMessage={<>Start your journey today for only <span className="text-primary">$75</span>.</>}
  />
);

const Event20261223ModalHeading: FC = () => (
  <div className="position-relative z-1 flex-grow-1">
    <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill small fw-bold text-uppercase mb-3" style={{ backgroundColor: 'rgba(13, 110, 253, 0.1)', color: '#0A0F3D', border: '1px solid rgba(13, 110, 253, 0.2)' }}>
      <FaPlusCircle /> Additional Certifications
    </div>
    <h2 className="fs-2 fw-bolder mb-2" style={{ color: '#0A0F3D' }}>Unlock Your Event Planning Career</h2>
    <p className="text-secondary mb-0">Enroll in any foundation course and get two specialty courses FREE, plus save $100!</p>
  </div>
);

const Event20261223ModalOffer: FC = () => (
  <div className="position-relative z-1 text-center text-lg-end bg-light p-3 rounded-3 border mx-auto" style={{ maxWidth: 300 }}>
    <div className="small fw-bold text-uppercase">Save an additional</div>
    <div className="fs-2 fw-bold" style={{ color: '#0A0F3D', lineHeight: 1.1 }}>$300+</div>
    <div className="small fw-bold text-uppercase">when you pay in full today!*</div>
  </div>
);

const Event20261223ModalLeft: FC = () => (
  <>
    <div>
      <h3 className="fs-5 sans-serif fw-bold mb-4" style={{ color: '#0A0F3D' }}>Expand Your Services with 2 Free Specialty Courses</h3>
      <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
        {services.map(service => (
          <li key={service} className="d-flex align-items-start gap-3">
            <div style={{ width: 16 }}><FaCheckCircle className="text-primary mt-1 flex-shrink-0" /></div>
            <div className="text-start">{service}</div>
          </li>
        ))}
      </ul>
    </div>
    <PromoModalDarkBlueBox>
      <h4 className="fw-bold sans-serif fs-4 mb-2 d-flex align-items-center gap-2">
        <span className="bg-primary small px-2 py-1 rounded text-uppercase fw-bold" style={{ color: '#0A0F3D', fontSize: '0.75rem' }}>Bonus</span>
        BONUS Free Software Access
      </h4>
      <p className="small mb-0">Enroll today and get six months of free access to <strong>AislePlanner</strong> software to streamline your new business.</p>
    </PromoModalDarkBlueBox>
  </>
);

const Event20261223ModalRight: FC = () => (
  <div>
    <h4 className="fw-bold mb-2">Lifetime Certification</h4>
    <p>Earn globally recognized designations that build credibility and support your career long-term.</p>
    <h4 className="fw-bold mb-2">Mentorship from Industry Experts</h4>
    <p>Professional audio feedback sessions from a practicing event expert and business owner.</p>
    <h4 className="fw-bold mb-2">Business Training Built In</h4>
    <p className="mb-0">Actionable strategies and mentorship to confidently launch, market, and grow your business</p>
  </div>
);

const services = [
  'Plan unforgettable weddings and events clients rave about',
  'Design stunning event spaces that elevate every experience',
  'Take on corporate and branded events with confidence',
  'Execute destination weddings seamlessly from start to finish',
  'Step into luxury event planning and attract high-paying clients',
];
