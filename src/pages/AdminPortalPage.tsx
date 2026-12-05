import { BarChart3, Check, CheckCircle2, KeyRound, Loader2, LogOut, Plus, Save, ShieldCheck, Trash2 } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { PAKISTAN_KEYWORD_MAP } from '../data/seoArchitecture.ts';
import type { ConversionAnalyticsSummary, CustomerReview, InquiryRecord, SiteContent, TourPackage } from '../types/travel.ts';

type AdminTab = 'inquiries' | 'packages' | 'destinations' | 'visas' | 'seo' | 'settings';

export function AdminPortalPage() {
  const { refreshContent } = useSiteContent();

  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    requiresSetup: boolean;
  }>({ loading: true, requiresSetup: false });

  // Hold Bearer token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [draftContent, setDraftContent] = useState<SiteContent | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [analytics, setAnalytics] = useState<ConversionAnalyticsSummary | null>(null);
  const [emailConfigured, setEmailConfigured] = useState(false);
  const [loadingDash, setLoadingDash] = useState(false);
  const [savingContent, setSavingContent] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const fetchAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth-status');
      const data = (await res.json()) as { requiresSetup?: boolean };
      setAuthStatus({ loading: false, requiresSetup: Boolean(data.requiresSetup) });
    } catch {
      setAuthStatus({ loading: false, requiresSetup: false });
    }
  }, []);

  useEffect(() => {
    void fetchAuthStatus();
  }, [fetchAuthStatus]);

  const loadDashboard = useCallback(async (bearer: string) => {
    setLoadingDash(true);
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${bearer}` }
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = (await res.json()) as {
        content: SiteContent;
        inquiries: InquiryRecord[];
        reviews: CustomerReview[];
        analytics?: ConversionAnalyticsSummary;
        emailIntegrationConfigured: boolean;
      };
      setDraftContent(data.content);
      setInquiries(data.inquiries || []);
      setReviews(data.reviews || []);
      setAnalytics(data.analytics || null);
      setEmailConfigured(Boolean(data.emailIntegrationConfigured));
    } finally {
      setLoadingDash(false);
    }
  }, []);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthError(null);
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Setup failed.');
        return;
      }
      setToken(data.token);
      setPassword('');
      setConfirmPassword('');
      setAuthStatus({ loading: false, requiresSetup: false });
      await loadDashboard(data.token);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      setToken(data.token);
      setPassword('');
      await loadDashboard(data.token);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveContent = async () => {
    if (!token || !draftContent || savingContent) return;
    setSavingContent(true);
    setSaveNotice(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(draftContent)
      });
      if (!res.ok) {
        setSaveNotice('Failed to save changes.');
        return;
      }
      const data = (await res.json()) as { content: SiteContent };
      setDraftContent(data.content);
      await refreshContent();
      setSaveNotice('All website changes saved and published.');
    } finally {
      setSavingContent(false);
    }
  };

  const handleUpdateInquiryStatus = async (id: string, status: InquiryRecord['status']) => {
    if (!token) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  };

  const handleToggleReviewApproval = async (id: string, approved: boolean) => {
    if (!token) return;
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ approved })
    });
    if (res.ok) {
      setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, approved } : r)));
      await refreshContent();
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
      await refreshContent();
    }
  };

  const addNewPackage = () => {
    if (!draftContent) return;
    const newPkg: TourPackage = {
      id: `pkg-${Date.now()}`,
      slug: `custom-package-${Date.now()}`,
      name: 'New Custom Tour Package',
      destinationSlug: draftContent.destinations[0]?.slug || 'hunza-tour-packages',
      destinationName: 'Destination Name',
      category: 'domestic',
      subCategory: 'Family Tours',
      duration: '5 Days / 4 Nights',
      departureCity: 'Configurable per departure',
      hotelCategory: 'Arranged per preference',
      flightDetails: 'Quoted upon request',
      transportArrangements: 'Private AC vehicle',
      visaAssistance: 'Guidance included where applicable',
      travelDates: 'Flexible',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: ['Accommodation coordination', 'Private transport'],
      exclusions: ['Personal expenses'],
      featured: false,
      summary: 'Tailored itinerary created in the agency portal.'
    };
    setDraftContent({
      ...draftContent,
      packages: [newPkg, ...draftContent.packages]
    });
  };

  if (authStatus.loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#0B2545]" />
      </div>
    );
  }

  if (!token) {
    return (
      <>
        <SeoHead
          title="Agency Portal | MJ Travel & Tours"
          description="Protected agency portal for MJ Travel & Tours content and inquiry management."
          canonicalPath="/admin"
        />
        <section className="max-w-md mx-auto px-4 py-16 lg:py-24">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#0B2545] text-[#D4A85A] flex items-center justify-center mb-4">
              {authStatus.requiresSetup ? <ShieldCheck className="w-5 h-5" /> : <KeyRound className="w-5 h-5" />}
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#0B2545]">
              {authStatus.requiresSetup ? 'Claim Agency Admin Access' : 'Agency Portal Sign In'}
            </h1>
            <p className="text-xs text-[#172033]/75 mt-2 leading-relaxed">
              {authStatus.requiresSetup
                ? 'No ADMIN_PASSCODE environment variable is set yet. Create your initial admin password to manage packages, visa dates, and customer inquiries.'
                : 'Enter your agency admin password to manage inquiries, destinations, packages, and visa updates.'}
            </p>

            {authError && <p className="mt-4 text-xs font-medium text-red-700">{authError}</p>}

            <form onSubmit={authStatus.requiresSetup ? handleSetup : handleLogin} className="mt-5 space-y-4">
              <div>
                <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#172033] mb-1">
                  Admin Password
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              {authStatus.requiresSetup && (
                <div>
                  <label htmlFor="admin-pass-confirm" className="block text-xs font-semibold text-[#172033] mb-1">
                    Confirm Password
                  </label>
                  <input
                    id="admin-pass-confirm"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors cursor-pointer"
              >
                {authBusy ? 'Please wait...' : authStatus.requiresSetup ? 'Set Admin Password' : 'Sign In'}
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Agency Content & Inquiry Portal | MJ Travel & Tours"
        description="Manage MJ Travel & Tours packages, destinations, visa verification dates, and customer inquiries."
        canonicalPath="/admin"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold text-[#B68A3E]">MJ Travel &amp; Tours Management</p>
            <h1 className="font-display text-3xl font-semibold text-[#0B2545] mt-1">Agency Portal</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {draftContent && (
              <button
                type="button"
                onClick={handleSaveContent}
                disabled={savingContent}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors cursor-pointer"
              >
                {savingContent ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Website Content
              </button>
            )}
            <button
              type="button"
              onClick={() => setToken(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B2545] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {saveNotice && (
          <div className="mt-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{saveNotice}</span>
          </div>
        )}

        {!emailConfigured && (
          <div className="mt-4 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <strong>Email Setup Notice:</strong> Automatic SMTP email notifications are not configured in{' '}
            <code>.env</code>. New inquiries are securely stored in the Inquiries tab below.
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-1 p-1 bg-white border border-slate-200 rounded-xl w-full sm:w-fit">
          {(
            [
              { id: 'inquiries', label: `Inquiries (${inquiries.length})` },
              { id: 'packages', label: 'Tour Packages' },
              { id: 'destinations', label: 'Destinations' },
              { id: 'visas', label: 'Visa Policies' },
              { id: 'seo', label: 'SEO & Analytics' },
              { id: 'settings', label: 'Company & Reviews' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id ? 'bg-[#0B2545] text-white' : 'text-[#172033]/75 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loadingDash || !draftContent ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#0B2545]" />
          </div>
        ) : (
          <div className="mt-8">
            {activeTab === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-sm text-[#172033]/70">
                    No customer inquiries submitted yet. Inquiries from the homepage, tour pages, visa guide, and
                    contact page will appear here.
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div key={inq.id} className="bg-white rounded-xl border border-slate-200 p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                        <div>
                          <p className="text-xs font-semibold text-[#B68A3E] tabular-nums">
                            {inq.referenceId} · {new Date(inq.createdAt).toLocaleString()}
                          </p>
                          <h2 className="font-display text-xl font-semibold text-[#0B2545] mt-0.5">
                            {inq.name} — {inq.category}
                          </h2>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${inq.referenceId}`}
                            value={inq.status}
                            onChange={(e) =>
                              void handleUpdateInquiryStatus(inq.id, e.target.value as InquiryRecord['status'])
                            }
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="responded">Responded</option>
                          </select>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                        <div>
                          <span className="text-[#172033]/60">Email:</span>{' '}
                          <span className="font-medium text-[#0B2545]">{inq.email}</span>
                        </div>
                        <div>
                          <span className="text-[#172033]/60">Phone / WhatsApp:</span>{' '}
                          <span className="font-medium text-[#0B2545]">{inq.phone}</span>
                        </div>
                        <div>
                          <span className="text-[#172033]/60">Destination:</span>{' '}
                          <span className="font-medium text-[#0B2545]">{inq.destination || 'Flexible'}</span>
                        </div>
                        <div>
                          <span className="text-[#172033]/60">Date &amp; Travelers:</span>{' '}
                          <span className="font-medium text-[#0B2545] tabular-nums">
                            {inq.travelDate || 'Flexible'} ({inq.travelers})
                          </span>
                        </div>
                      </div>
                      {inq.message && (
                        <p className="mt-3 text-xs text-[#172033]/85 bg-[#F5F7FA] p-3 rounded-lg">{inq.message}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'packages' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={addNewPackage}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B2545] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Package
                  </button>
                </div>
                {draftContent.packages.map((pkg, index) => (
                  <div key={pkg.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Package Name</label>
                        <input
                          type="text"
                          value={pkg.name}
                          onChange={(e) => {
                            const copy = [...draftContent.packages];
                            copy[index] = { ...pkg, name: e.target.value };
                            setDraftContent({ ...draftContent, packages: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Duration</label>
                        <input
                          type="text"
                          value={pkg.duration}
                          onChange={(e) => {
                            const copy = [...draftContent.packages];
                            copy[index] = { ...pkg, duration: e.target.value };
                            setDraftContent({ ...draftContent, packages: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">
                          Price / Quote Label
                        </label>
                        <input
                          type="text"
                          value={pkg.priceText}
                          onChange={(e) => {
                            const copy = [...draftContent.packages];
                            copy[index] = { ...pkg, priceText: e.target.value };
                            setDraftContent({ ...draftContent, packages: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">
                          Hotel Category
                        </label>
                        <input
                          type="text"
                          value={pkg.hotelCategory}
                          onChange={(e) => {
                            const copy = [...draftContent.packages];
                            copy[index] = { ...pkg, hotelCategory: e.target.value };
                            setDraftContent({ ...draftContent, packages: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0B2545] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={pkg.featured}
                          onChange={(e) => {
                            const copy = [...draftContent.packages];
                            copy[index] = { ...pkg, featured: e.target.checked };
                            setDraftContent({ ...draftContent, packages: copy });
                          }}
                        />
                        Featured on Homepage
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftContent({
                            ...draftContent,
                            packages: draftContent.packages.filter((item) => item.id !== pkg.id)
                          });
                        }}
                        className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'destinations' && (
              <div className="space-y-4">
                {draftContent.destinations.map((dest, index) => (
                  <div key={dest.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Destination</label>
                        <input
                          type="text"
                          value={dest.name}
                          onChange={(e) => {
                            const copy = [...draftContent.destinations];
                            copy[index] = { ...dest, name: e.target.value };
                            setDraftContent({ ...draftContent, destinations: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">
                          Best Travel Season
                        </label>
                        <input
                          type="text"
                          value={dest.bestTravelSeason}
                          onChange={(e) => {
                            const copy = [...draftContent.destinations];
                            copy[index] = { ...dest, bestTravelSeason: e.target.value };
                            setDraftContent({ ...draftContent, destinations: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Duration</label>
                        <input
                          type="text"
                          value={dest.recommendedDuration}
                          onChange={(e) => {
                            const copy = [...draftContent.destinations];
                            copy[index] = { ...dest, recommendedDuration: e.target.value };
                            setDraftContent({ ...draftContent, destinations: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={dest.description}
                        onChange={(e) => {
                          const copy = [...draftContent.destinations];
                          copy[index] = { ...dest, description: e.target.value };
                          setDraftContent({ ...draftContent, destinations: copy });
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'visas' && (
              <div className="space-y-4">
                {draftContent.visaCountries.map((visa, index) => (
                  <div key={visa.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Country</label>
                        <input
                          type="text"
                          value={visa.country}
                          onChange={(e) => {
                            const copy = [...draftContent.visaCountries];
                            copy[index] = { ...visa, country: e.target.value };
                            setDraftContent({ ...draftContent, visaCountries: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">
                          Last Verified Date
                        </label>
                        <input
                          type="date"
                          value={visa.lastVerifiedDate}
                          onChange={(e) => {
                            const copy = [...draftContent.visaCountries];
                            copy[index] = { ...visa, lastVerifiedDate: e.target.value };
                            setDraftContent({ ...draftContent, visaCountries: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">
                          Official Portal URL
                        </label>
                        <input
                          type="url"
                          value={visa.officialPortalUrl}
                          onChange={(e) => {
                            const copy = [...draftContent.visaCountries];
                            copy[index] = { ...visa, officialPortalUrl: e.target.value };
                            setDraftContent({ ...draftContent, visaCountries: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">
                          Processing Time Guidance
                        </label>
                        <input
                          type="text"
                          value={visa.estimatedProcessingTime}
                          onChange={(e) => {
                            const copy = [...draftContent.visaCountries];
                            copy[index] = { ...visa, estimatedProcessingTime: e.target.value };
                            setDraftContent({ ...draftContent, visaCountries: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#172033]/70 mb-1">Fee Note</label>
                        <input
                          type="text"
                          value={visa.visaFeeNote}
                          onChange={(e) => {
                            const copy = [...draftContent.visaCountries];
                            copy[index] = { ...visa, visaFeeNote: e.target.value };
                            setDraftContent({ ...draftContent, visaCountries: copy });
                          }}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h2 className="font-display text-xl font-semibold text-[#0B2545] flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#B68A3E]" />
                    First-Party Conversion Telemetry
                  </h2>
                  <p className="text-xs text-[#172033]/70 mt-1">
                    Measured interactions recorded directly by the application server. External GA4, Clarity, Search
                    Console, and Bing verification tags are configured via <code>.env</code>.
                  </p>
                  <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200">
                      <p className="text-xs text-[#172033]/65">Recorded Inquiries</p>
                      <p className="font-display text-2xl font-semibold text-[#0B2545] mt-1 tabular-nums">
                        {analytics?.totalInquiries ?? inquiries.length}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200">
                      <p className="text-xs text-[#172033]/65">WhatsApp Clicks</p>
                      <p className="font-display text-2xl font-semibold text-[#0B2545] mt-1 tabular-nums">
                        {analytics?.totalWhatsAppClicks ?? 0}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200">
                      <p className="text-xs text-[#172033]/65">Phone Clicks</p>
                      <p className="font-display text-2xl font-semibold text-[#0B2545] mt-1 tabular-nums">
                        {analytics?.totalPhoneClicks ?? 0}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200">
                      <p className="text-xs text-[#172033]/65">Package Views</p>
                      <p className="font-display text-2xl font-semibold text-[#0B2545] mt-1 tabular-nums">
                        {analytics?.totalPackageViews ?? 0}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
                  <h2 className="font-display text-xl font-semibold text-[#0B2545] mb-4">
                    Pakistan SEO Keyword-to-Page Architecture
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[#0B2545]">
                          <th className="py-2.5 pr-4 font-semibold">Cluster</th>
                          <th className="py-2.5 pr-4 font-semibold">Target URL</th>
                          <th className="py-2.5 pr-4 font-semibold">Primary Keyword</th>
                          <th className="py-2.5 font-semibold">Volume Verification Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {PAKISTAN_KEYWORD_MAP.map((row) => (
                          <tr key={row.targetPath}>
                            <td className="py-2.5 pr-4 font-semibold text-[#0B2545]">{row.cluster}</td>
                            <td className="py-2.5 pr-4 font-mono text-[11px] text-[#172033]/80 whitespace-nowrap">
                              {row.targetPath}
                            </td>
                            <td className="py-2.5 pr-4 text-[#172033]">{row.primaryKeyword}</td>
                            <td className="py-2.5 text-[#172033]/75">{row.searchVolumeStatus}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-[#0B2545]">
                    Verified Contact &amp; About Us Content
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">
                      Verified WhatsApp Number (digits only, e.g. 923001234567)
                    </label>
                    <input
                      type="text"
                      value={draftContent.companyInfo.whatsappNumber}
                      onChange={(e) =>
                        setDraftContent({
                          ...draftContent,
                          companyInfo: { ...draftContent.companyInfo, whatsappNumber: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">
                      Contact Phone Number (e.g. +92 300 0000000)
                    </label>
                    <input
                      type="text"
                      value={draftContent.companyInfo.contactPhone || ''}
                      onChange={(e) =>
                        setDraftContent({
                          ...draftContent,
                          companyInfo: { ...draftContent.companyInfo, contactPhone: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Contact Email</label>
                    <input
                      type="email"
                      value={draftContent.companyInfo.contactEmail}
                      onChange={(e) =>
                        setDraftContent({
                          ...draftContent,
                          companyInfo: { ...draftContent.companyInfo, contactEmail: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Office Address</label>
                    <input
                      type="text"
                      value={draftContent.companyInfo.officeAddress}
                      onChange={(e) =>
                        setDraftContent({
                          ...draftContent,
                          companyInfo: { ...draftContent.companyInfo, officeAddress: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Company Introduction</label>
                    <textarea
                      rows={3}
                      value={draftContent.companyInfo.introduction}
                      onChange={(e) =>
                        setDraftContent({
                          ...draftContent,
                          companyInfo: { ...draftContent.companyInfo, introduction: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Mission Statement</label>
                    <textarea
                      rows={2}
                      value={draftContent.companyInfo.mission}
                      onChange={(e) =>
                        setDraftContent({
                          ...draftContent,
                          companyInfo: { ...draftContent.companyInfo, mission: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-[#0B2545]">
                    Customer Reviews Moderation ({reviews.length})
                  </h2>
                  {reviews.length === 0 ? (
                    <p className="text-xs text-[#172033]/70">
                      No traveler reviews submitted yet. Approved reviews appear on the homepage.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((rev) => (
                        <div key={rev.id} className="p-4 rounded-lg border border-slate-200 bg-[#F5F7FA] space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-[#0B2545]">
                              {rev.customerName} · {rev.destination}
                            </p>
                            <span className="text-[11px] font-medium text-[#B68A3E]">
                              {rev.approved ? 'Published' : 'Pending Review'}
                            </span>
                          </div>
                          <p className="text-xs text-[#172033]/85">&ldquo;{rev.comment}&rdquo;</p>
                          <div className="flex items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => void handleToggleReviewApproval(rev.id, !rev.approved)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              {rev.approved ? 'Unpublish' : 'Approve & Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteReview(rev.id)}
                              className="text-xs text-red-700 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
