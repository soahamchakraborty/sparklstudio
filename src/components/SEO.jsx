import React, { useEffect } from 'react';

export default function SEO({ title, description, path = '/', ogImage = '/assets/sparkl.jpg' }) {
  const siteUrl = 'https://sparkl.studio';
  const fullUrl = `${siteUrl}${path}`;
  const fullTitle = `${title} — Sparkl Independent Design Studio`;

  useEffect(() => {
    // Document Title
    document.title = fullTitle;

    // Helper to set or update meta tag
    const setMetaTag = (selector, attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${selector}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta
    setMetaTag('name', 'name', 'description', description);

    // Open Graph Metadata
    setMetaTag('property', 'property', 'og:title', fullTitle);
    setMetaTag('property', 'property', 'og:description', description);
    setMetaTag('property', 'property', 'og:type', 'website');
    setMetaTag('property', 'property', 'og:url', fullUrl);
    setMetaTag('property', 'property', 'og:image', `${siteUrl}${ogImage}`);
    setMetaTag('property', 'property', 'og:site_name', 'Sparkl Studio');

    // Twitter / X Metadata
    setMetaTag('name', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'name', 'twitter:title', fullTitle);
    setMetaTag('name', 'name', 'twitter:description', description);
    setMetaTag('name', 'name', 'twitter:image', `${siteUrl}${ogImage}`);

    // Canonical link tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // Schema.org JSON-LD Structured Data
    const schemaId = 'sparkl-jsonld';
    let schemaScript = document.getElementById(schemaId);
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = schemaId;
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const jsonLdData = {
      "@context": "https://schema.org",
      "@type": "DesignAgency",
      "name": "Sparkl Studio",
      "url": siteUrl,
      "logo": `${siteUrl}/assets/sparkl.jpg`,
      "description": "Sparkl is an independent design studio building identities, visuals and digital experiences for ambitious people and companies.",
      "knowsAbout": [
        "Brand Identity Design",
        "Visual Communication",
        "Digital Experience Design",
        "Creative Direction",
        "Motion Graphics"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "hello@sparkl.studio",
        "contactType": "customer support"
      },
      "sameAs": [
        "https://instagram.com/sparklstudio",
        "https://x.com/sparklstudio",
        "https://linkedin.com/company/sparklstudio",
        "https://behance.net/sparklstudio"
      ]
    };

    schemaScript.textContent = JSON.stringify(jsonLdData);

  }, [fullTitle, description, fullUrl, ogImage]);

  return null;
}
