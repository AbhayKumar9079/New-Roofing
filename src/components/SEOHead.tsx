import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  schema?: object;
  image?: string;
}

export default function SEOHead({ title, description, schema, image = '/img_6254_-_yahya_soultan.jpeg' }: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const updateMetaTag = (selector: string, attribute: string, content: string) => {
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute.includes('property') ? 'property' : 'name', attribute);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMetaTag('meta[name="description"]', 'description', description);
    updateMetaTag('meta[property="og:title"]', 'og:title', title);
    updateMetaTag('meta[property="og:description"]', 'og:description', description);
    updateMetaTag('meta[property="og:image"]', 'og:image', image);
    updateMetaTag('meta[name="twitter:title"]', 'twitter:title', title);
    updateMetaTag('meta[name="twitter:description"]', 'twitter:description', description);
    updateMetaTag('meta[name="twitter:image"]', 'twitter:image', image);

    if (schema) {
      let schemaScript = document.querySelector('script[type="application/ld+json"]');
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema);
    }

    return () => {
      const existingSchema = document.querySelector('script[type="application/ld+json"]');
      if (existingSchema && schema) {
        existingSchema.remove();
      }
    };
  }, [title, description, schema, image]);

  return null;
}
