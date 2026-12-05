import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnalyticsConsentBanner } from './components/AnalyticsConsentBanner.tsx';
import { Footer } from './components/Footer.tsx';
import { MobileConversionBar } from './components/MobileConversionBar.tsx';
import { Navbar } from './components/Navbar.tsx';
import { SiteContentProvider } from './context/SiteContentContext.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { bootstrapExternalAnalytics, trackEvent } from './utils/analytics.ts';

const DomesticToursPage = lazy(() =>
  import('./pages/DomesticToursPage.tsx').then((m) => ({ default: m.DomesticToursPage }))
);
const UmrahPackagesPage = lazy(() =>
  import('./pages/UmrahPackagesPage.tsx').then((m) => ({ default: m.UmrahPackagesPage }))
);
const UmrahTierPage = lazy(() =>
  import('./pages/UmrahTierPage.tsx').then((m) => ({ default: m.UmrahTierPage }))
);
const InternationalToursPage = lazy(() =>
  import('./pages/InternationalToursPage.tsx').then((m) => ({ default: m.InternationalToursPage }))
);
const DestinationDetailPage = lazy(() =>
  import('./pages/DestinationDetailPage.tsx').then((m) => ({ default: m.DestinationDetailPage }))
);
const VisaInformationPage = lazy(() =>
  import('./pages/VisaInformationPage.tsx').then((m) => ({ default: m.VisaInformationPage }))
);
const VisaCountryPage = lazy(() =>
  import('./pages/VisaCountryPage.tsx').then((m) => ({ default: m.VisaCountryPage }))
);
const BlogPage = lazy(() => import('./pages/BlogPage.tsx').then((m) => ({ default: m.BlogPage })));
const BlogArticlePage = lazy(() =>
  import('./pages/BlogArticlePage.tsx').then((m) => ({ default: m.BlogArticlePage }))
);
const TravelQuestionsPage = lazy(() =>
  import('./pages/TravelQuestionsPage.tsx').then((m) => ({ default: m.TravelQuestionsPage }))
);
const AboutUsPage = lazy(() => import('./pages/AboutUsPage.tsx').then((m) => ({ default: m.AboutUsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage.tsx').then((m) => ({ default: m.ContactPage })));
const BookingPolicyPage = lazy(() =>
  import('./pages/BookingPolicyPage.tsx').then((m) => ({ default: m.BookingPolicyPage }))
);
const LegalPage = lazy(() => import('./pages/LegalPage.tsx').then((m) => ({ default: m.LegalPage })));
const AdminPortalPage = lazy(() =>
  import('./pages/AdminPortalPage.tsx').then((m) => ({ default: m.AdminPortalPage }))
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.tsx').then((m) => ({ default: m.NotFoundPage })));

function RouteObserver() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    bootstrapExternalAnalytics();
    trackEvent('page_view', pathname);

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <SiteContentProvider>
      <BrowserRouter>
        <RouteObserver />
        <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#172033] pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0 overflow-x-clip">
          <Navbar />
          <main className="flex-1">
            <Suspense
              fallback={
                <div className="max-w-7xl mx-auto px-4 py-16 text-sm text-[#172033]/70">Loading page...</div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/domestic-tours" element={<DomesticToursPage />} />
                <Route path="/domestic-tours/hunza-gilgit" element={<Navigate to="/domestic-tours/hunza-tour-packages" replace />} />
                <Route path="/domestic-tours/skardu" element={<Navigate to="/domestic-tours/skardu-tour-packages" replace />} />
                <Route path="/domestic-tours/naran-kaghan" element={<Navigate to="/domestic-tours/naran-kaghan-tour-packages" replace />} />
                <Route path="/domestic-tours/swat-kalam" element={<Navigate to="/domestic-tours/swat-tour-packages" replace />} />
                <Route path="/domestic-tours/murree-galiyat" element={<Navigate to="/domestic-tours/murree-tour-packages" replace />} />
                <Route path="/domestic-tours/:slug" element={<DestinationDetailPage category="domestic" />} />

                <Route path="/umrah-packages" element={<UmrahPackagesPage />} />
                <Route path="/umrah-packages/:tierSlug" element={<UmrahTierPage />} />

                <Route path="/international-tours" element={<InternationalToursPage />} />
                <Route path="/international-tours/dubai-uae" element={<Navigate to="/international-tours/dubai-tour-packages" replace />} />
                <Route path="/international-tours/turkey" element={<Navigate to="/international-tours/turkey-tour-packages" replace />} />
                <Route path="/international-tours/malaysia" element={<Navigate to="/international-tours/malaysia-tour-packages" replace />} />
                <Route path="/international-tours/thailand" element={<Navigate to="/international-tours/thailand-tour-packages" replace />} />
                <Route path="/international-tours/azerbaijan" element={<Navigate to="/international-tours/azerbaijan-tour-packages" replace />} />
                <Route path="/international-tours/saudi-arabia" element={<Navigate to="/international-tours/saudi-arabia-tour-packages" replace />} />
                <Route path="/international-tours/maldives" element={<Navigate to="/international-tours/maldives-tour-packages" replace />} />
                <Route path="/international-tours/europe" element={<Navigate to="/international-tours/europe-tour-packages" replace />} />
                <Route path="/international-tours/:slug" element={<DestinationDetailPage category="international" />} />

                <Route path="/visa-information" element={<VisaInformationPage />} />
                <Route path="/visa-information/:urlSlug" element={<VisaCountryPage />} />

                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/travel-guides" element={<Navigate to="/blog" replace />} />
                <Route path="/blog/:slug" element={<BlogArticlePage />} />
                <Route path="/travel-questions" element={<TravelQuestionsPage />} />

                <Route path="/about-us" element={<AboutUsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/booking-and-cancellation-policy" element={<BookingPolicyPage />} />
                <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
                <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
                <Route path="/admin" element={<AdminPortalPage />} />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <MobileConversionBar />
          <AnalyticsConsentBanner />
        </div>
      </BrowserRouter>
    </SiteContentProvider>
  );
}
