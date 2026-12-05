import { ArrowRight, BookOpen, CheckCircle2, Compass, HelpCircle, Loader2, MessageSquare, Send } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { PackageCard } from '../components/PackageCard.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { HERO_IMAGE_PATH } from '../data/defaultContent.ts';
import type { InquiryCategory } from '../types/travel.ts';
import { trackEvent } from '../utils/analytics.ts';
import { getArticleMedia } from '../utils/mediaLibrary.ts';

export function HomePage() {
  const { content, reviews, buildWhatsAppUrl } = useSiteContent();
  const { destinations, packages, companyInfo, articles, aeoQuestions } = content;

  // Hero inquiry bar state
  const heroRenderedAt = useRef<number>(Date.now());
  const [heroDest, setHeroDest] = useState('');
  const [heroCategory, setHeroCategory] = useState<InquiryCategory>('Domestic Tours');
  const [heroDate, setHeroDate] = useState('');
  const [heroTravelers, setHeroTravelers] = useState('2');
  const [heroStepTwo, setHeroStepTwo] = useState(false);
  const [heroName, setHeroName] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroWebsite, setHeroWebsite] = useState('');
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroError, setHeroError] = useState<string | null>(null);
  const [heroResult, setHeroResult] = useState<{ referenceId: string; message: string } | null>(null);

  // Review submission state
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [revName, setRevName] = useState('');
  const [revDest, setRevDest] = useState('');
  const [revMonth, setRevMonth] = useState('');
  const [revType, setRevType] = useState('Family Tour');
  const [revComment, setRevComment] = useState('');
  const [revWebsite, setRevWebsite] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revError, setRevError] = useState<string | null>(null);
  const [revSuccess, setRevSuccess] = useState<string | null>(null);

  const popularDestinations = destinations.filter((d) => d.popular);
  const featuredPackages = packages.filter((p) => p.featured).slice(0, 6);
  const whatsappUrl = buildWhatsAppUrl('Hello MJ Travel & Tours, I would like help planning a trip.');

  const todayIso = new Date().toISOString().split('T')[0];

  const handleHeroSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroStepTwo) {
      setHeroStepTwo(true);
      setHeroError(null);
      return;
    }
    if (heroSubmitting) return;

    if (heroName.trim().length < 2) {
      setHeroError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(heroEmail.trim())) {
      setHeroError('Please enter a valid email address.');
      return;
    }
    if (heroPhone.replace(/[^0-9]/g, '').length < 7) {
      setHeroError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setHeroSubmitting(true);
    setHeroError(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: heroName.trim(),
          email: heroEmail.trim(),
          phone: heroPhone.trim(),
          destination: heroDest.trim() || 'Flexible Destination',
          category: heroCategory,
          travelDate: heroDate,
          travelers: Number(heroTravelers) || 2,
          message: 'Submitted via homepage quick trip planner.',
          sourcePage: '/',
          website: heroWebsite,
          formRenderedAt: heroRenderedAt.current
        })
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setHeroError(data.error || 'Could not submit inquiry. Please verify your details.');
        return;
      }

      setHeroResult({
        referenceId: data.referenceId || 'Recorded',
        message: data.message || 'Your travel inquiry has been recorded.'
      });
      trackEvent('inquiry_submit', '/', 'hero_quick_planner');
    } catch {
      setHeroError('Network error while submitting your inquiry. Please try again.');
    } finally {
      setHeroSubmitting(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (revSubmitting) return;
    setRevError(null);

    if (revName.trim().length < 2 || revDest.trim().length < 2 || revComment.trim().length < 15) {
      setRevError('Please enter your name, destination visited, and at least 15 characters about your experience.');
      return;
    }

    setRevSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: revName.trim(),
          destination: revDest.trim(),
          travelMonth: revMonth.trim(),
          tripType: revType,
          comment: revComment.trim(),
          website: revWebsite
        })
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setRevError(data.error || 'Unable to submit review right now.');
        return;
      }
      setRevSuccess(data.message || 'Thank you for sharing your feedback.');
      setRevName('');
      setRevDest('');
      setRevMonth('');
      setRevComment('');
    } catch {
      setRevError('Network error while submitting feedback.');
    } finally {
      setRevSubmitting(false);
    }
  };

  const categoryCards = [
    {
      title: 'Domestic Tours',
      description: 'Hunza, Skardu, Swat, Naran Kaghan, and Murree itineraries designed for families, couples, and explorers.',
      to: '/domestic-tours',
      cta: 'Explore Pakistan',
      imageUrl: '/src/assets/images/dest_skardu_lake_1796317770848.jpg',
      imageAlt: 'Skardu emerald alpine lake in Northern Pakistan',
      variant: 'photo' as const
    },
    {
      title: 'Umrah Packages',
      description: 'Economy, Standard, Premium, and Family Umrah coordination for Makkah and Madinah with visa guidance.',
      to: '/umrah-packages',
      cta: 'View Umrah Options',
      imageUrl: '/src/assets/images/dest_makkah_haram_1796317771593.jpg',
      imageAlt: 'Masjid al-Haram courtyard in Makkah at dusk',
      variant: 'photo' as const
    },
    {
      title: 'International Tours',
      description: 'Curated holidays across Dubai, Turkey, Malaysia, Thailand, Azerbaijan, Maldives, and Europe.',
      to: '/international-tours',
      cta: 'Explore Global Tours',
      imageUrl: '/src/assets/images/dest_dubai_skyline_1796317773270.jpg',
      imageAlt: 'Dubai Marina illuminated waterfront skyline at dusk',
      variant: 'photo' as const
    },
    {
      title: 'Visa Assistance',
      description: 'Country-wise visa checklists, official embassy links, and structured application guidance without guesswork.',
      to: '/visa-information',
      cta: 'Check Visa Guides',
      imageUrl: '/src/assets/images/dest_istanbul_bosphorus_1796317773354.jpg',
      imageAlt: 'Istanbul Bosphorus horizon at sunset',
      variant: 'photo' as const
    }
  ];

  const featuredArticles = articles.slice(0, 3);
  const previewQuestions = aeoQuestions.slice(0, 4);

  const homeFaqSchema =
    previewQuestions.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: previewQuestions.map((q) => ({
            '@type': 'Question',
            name: q.question,
            acceptedAnswer: { '@type': 'Answer', text: q.directAnswer }
          }))
        }
      : undefined;

  return (
    <>
      <SeoHead
        title="MJ Travel & Tours – Travel Agency in Pakistan | Tours, Umrah & Visa Guidance"
        description="Discover Northern Pakistan tours, Umrah packages from Pakistan, international holidays, and country-wise visa guidance with MJ Travel & Tours."
        canonicalPath="/"
        structuredData={homeFaqSchema}
      />

      {/* Hero Section & Travel Booking Bar */}
      <section className="relative bg-[#F5F7FA] md:bg-[#0B2545] overflow-hidden">
        <div className="relative md:static bg-[#0B2545] text-white overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={HERO_IMAGE_PATH}
              alt="Hunza Valley snow-capped Karakoram mountains at golden hour in Northern Pakistan"
              width={1600}
              height={900}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B2545]/75 via-[#0B2545]/55 to-[#0B2545]/90" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 py-8 sm:px-6 sm:py-12 md:pt-20 md:pb-0 lg:pt-28 lg:pb-0">
            <div className="max-w-3xl">
              <p className="text-[14px] sm:text-sm font-semibold tracking-wide text-[#D4A85A] mb-2.5 sm:mb-4">
                MJ Travel &amp; Tours · Pakistan, Umrah &amp; International Travel
              </p>
              <h1 className="font-display text-[32px] leading-[1.15] sm:text-5xl lg:text-6xl font-semibold tracking-tight sm:leading-[1.1] text-balance text-white">
                Your Journey. Our Passion.
              </h1>
              <p className="mt-3.5 sm:mt-5 text-[16px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Discover Pakistan, experience the spiritual journey of Umrah, and explore the world with MJ Travel &amp;
                Tours.
              </p>
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href="#featured-packages"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B2545] bg-[#D4A85A] hover:bg-[#e0b972] rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Tour Packages
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact#inquiry-form"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap backdrop-blur-xs"
                >
                  Plan Your Journey
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Prominent Travel Inquiry Bar (Separate section on mobile, integrated hero bar on md+) */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 py-6 sm:px-6 sm:py-8 md:pt-12 md:pb-18 lg:pt-14 lg:pb-24">
          <div className="bg-white text-[#172033] rounded-2xl shadow-lg md:shadow-xl border border-slate-200/80 p-4 sm:p-6">
            {heroResult ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-1">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B2545]">
                      Inquiry Received · Reference {heroResult.referenceId}
                    </p>
                    <p className="text-xs text-[#172033]/80 mt-0.5">{heroResult.message}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setHeroResult(null);
                    setHeroStepTwo(false);
                    heroRenderedAt.current = Date.now();
                  }}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold text-[#0B2545] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleHeroSearchSubmit} noValidate>
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={heroWebsite}
                    onChange={(e) => setHeroWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 items-end">
                  <div className="min-w-0">
                    <label htmlFor="hero-dest" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                      Destination
                    </label>
                    <input
                      id="hero-dest"
                      type="text"
                      value={heroDest}
                      onChange={(e) => setHeroDest(e.target.value)}
                      placeholder="Hunza, Makkah, Dubai..."
                      className="w-full min-w-0 h-12 md:h-[42px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="hero-cat" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                      Tour Category
                    </label>
                    <select
                      id="hero-cat"
                      value={heroCategory}
                      onChange={(e) => setHeroCategory(e.target.value as InquiryCategory)}
                      className="w-full min-w-0 h-12 md:h-[42px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
                    >
                      <option value="Domestic Tours">Domestic Tours</option>
                      <option value="Umrah Packages">Umrah Packages</option>
                      <option value="International Tours">International Tours</option>
                      <option value="Visa Assistance">Visa Assistance</option>
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="hero-date" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                      Travel Date
                    </label>
                    <input
                      id="hero-date"
                      type="date"
                      min={todayIso}
                      value={heroDate}
                      onChange={(e) => setHeroDate(e.target.value)}
                      className="block w-full min-w-0 max-w-full h-12 md:h-[42px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="hero-travelers" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                      Travelers
                    </label>
                    <input
                      id="hero-travelers"
                      type="number"
                      min={1}
                      max={100}
                      value={heroTravelers}
                      onChange={(e) => setHeroTravelers(e.target.value)}
                      className="w-full min-w-0 h-12 md:h-[42px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-1 min-w-0">
                    <button
                      type="submit"
                      disabled={heroSubmitting}
                      className="w-full h-12 md:h-[42px] inline-flex items-center justify-center gap-2 px-5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {heroSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4 text-[#D4A85A]" />
                      )}
                      {heroStepTwo ? (heroSubmitting ? 'Sending...' : 'Send Inquiry') : 'Request Quote'}
                    </button>
                  </div>
                </div>

                {heroStepTwo && (
                  <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                    <div className="min-w-0">
                      <label htmlFor="hero-name" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        value={heroName}
                        onChange={(e) => setHeroName(e.target.value)}
                        placeholder="Full name"
                        className="w-full min-w-0 h-12 md:h-[40px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="hero-email" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                        Email *
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        required
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-w-0 h-12 md:h-[40px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="hero-phone" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        value={heroPhone}
                        onChange={(e) => setHeroPhone(e.target.value)}
                        placeholder="+92 300 0000000"
                        className="w-full min-w-0 h-12 md:h-[40px] px-3.5 text-base md:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                  </div>
                )}

                {heroError && <p className="mt-3 text-xs font-medium text-red-700">{heroError}</p>}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Four Travel Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#B68A3E]">Core Travel Services</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
            Four Dedicated Journeys, Planned with Care
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryCards.map((cat) => (
            <Link
              key={cat.title}
              to={cat.to}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
            >
              <DestinationVisual
                imageUrl={cat.imageUrl}
                imageAlt={cat.imageAlt}
                title={cat.title}
                visualVariant={cat.variant}
                className="aspect-[4/3] w-full"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">{cat.title}</h3>
                  <p className="text-sm text-[#172033]/75 mt-2 leading-relaxed">{cat.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] group-hover:text-[#B68A3E] transition-colors">
                  {cat.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="bg-white border-y border-slate-200/80 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#B68A3E]">Curated Regions</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
                Popular Destinations
              </h2>
              <p className="text-sm text-[#172033]/75 mt-2">
                Explore northern valleys across Pakistan, spiritual retreats in Makkah and Madinah, and global city and
                island escapes.
              </p>
            </div>
            <Link
              to="/international-tours"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#B68A3E] whitespace-nowrap"
            >
              View All Destinations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularDestinations.map((dest) => {
              const targetRoute =
                dest.category === 'domestic'
                  ? `/domestic-tours/${dest.slug}`
                  : dest.category === 'international'
                    ? `/international-tours/${dest.slug}`
                    : '/umrah-packages';

              const catText =
                dest.category === 'domestic'
                  ? 'Pakistan Domestic'
                  : dest.category === 'umrah'
                    ? 'Umrah Sacred City'
                    : 'International';

              return (
                <Link
                  key={dest.id}
                  to={targetRoute}
                  className="group bg-[#F5F7FA] rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
                >
                  <DestinationVisual
                    imageUrl={dest.imageUrl}
                    imageAlt={dest.imageAlt}
                    title={dest.name}
                    subtitle={dest.country}
                    visualVariant={dest.visualVariant}
                    className="aspect-[4/3] w-full"
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-xs text-[#172033]/60">
                        {catText} · {dest.country}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#0B2545] mt-1">{dest.name}</h3>
                      <p className="text-xs text-[#172033]/75 mt-1.5 line-clamp-2 leading-relaxed">{dest.tagline}</p>
                    </div>
                    <span className="mt-3 text-xs font-semibold text-[#0B2545] group-hover:text-[#B68A3E] inline-flex items-center gap-1">
                      Explore Guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Tour Packages */}
      <section id="featured-packages" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B68A3E]">Tailored Itineraries</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
              Featured Tour Packages
            </h2>
            <p className="text-sm text-[#172033]/75 mt-2">
              Every package is quoted individually based on your travel dates, departure city, and preferred
              accommodation standard.
            </p>
          </div>
          <Link
            to="/contact#inquiry-form"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#B68A3E] whitespace-nowrap"
          >
            Request Custom Itinerary
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white border-y border-slate-200/80 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#B68A3E]">Our Standard</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
              Why Travelers Plan with MJ Travel &amp; Tours
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyInfo.whyChooseUs.map((item, idx) => (
              <div key={item.title} className="pt-5 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#B68A3E] tabular-nums">0{idx + 1}</p>
                <h3 className="font-display text-xl font-semibold text-[#0B2545] mt-2">{item.title}</h3>
                <p className="text-sm text-[#172033]/75 mt-2 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Testimonials / Share Travel Experience */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B68A3E]">Traveler Feedback</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
              Guest Experiences
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setReviewFormOpen((prev) => !prev);
              setRevSuccess(null);
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {reviewFormOpen ? 'Close Review Form' : 'Share Your Travel Experience'}
          </button>
        </div>

        {reviewFormOpen && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-10 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl"
          >
            <h3 className="font-display text-xl font-semibold text-[#0B2545]">Submit Your Travel Feedback</h3>
            <p className="text-xs text-[#172033]/70 mt-1">
              Only verified, genuine traveler reviews are published after review by our team.
            </p>
            <div className="hidden" aria-hidden="true">
              <input type="text" tabIndex={-1} value={revWebsite} onChange={(e) => setRevWebsite(e.target.value)} />
            </div>

            {revError && <p className="mt-4 text-sm text-red-700">{revError}</p>}
            {revSuccess && <p className="mt-4 text-sm text-emerald-700 font-medium">{revSuccess}</p>}

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rev-name" className="block text-xs font-semibold text-[#172033] mb-1">
                  Your Name *
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label htmlFor="rev-dest" className="block text-xs font-semibold text-[#172033] mb-1">
                  Destination Visited *
                </label>
                <input
                  id="rev-dest"
                  type="text"
                  required
                  value={revDest}
                  onChange={(e) => setRevDest(e.target.value)}
                  placeholder="e.g., Hunza, Umrah, Dubai"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label htmlFor="rev-month" className="block text-xs font-semibold text-[#172033] mb-1">
                  Month &amp; Year of Travel
                </label>
                <input
                  id="rev-month"
                  type="text"
                  value={revMonth}
                  onChange={(e) => setRevMonth(e.target.value)}
                  placeholder="e.g., October 2026"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label htmlFor="rev-type" className="block text-xs font-semibold text-[#172033] mb-1">
                  Trip Type
                </label>
                <select
                  id="rev-type"
                  value={revType}
                  onChange={(e) => setRevType(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Family Tour">Family Tour</option>
                  <option value="Umrah Journey">Umrah Journey</option>
                  <option value="Honeymoon Tour">Honeymoon Tour</option>
                  <option value="Group / Corporate">Group / Corporate</option>
                  <option value="Visa Assistance">Visa Assistance</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="rev-comment" className="block text-xs font-semibold text-[#172033] mb-1">
                Your Experience *
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                required
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Tell future travelers about your planning experience and trip..."
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
              />
            </div>

            <div className="mt-4">
              <button
                type="submit"
                disabled={revSubmitting}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors cursor-pointer"
              >
                {revSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        )}

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <blockquote key={rev.id} className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
                <p className="text-sm text-[#172033]/85 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                <footer className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-sm font-semibold text-[#0B2545]">{rev.customerName}</p>
                  <p className="text-xs text-[#172033]/65 mt-0.5">
                    {rev.destination} · {rev.tripType} · {rev.travelMonth}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center max-w-3xl mx-auto">
            <Compass className="w-8 h-8 text-[#D4A85A] mx-auto mb-3" />
            <h3 className="font-display text-2xl font-semibold text-[#0B2545]">Traveled With Us Recently?</h3>
            <p className="text-sm text-[#172033]/75 mt-2 max-w-xl mx-auto leading-relaxed">
              We publish only genuine feedback from travelers who have planned their domestic tours, Umrah trips, or
              international holidays with MJ Travel &amp; Tours. If you have completed a journey with us, we welcome your
              honest review.
            </p>
            <button
              type="button"
              onClick={() => setReviewFormOpen(true)}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors cursor-pointer"
            >
              Share Your Travel Experience
            </button>
          </div>
        )}
      </section>

      {/* AEO Frequently Asked Travel Questions Preview */}
      {previewQuestions.length > 0 && (
        <section className="bg-white border-t border-slate-200/80 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#B68A3E]">Clear Travel Answers</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
                  Frequently Asked Travel Questions
                </h2>
                <p className="text-sm text-[#172033]/75 mt-2">
                  Straightforward guidance for Pakistan domestic tours, Umrah planning, and visa applications.
                </p>
              </div>
              <Link
                to="/travel-questions"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#B68A3E] whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4 text-[#B68A3E]" />
                All Travel Q&amp;A
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {previewQuestions.map((item) => (
                <article key={item.id} className="bg-[#F5F7FA] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#B68A3E]">{item.category}</p>
                    <h3 className="font-display text-xl font-semibold text-[#0B2545] mt-1">{item.question}</h3>
                    <p className="text-sm text-[#172033]/85 mt-2.5 leading-relaxed">{item.directAnswer}</p>
                  </div>
                  <Link
                    to={item.relatedLinkPath}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E]"
                  >
                    {item.relatedLinkLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Travel Guides Blog Preview */}
      {featuredArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#B68A3E]">Travel Guides &amp; Planning Notes</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2 text-balance">
                Pakistan, Umrah &amp; International Guides
              </h2>
              <p className="text-sm text-[#172033]/75 mt-2">
                Practical preparation articles authored and reviewed by the MJ Travel &amp; Tours planning team.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#B68A3E] whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#B68A3E]" />
              Browse All Guides
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => {
              const articleMedia = getArticleMedia(article.slug, article.category, article.title);
              return (
                <article
                  key={article.id}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <DestinationVisual
                      imageUrl={articleMedia.imageUrl}
                      imageAlt={articleMedia.imageAlt}
                      title={article.category}
                      visualVariant={articleMedia.visualVariant}
                      className="aspect-[16/9] w-full"
                    />
                    <div className="p-6">
                      <p className="text-xs font-semibold text-[#B68A3E]">
                        {article.category} · {article.readingTime}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#0B2545] mt-2 leading-snug">
                        <Link to={`/blog/${article.slug}`} className="hover:text-[#B68A3E] transition-colors">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-[#172033]/75 mt-2.5 leading-relaxed line-clamp-3">
                        {article.directAnswer}
                      </p>
                    </div>
                  </div>
                  <div className="mx-6 mb-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[#172033]/65">Updated {article.updatedAt}</span>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#0B2545] hover:text-[#B68A3E]"
                    >
                      Read Guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="w-full bg-[#0B2545] text-white py-10 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-[28px] leading-[1.2] sm:text-4xl lg:text-5xl font-semibold text-balance text-white">
            Ready to Explore the World?
          </h2>
          <p className="mt-3 sm:mt-4 text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
            Let us help you plan your next unforgettable journey—supported from Islamabad, Lahore, Karachi, and beyond.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/contact#inquiry-form"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B2545] bg-[#D4A85A] hover:bg-[#e0b972] rounded-lg transition-colors whitespace-nowrap"
            >
              Contact Our Travel Team
              <ArrowRight className="w-4 h-4" />
            </Link>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', '/', 'home_final_cta')}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-[#D4A85A]" />
                WhatsApp Us
              </a>
            ) : (
              <Link
                to="/contact?channel=whatsapp#inquiry-form"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-[#D4A85A]" />
                WhatsApp Us
              </Link>
            )}
          </div>
          <p className="mt-5 sm:mt-6 text-xs text-slate-400 leading-relaxed">
            Review our transparent{' '}
            <Link to="/booking-and-cancellation-policy" className="underline text-slate-200 hover:text-[#D4A85A]">
              Booking &amp; Cancellation Policy
            </Link>{' '}
            before confirming any itinerary.
          </p>
        </div>
      </section>
    </>
  );
}
