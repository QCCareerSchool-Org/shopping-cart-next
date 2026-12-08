import type { School } from '@/domain/school';

export interface GoogleAdsAccount {
  /** Google tag ID (e.g., AW-123456789) */
  id: string;
  /**
   * Conversion action labels, combined with id to form the send_to value (e.g., AW-123456789/AbCdEf)
   *
   * Labels aren't secret, so they live here rather than in the environment. Leave a label
   * undefined until the account has a conversion action for it; the event will be skipped.
   */
  conversionLabels: {
    addToCart?: string;
    beginCheckout?: string;
  };
}

export interface GoogleIds {
  analyticsId?: string;
  /** Google Ads accounts to send events to */
  adsAccounts: GoogleAdsAccount[];
}

/** Google Ads accounts for each school */
const designAdsAccounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { addToCart: 'seARCI-LjsMdEL_bi_8D', beginCheckout: 'Dl8ECJWfjcMdEL_bi_8D' } },
  { id: 'AW-18609902542', conversionLabels: { addToCart: '6DcWCMeJu8QdEM6n8qlF', beginCheckout: 'kZb8CKCluMQdEM6n8qlF' } },
];
const eventAdsAccounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { addToCart: 'OV_RCN7ZjMMdEL_bi_8D', beginCheckout: '-u_JCMbZi8MdEL_bi_8D' } },
  { id: 'AW-18609836240', conversionLabels: { addToCart: '2V5OCOjMv8QdENCh7qlF', beginCheckout: 'gYr8CIbcv8QdENCh7qlF' } },
];
const makeupAdsAccounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { addToCart: 'sHhXCJjzjcMdEL_bi_8D', beginCheckout: 'Q2jsCJK0jMMdEL_bi_8D' } },
];
const petAdsAccounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { addToCart: 'gnV_CPGojMMdEL_bi_8D', beginCheckout: 'e3HOCPrCjMMdEL_bi_8D' } },
  { id: 'AW-18609835316', conversionLabels: { addToCart: 'W2r4CL2KyMQdELSa7qlF', beginCheckout: 'AwtsCIjDy8QdELSa7qlF' } },
];
const wellnessAdsAccounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { addToCart: 'zN78CNyujMMdEL_bi_8D', beginCheckout: 'Hf3wCMj5i8MdEL_bi_8D' } },
];
const writingAdsAccounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { addToCart: 'D6HdCPiFjcMdEL_bi_8D', beginCheckout: 'YAkFCKaEjsMdEL_bi_8D' } },
];

/** Google Ads accounts are only used when NEXT_PUBLIC_GOOGLE_ADS_ENABLED is 'true' */
const ifEnabled = (accounts: GoogleAdsAccount[]): GoogleAdsAccount[] => (process.env.NEXT_PUBLIC_GOOGLE_ADS_ENABLED === 'true' ? accounts : []);

/**
 * Returns the Google Analytics ID and Google Ads accounts for a school
 *
 * This is the only place the IDs should be read from the environment, so that the
 * gtag configuration in the layouts and the event send_to values can't drift apart.
 *
 * NEXT_PUBLIC_ variables are inlined at build time, so each one must be referenced statically
 */
export const getGoogleIds = (school: School): GoogleIds => {
  switch (school) {
    case 'QC Design School':
      return { analyticsId: process.env.NEXT_PUBLIC_DESIGN_GOOGLE_ANALYTICS_ID, adsAccounts: ifEnabled(designAdsAccounts) };
    case 'QC Event School':
      return { analyticsId: process.env.NEXT_PUBLIC_EVENT_GOOGLE_ANALYTICS_ID, adsAccounts: ifEnabled(eventAdsAccounts) };
    case 'QC Makeup Academy':
      return { analyticsId: process.env.NEXT_PUBLIC_MAKEUP_GOOGLE_ANALYTICS_ID, adsAccounts: ifEnabled(makeupAdsAccounts) };
    case 'QC Pet Studies':
      return { analyticsId: process.env.NEXT_PUBLIC_PET_GOOGLE_ANALYTICS_ID, adsAccounts: ifEnabled(petAdsAccounts) };
    case 'QC Wellness Studies':
      return { analyticsId: process.env.NEXT_PUBLIC_WELLNESS_GOOGLE_ANALYTICS_ID, adsAccounts: ifEnabled(wellnessAdsAccounts) };
    case 'Winghill Writing School':
      return { analyticsId: process.env.NEXT_PUBLIC_WRITING_GOOGLE_ANALYTICS_ID, adsAccounts: ifEnabled(writingAdsAccounts) };
    default:
      return { adsAccounts: [] };
  }
};
