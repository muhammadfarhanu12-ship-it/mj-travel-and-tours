import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent.ts';
import type { CustomerReview, PublicRuntimeConfig, SiteContent } from '../types/travel.ts';

interface SiteContentContextValue {
  content: SiteContent;
  reviews: CustomerReview[];
  config: PublicRuntimeConfig;
  loading: boolean;
  refreshContent: () => Promise<void>;
  buildWhatsAppUrl: (message: string) => string | null;
  buildPhoneHref: () => string | null;
}

const DEFAULT_CONFIG: PublicRuntimeConfig = {
  whatsappNumber: '',
  contactPhone: '',
  contactEmail: '',
  officeAddress: '',
  businessHours: '',
  socialLinks: {
    facebook: '',
    instagram: '',
    linkedin: ''
  },
  emailIntegrationConfigured: false
};

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  reviews: [],
  config: DEFAULT_CONFIG,
  loading: false,
  refreshContent: async () => {},
  buildWhatsAppUrl: () => null,
  buildPhoneHref: () => null
});

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [config, setConfig] = useState<PublicRuntimeConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshContent = useCallback(async () => {
    try {
      const response = await fetch('/api/content');
      if (!response.ok) return;
      const data = (await response.json()) as {
        content?: SiteContent;
        reviews?: CustomerReview[];
        config?: PublicRuntimeConfig;
      };
      if (data.content) setContent(data.content);
      if (Array.isArray(data.reviews)) setReviews(data.reviews);
      if (data.config) setConfig(data.config);
    } catch {
      // Retain default editorial content when running in static preview
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshContent();
  }, [refreshContent]);

  const buildWhatsAppUrl = useCallback(
    (message: string): string | null => {
      const cleanNumber = config.whatsappNumber.replace(/[^0-9]/g, '');
      if (!cleanNumber) return null;
      return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    },
    [config.whatsappNumber]
  );

  const buildPhoneHref = useCallback((): string | null => {
    const cleanPhone = config.contactPhone.replace(/[^0-9+]/g, '');
    if (cleanPhone.replace(/[^0-9]/g, '').length < 7) return null;
    return `tel:${cleanPhone}`;
  }, [config.contactPhone]);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        reviews,
        config,
        loading,
        refreshContent,
        buildWhatsAppUrl,
        buildPhoneHref
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
