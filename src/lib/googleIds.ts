import type { School } from '@/domain/school';

export interface GoogleIds {
  analyticsId?: string;
  adsId?: string;
  /** Google Ads conversion labels, combined with adsId to form the send_to value (e.g., AW-123456789/AbCdEf) */
  conversionLabels?: {
    addToCart?: string;
    beginCheckout?: string;
  };
}

/**
 * Google Ads conversion labels for each school
 *
 * Labels aren't secret, so they live here rather than in the environment. Leave a label
 * undefined until the school has a conversion action for it; the event will be skipped.
 */
const designConversionLabels: GoogleIds['conversionLabels'] = { addToCart: 'seARCI-LjsMdEL_bi_8D', beginCheckout: 'Dl8ECJWfjcMdEL_bi_8D' };
const eventConversionLabels: GoogleIds['conversionLabels'] = { addToCart: 'OV_RCN7ZjMMdEL_bi_8D', beginCheckout: '-u_JCMbZi8MdEL_bi_8D' };
const makeupConversionLabels: GoogleIds['conversionLabels'] = { addToCart: 'sHhXCJjzjcMdEL_bi_8D', beginCheckout: 'Q2jsCJK0jMMdEL_bi_8D' };
const petConversionLabels: GoogleIds['conversionLabels'] = { addToCart: 'gnV_CPGojMMdEL_bi_8D', beginCheckout: 'e3HOCPrCjMMdEL_bi_8D' };
const wellnessConversionLabels: GoogleIds['conversionLabels'] = { addToCart: 'zN78CNyujMMdEL_bi_8D', beginCheckout: 'Hf3wCMj5i8MdEL_bi_8D' };
const writingConversionLabels: GoogleIds['conversionLabels'] = { addToCart: 'D6HdCPiFjcMdEL_bi_8D', beginCheckout: 'YAkFCKaEjsMdEL_bi_8D' };

/**
 * Returns the Google Analytics and Google Ads IDs for a school
 *
 * This is the only place the IDs should be read from the environment, so that the
 * gtag configuration in the layouts and the event send_to values can't drift apart.
 *
 * NEXT_PUBLIC_ variables are inlined at build time, so each one must be referenced statically
 */
export const getGoogleIds = (school: School): GoogleIds => {
  switch (school) {
    case 'QC Design School':
      return { analyticsId: process.env.NEXT_PUBLIC_DESIGN_GOOGLE_ANALYTICS_ID, adsId: process.env.NEXT_PUBLIC_DESIGN_GOOGLE_ADS_ID, conversionLabels: designConversionLabels };
    case 'QC Event School':
      return { analyticsId: process.env.NEXT_PUBLIC_EVENT_GOOGLE_ANALYTICS_ID, adsId: process.env.NEXT_PUBLIC_EVENT_GOOGLE_ADS_ID, conversionLabels: eventConversionLabels };
    case 'QC Makeup Academy':
      return { analyticsId: process.env.NEXT_PUBLIC_MAKEUP_GOOGLE_ANALYTICS_ID, adsId: process.env.NEXT_PUBLIC_MAKEUP_GOOGLE_ADS_ID, conversionLabels: makeupConversionLabels };
    case 'QC Pet Studies':
      return { analyticsId: process.env.NEXT_PUBLIC_PET_GOOGLE_ANALYTICS_ID, adsId: process.env.NEXT_PUBLIC_PET_GOOGLE_ADS_ID, conversionLabels: petConversionLabels };
    case 'QC Wellness Studies':
      return { analyticsId: process.env.NEXT_PUBLIC_WELLNESS_GOOGLE_ANALYTICS_ID, adsId: process.env.NEXT_PUBLIC_WELLNESS_GOOGLE_ADS_ID, conversionLabels: wellnessConversionLabels };
    case 'Winghill Writing School':
      return { analyticsId: process.env.NEXT_PUBLIC_WRITING_GOOGLE_ANALYTICS_ID, adsId: process.env.NEXT_PUBLIC_WRITING_GOOGLE_ADS_ID, conversionLabels: writingConversionLabels };
    default:
      return {};
  }
};
