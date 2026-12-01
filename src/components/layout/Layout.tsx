import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import React, { useEffect, useState } from 'react';

import { hasAnalyticsConsent } from '@/components/CookieConsent';

// Unmounting leaves the injected scripts running, so withdrawn consent has to
// stop each event on its way out.
const dropWithoutConsent = <T,>(event: T): T | null =>
  hasAnalyticsConsent() ? event : null;

export default function Layout({ children }: { children: React.ReactNode }) {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    setAnalyticsAllowed(hasAnalyticsConsent());

    const onChange = () => setAnalyticsAllowed(hasAnalyticsConsent());
    window.addEventListener('cc:onChange', onChange);
    return () => window.removeEventListener('cc:onChange', onChange);
  }, []);

  return (
    <>
      {children}
      {analyticsAllowed && (
        <>
          <Analytics beforeSend={dropWithoutConsent} />
          <SpeedInsights beforeSend={dropWithoutConsent} />
        </>
      )}
    </>
  );
}
