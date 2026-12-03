import type { Metadata } from 'next';
import { cookies } from 'next/headers';

import { Footer } from './footer';
import { Header } from './header';
import { isUserValues } from '@/domain/userValues';
import { getGoogleIds } from '@/lib/googleIds';
import { decodeJwt } from '@/lib/jwt';
import { UserValuesProvider } from '@/providers/userValuesProvider';
import { ActiveCampaign } from '@/scripts/activeCampaign';
import { Bing } from '@/scripts/bing';
import { Facebook } from '@/scripts/facebook';
import { GoogleAnalytics } from '@/scripts/googleAnalytics';
import { LiveChat } from '@/scripts/liveChat';
import type { LayoutComponent } from '@/serverComponent';

import './global.scss';

export const metadata: Metadata = {
  title: 'Enroll Online - QC Event School',
  icons: {
    icon: [
      { type: 'image/png', url: '/event/favicon-16x16.png', sizes: '16x16' },
      { type: 'image/png', url: '/event/favicon-32x32.png', sizes: '32x32' },
      { type: 'image/x-icon', url: '/event/favicon.ico', sizes: '48x48' },
      { rel: 'mask icon', type: 'image/png', url: '/event/safari-pinned-tab.svg', color: '#5bbad5' },
    ],
    shortcut: { type: 'image/x-icon', url: '/event/favicon.ico' },
    apple: { type: 'image/png', url: '/event/apple-touch-icon.png' },
  },
  manifest: '/event/manifest.json',
  other: { 'msapplication-config': '/event/browserconfig.xml' },
};

const EventLayout: LayoutComponent = async ({ children }) => {
  const googleIds = getGoogleIds('QC Event School');
  const jwt = (await cookies()).get('user')?.value;
  const result = jwt ? await decodeJwt(jwt, 'QC Event School') : undefined;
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
      <Facebook id="520626392908502" userValues={userValues} />
      <Bing id="5105216" userValues={userValues} />
      {process.env.ACTIVE_CAMPAIGN_ID && <ActiveCampaign id={process.env.ACTIVE_CAMPAIGN_ID} userValues={userValues} />}
      <UserValuesProvider {...userValues}>
        <Header />
        {children}
        <Footer />
      </UserValuesProvider>
      {/* <Tiktok id="" /> */}
      {process.env.LIVECHAT_LICENSE && <LiveChat school="QC Event School" license={process.env.LIVECHAT_LICENSE} group="3" userValues={userValues} />}
    </div>
  );
};

export default EventLayout;
