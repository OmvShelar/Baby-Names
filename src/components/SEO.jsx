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
}) {
  const location = useLocation();
  const { siteData } = useSiteData();
  const seo = siteData.seo;

  const resolvedDescription = description || seo.defaultDescription;
  const resolvedKeywords = keywords || seo.defaultKeywords;
  const resolvedImage = ogImage || seo.defaultImage;
  const siteUrl = seo.siteUrl || 'https://sweetbabynames.com';
  const fullTitle = title ? (title.includes('PickBaby') ? title : `${title} | PickBaby Name`) : seo.defaultTitle;
  const canonicalUrl = canonical || `${siteUrl}${location.pathname}`;

  useEffect(() => {
    // 1. Page Title
    document.title = fullTitle;

    // Helper for meta tags
    const setMeta = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta
    setMeta('name', 'description', resolvedDescription);
    setMeta('name', 'keywords', resolvedKeywords);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('name', 'author', 'PickBaby Name Team');

    // 3. Open Graph
    setMeta('property', 'og:site_name', 'PickBaby Name');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', resolvedDescription);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', resolvedImage);
    setMeta('property', 'og:locale', 'en_US');

    // 4. Twitter Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', resolvedDescription);
    setMeta('name', 'twitter:image', resolvedImage);

    // 5. Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    // 6. JSON-LD Schema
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

    const finalSchema = schema || defaultSchema;
    scriptTag.textContent = JSON.stringify(finalSchema);
  }, [fullTitle, resolvedDescription, resolvedKeywords, canonicalUrl, resolvedImage, siteUrl, ogType, schema]);

  return null;
}
