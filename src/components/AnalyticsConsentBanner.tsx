import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAnalyticsConsent, getAnalyticsEnvConfig, setAnalyticsConsent } from '../utils/analytics.ts';

export function AnalyticsConsentBanner() {
  const { hasExternalTracking } = getAnalyticsEnvConfig();
  const [consent, setConsent] = useState<'accepted' | 'declined' | null>(() => getAnalyticsConsent());

  if (!hasExternalTracking || consent !== null) {
    return null;
  }

  return (
    <aside
      aria-label="Analytics consent"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-4 right-4 left-4 md:left-auto md:max-w-md z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-4 text-xs text-[#172033]"
    >
      <p className="font-semibold text-[#0B2545]">Analytics Preferences</p>
      <p className="mt-1 text-[#172033]/75 leading-relaxed">
        We use optional analytics to understand which travel guides and tour packages are most helpful. See our{' '}
        <Link to="/privacy-policy" className="underline text-[#0B2545]">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setAnalyticsConsent('accepted');
            setConsent('accepted');
          }}
          className="px-3.5 py-1.5 font-semibold text-white bg-[#0B2545] rounded-lg cursor-pointer"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => {
            setAnalyticsConsent('declined');
            setConsent('declined');
          }}
          className="px-3.5 py-1.5 font-semibold text-[#172033] border border-slate-300 rounded-lg cursor-pointer"
        >
          Decline
        </button>
      </div>
    </aside>
  );
}
