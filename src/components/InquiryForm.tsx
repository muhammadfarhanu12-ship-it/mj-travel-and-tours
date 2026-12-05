import { AlertCircle, CheckCircle2, Loader2, MessageSquare, Send } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { InquiryCategory } from '../types/travel.ts';
import { trackEvent } from '../utils/analytics.ts';

interface InquiryFormProps {
  defaultDestination?: string;
  defaultCategory?: InquiryCategory;
  defaultTravelDate?: string;
  defaultTravelers?: number;
  defaultMessage?: string;
  sourcePage?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

const CATEGORIES: InquiryCategory[] = [
  'Domestic Tours',
  'Umrah Packages',
  'International Tours',
  'Visa Assistance',
  'General Inquiry'
];

export function InquiryForm({
  defaultDestination = '',
  defaultCategory = 'Domestic Tours',
  defaultTravelDate = '',
  defaultTravelers = 2,
  defaultMessage = '',
  sourcePage = '/',
  compact = false,
  heading = 'Request a Travel Quote',
  subheading = 'Share your travel preferences and our team will prepare an itinerary tailored to your dates.'
}: InquiryFormProps) {
  const { buildWhatsAppUrl } = useSiteContent();
  const renderedAtRef = useRef<number>(Date.now());

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [category, setCategory] = useState<InquiryCategory>(defaultCategory);
  const [travelDate, setTravelDate] = useState(defaultTravelDate);
  const [travelers, setTravelers] = useState(String(defaultTravelers));
  const [message, setMessage] = useState(defaultMessage);
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceId: string;
    message: string;
    emailSent: boolean;
    emailConfigured: boolean;
  } | null>(null);

  useEffect(() => {
    if (defaultDestination) setDestination(defaultDestination);
  }, [defaultDestination]);

  useEffect(() => {
    if (defaultCategory) setCategory(defaultCategory);
  }, [defaultCategory]);

  useEffect(() => {
    if (defaultMessage) setMessage(defaultMessage);
  }, [defaultMessage]);

  const validateClient = (): string | null => {
    if (name.trim().length < 2) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return 'Please enter a valid email address.';
    if (phone.replace(/[^0-9]/g, '').length < 7) return 'Please enter a valid phone or WhatsApp number.';
    const count = Number(travelers);
    if (!Number.isInteger(count) || count < 1 || count > 100) {
      return 'Number of travelers must be between 1 and 100.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationError = validateClient();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setWhatsappNotice(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          destination: destination.trim(),
          category,
          travelDate,
          travelers: Number(travelers),
          message: message.trim(),
          sourcePage,
          website,
          formRenderedAt: renderedAtRef.current
        })
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        message?: string;
        emailSent?: boolean;
        emailConfigured?: boolean;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit your inquiry. Please verify your details and try again.');
        return;
      }

      trackEvent('inquiry_submit', sourcePage, category);
      setResult({
        referenceId: data.referenceId || 'Recorded',
        message: data.message || 'Your inquiry has been saved.',
        emailSent: Boolean(data.emailSent),
        emailConfigured: Boolean(data.emailConfigured)
      });
    } catch {
      setErrorMsg('Network error while submitting your inquiry. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Hello MJ Travel & Tours, I would like to inquire about ${category}${
    destination ? ` (${destination})` : ''
  }${travelDate ? ` around ${travelDate}` : ''} for ${travelers || 1} traveler(s).${
    name ? ` Name: ${name}.` : ''
  }`;
  const whatsappUrl = buildWhatsAppUrl(whatsappSummary);

  const todayIso = new Date().toISOString().split('T')[0];

  if (result) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-emerald-700">Inquiry Saved · Reference {result.referenceId}</p>
              <h3 className="font-display text-2xl font-semibold text-[#0B2545] mt-1">Thank You for Your Inquiry</h3>
            </div>
            <p className="text-sm text-[#172033]/80 leading-relaxed">{result.message}</p>
            {!result.emailSent && (
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                <strong>Delivery Note:</strong>{' '}
                {result.emailConfigured
                  ? 'Your inquiry is safely stored in our agency portal, though automated email delivery encountered an error.'
                  : 'Your inquiry is stored in our agency portal. Automated email forwarding requires SMTP credentials in server environment variables (.env).'}
              </div>
            )}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setMessage('');
                  renderedAtRef.current = Date.now();
                }}
                className="px-4 py-2 text-sm font-semibold text-[#0B2545] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Submit Another Inquiry
              </button>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Continue on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id="inquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-sm"
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl font-semibold text-[#0B2545]">{heading}</h3>
        <p className="text-sm text-[#172033]/75 mt-1.5">{subheading}</p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {whatsappNotice && (
        <div className="mb-5 p-3.5 rounded-lg bg-[#F5F7FA] border border-slate-200 text-[#172033] text-xs leading-relaxed">
          {whatsappNotice}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="inq-name" className="block text-xs font-semibold text-[#172033] mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="inq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="inq-email" className="block text-xs font-semibold text-[#172033] mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="inq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#172033] mb-1.5">
            Phone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="inq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 300 0000000"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="inq-category" className="block text-xs font-semibold text-[#172033] mb-1.5">
            Travel Category
          </label>
          <select
            id="inq-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as InquiryCategory)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inq-destination" className="block text-xs font-semibold text-[#172033] mb-1.5">
            Destination / Package
          </label>
          <input
            id="inq-destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Hunza, Umrah, Dubai, Turkey"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="inq-date" className="block text-xs font-semibold text-[#172033] mb-1.5">
              Travel Date
            </label>
            <input
              id="inq-date"
              type="date"
              min={todayIso}
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
            />
          </div>
          <div>
            <label htmlFor="inq-travelers" className="block text-xs font-semibold text-[#172033] mb-1.5">
              Travelers
            </label>
            <input
              id="inq-travelers"
              type="number"
              min={1}
              max={100}
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="inq-message" className="block text-xs font-semibold text-[#172033] mb-1.5">
          Trip Preferences &amp; Questions
        </label>
        <textarea
          id="inq-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your departure city, preferred hotel category, duration, or visa questions..."
          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#0B2545]/20 focus:border-[#0B2545]"
        />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
        </button>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', sourcePage, destination || category)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#B68A3E]" />
            WhatsApp Inquiry
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              setWhatsappNotice(
                'Direct WhatsApp messaging activates once an agency WhatsApp number is configured in Site Settings or environment variables. Please submit this form and our team will reach you on your WhatsApp number above.'
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#B68A3E]" />
            WhatsApp Inquiry
          </button>
        )}
      </div>

      <p className="mt-4 text-[11px] text-[#172033]/65 leading-relaxed">
        No payment is charged on inquiry. Quotes are verified against live availability per our{' '}
        <Link to="/booking-and-cancellation-policy" className="underline text-[#0B2545]">
          Booking &amp; Cancellation Policy
        </Link>
        .
      </p>
    </form>
  );
}
