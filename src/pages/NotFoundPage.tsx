import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.tsx';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <>
      <SeoHead
        title="Page Not Found (404) | MJ Travel & Tours"
        description="The requested page could not be found on MJ Travel & Tours."
        canonicalPath={pathname}
        robots="noindex, follow"
      />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-xs font-semibold text-[#B68A3E]">404 Error</p>
        <h1 className="font-display text-4xl font-semibold text-[#0B2545] mt-2">Page Not Found</h1>
        <p className="text-sm text-[#172033]/75 mt-3 max-w-lg mx-auto leading-relaxed">
          The page you are looking for may have moved or does not exist. Use the links below to explore our active
          tours, Umrah packages, and visa guides.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            to="/domestic-tours"
            className="px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-white border border-slate-300 rounded-lg"
          >
            Domestic Tours
          </Link>
          <Link
            to="/umrah-packages"
            className="px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-white border border-slate-300 rounded-lg"
          >
            Umrah Packages
          </Link>
          <Link
            to="/visa-information"
            className="px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-white border border-slate-300 rounded-lg"
          >
            Visa Information
          </Link>
        </div>
      </section>
    </>
  );
}
