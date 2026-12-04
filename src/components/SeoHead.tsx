import { useEffect } from 'react';
import { BRAND_CONFIG } from '../data/storeConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'product' | 'article';
  schemas?: Record<string, unknown>[];
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  schemas = [],
}: SeoHeadProps) {
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${BRAND_CONFIG.productionDomain}${normalizedPath}`;

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', BRAND_CONFIG.name);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    // Clear previously injected dynamic JSON-LD scripts
    const existing = document.head.querySelectorAll('script[data-aloe-seo="true"]');
    existing.forEach((node) => node.remove());

    const organizationSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.productionDomain,
      slogan: BRAND_CONFIG.tagline,
      email: BRAND_CONFIG.contactEmail,
      sameAs: [BRAND_CONFIG.social.instagram, BRAND_CONFIG.social.facebook],
    };

    const allSchemas = [organizationSchema, ...schemas];

    allSchemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-aloe-seo', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

    return () => {
      const stale = document.head.querySelectorAll('script[data-aloe-seo="true"]');
      stale.forEach((node) => node.remove());
    };
  }, [title, description, canonicalUrl, ogType, schemas]);

  return null;
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BRAND_CONFIG.productionDomain}${item.path}`,
    })),
  };
}
