declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventType = 'page_view' | 'whatsapp_click' | 'phone_click' | 'package_view' | 'inquiry_submit';

const CONSENT_KEY = 'mj_analytics_consent';
let analyticsBootstrapped = false;

export function getAnalyticsEnvConfig() {
  const gaId = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '';
  const clarityId = (import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined)?.trim() || '';
  return {
    gaId,
    clarityId,
    hasExternalTracking: Boolean(gaId || clarityId)
  };
}

export function getAnalyticsConsent(): 'accepted' | 'declined' | null {
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(choice: 'accepted' | 'declined'): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Ignore storage restriction
  }
  if (choice === 'accepted') {
    bootstrapExternalAnalytics();
  }
}

export function bootstrapExternalAnalytics(): void {
  if (analyticsBootstrapped || typeof document === 'undefined') return;
  const { gaId, clarityId } = getAnalyticsEnvConfig();
  if (!gaId && !clarityId) return;
  if (getAnalyticsConsent() !== 'accepted') return;

  analyticsBootstrapped = true;

  if (gaId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
  }

  if (clarityId) {
    const clarityScript = document.createElement('script');
    clarityScript.async = true;
    clarityScript.textContent = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId.replace(/[^a-zA-Z0-9_-]/g, '')}");`;
    document.head.appendChild(clarityScript);
  }
}

export function trackEvent(eventType: AnalyticsEventType, path: string, label?: string): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventType, {
      page_path: path,
      event_label: label || path
    });
  }

  if (eventType !== 'inquiry_submit' && typeof fetch === 'function') {
    void fetch('/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: eventType, path }),
      keepalive: true
    }).catch(() => {});
  }
}
