import type { Metadata } from 'next';
import { cookies } from 'next/headers';

import { Footer } from './footer';
import { Header } from './header';
import './global.scss';
import { isUserValues } from '@/domain/userValues';
import { getGoogleIds } from '@/lib/googleIds';
import { decodeJwt } from '@/lib/jwt';
import { ActiveCampaign } from '@/scripts/activeCampaign';
import { Bing } from '@/scripts/bing';
import { Facebook } from '@/scripts/facebook';
import { GoogleAnalytics } from '@/scripts/googleAnalytics';
import { LiveChat } from '@/scripts/liveChat';
import { Tiktok } from '@/scripts/tiktok';
import type { LayoutComponent } from '@/serverComponent';

export const metadata: Metadata = {
  title: 'Enroll Online - QC Makeup Academy',
  icons: {
    icon: [
      { type: 'image/png', url: '/makeup/favicon-16x16.png', sizes: '16x16' },
      { type: 'image/png', url: '/makeup/favicon-32x32.png', sizes: '32x32' },
      { type: 'image/x-icon', url: '/makeup/favicon.ico', sizes: '48x48' },
      { rel: 'mask icon', type: 'image/png', url: '/makeup/safari-pinned-tab.svg', color: '#5bbad5' },
    ],
    shortcut: { type: 'image/x-icon', url: '/makeup/favicon.ico' },
    apple: { type: 'image/png', url: '/makeup/apple-touch-icon.png' },
  },
  manifest: '/makeup/manifest.json',
  other: { 'msapplication-config': '/makeup/browserconfig.xml' },
};

const MakeupLayout: LayoutComponent = async ({ children }) => {
  const googleIds = getGoogleIds('QC Makeup Academy');
  const jwt = (await cookies()).get('user')?.value;
  const result = jwt ? await decodeJwt(jwt, 'QC Makeup Academy') : undefined;
  if (result) {
    if (!result.success) {
      console.error(result.error);
    }
  }
  const raw = result?.success ? result.value : undefined;
  const userValues = raw && isUserValues(raw) ? raw : undefined;

  return (
    <div>
      {googleIds.analyticsId && <GoogleAnalytics id={googleIds.analyticsId} adsIds={googleIds.adsAccounts.map(a => a.id)} userValues={userValues} />}
      <Facebook id="1531219047676834" userValues={userValues} />
      <Tiktok id="CJ6H6NBC77UC1837TT70" />
      <Bing id="5105215" userValues={userValues} />
      {process.env.ACTIVE_CAMPAIGN_ID && <ActiveCampaign id={process.env.ACTIVE_CAMPAIGN_ID} userValues={userValues} />}
      <Header />
      {children}
      <Footer />
      {process.env.LIVECHAT_LICENSE && <LiveChat school="QC Makeup Academy" license={process.env.LIVECHAT_LICENSE} group="1" userValues={userValues} />}
    </div>
  );
};

export default MakeupLayout;
