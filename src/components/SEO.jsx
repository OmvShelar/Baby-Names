import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteData } from '../contexts/SiteDataContext';

export default function SEO({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogType = 'website',
  schema,
  breadcrumbs,
  noIndex = false,
}) {
  const location = useLocation();
  const { siteData } = useSiteData();
  const seo = siteData.seo;

  const siteUrl = (seo.siteUrl || 'https://www.pickbabyname10.in').replace(/\/+$/, '');
  const resolvedDescription = description || seo.defaultDescription;
  const resolvedKeywords = keywords || seo.defaultKeywords;
  const rawImage = ogImage || seo.defaultImage || `${siteUrl}/logo.png`;
  const resolvedImage = rawImage.startsWith('http') ? rawImage : `${siteUrl}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`;
  const fullTitle = title ? (title.includes('PickBaby') ? title : `${title} | PickBaby Name`) : seo.defaultTitle;
  const canonicalUrl = canonical || `${siteUrl}${location.pathname}`;

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta
    setMeta('name', 'description', resolvedDescription);
    setMeta('name', 'keywords', resolvedKeywords);
    setMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setMeta('name', 'author', 'PickBaby Name Atelier');

    // Open Graph
    setMeta('property', 'og:site_name', 'PickBaby Name');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', resolvedDescription);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', resolvedImage);
    setMeta('property', 'og:image:alt', fullTitle);
    setMeta('property', 'og:locale', 'en_US');

    // Twitter Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', resolvedDescription);
    setMeta('name', 'twitter:image', resolvedImage);
    setMeta('name', 'twitter:url', canonicalUrl);

    // Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    // JSON-LD Schema
    const scriptId = 'sweet-baby-names-schema';
    let scriptTag = document.getElementById(scriptId);
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const defaultSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          url: siteUrl,
          name: 'PickBaby Name',
          description: resolvedDescription,
          inLanguage: 'en-US',
          potentialAction: {
            '@type': 'SearchAction',
            target: `${siteUrl}/boy-names?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: 'PickBaby Name',
          url: siteUrl,
          logo: {
            '@type': 'ImageObject',
            url: resolvedImage,
          },
        },
      ],
    };

    const breadcrumbSchema =
      breadcrumbs && breadcrumbs.length > 0
        ? {
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs.map((crumb, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: crumb.name,
              item: crumb.url.startsWith('http') ? crumb.url : `${siteUrl}${crumb.url}`,
            })),
          }
        : null;

    const baseSchema = schema || defaultSchema;
    let finalSchema = baseSchema;
    if (breadcrumbSchema) {
      if (baseSchema['@graph']) {
        finalSchema = { ...baseSchema, '@graph': [...baseSchema['@graph'], breadcrumbSchema] };
      } else {
        finalSchema = {
          '@context': 'https://schema.org',
          '@graph': [baseSchema, breadcrumbSchema],
        };
      }
    }

    scriptTag.textContent = JSON.stringify(finalSchema);

    // Optional Google AdSense integration (configured from /admin)
    const adsenseId = (seo.adsenseClientId || '').trim();
    if (adsenseId && !noIndex) {
      setMeta('name', 'google-adsense-account', adsenseId);
      const adsScriptId = 'pickbaby-adsense-script';
      let adsScript = document.getElementById(adsScriptId);
      if (!adsScript) {
        adsScript = document.createElement('script');
        adsScript.id = adsScriptId;
        adsScript.async = true;
        adsScript.crossOrigin = 'anonymous';
        adsScript.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseId)}`;
        document.head.appendChild(adsScript);
      }
    }
  }, [fullTitle, resolvedDescription, resolvedKeywords, canonicalUrl, resolvedImage, siteUrl, ogType, schema, breadcrumbs, noIndex, seo.adsenseClientId]);

  return null;
}
