import SEOHead from '../components/SEOHead';
import Hero from '../components/home/Hero';
import TrustBadges from '../components/home/TrustBadges';
import ServicesSummary from '../components/home/ServicesSummary';
import Process from '../components/home/Process';
import ServiceArea from '../components/home/ServiceArea';
import FAQs from '../components/home/FAQs';
import QuoteCta from '../components/home/QuoteCta';

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://sydneycrownroofing.com.au/#organization',
        name: 'Sydney Crown Roofing & Gutters Pty Ltd',
        image: 'https://sydneycrownroofing.com.au/img_6254_-_yahya_soultan.jpeg',
        logo: 'https://sydneycrownroofing.com.au/img_6254_-_yahya_soultan.jpeg',
        telephone: '0451873035',
        email: 'sydneycrownroofingandgutters@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ingleburn',
          addressRegion: 'NSW',
          addressCountry: 'AU',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -34.0042,
          longitude: 150.8619,
        },
        url: 'https://sydneycrownroofing.com.au',
        priceRange: '$$',
        areaServed: [
          'Ingleburn',
          'South West Sydney',
          'Campbelltown',
          'Liverpool',
          'Macarthur',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which areas do you service?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We are based in Ingleburn and service South West Sydney, Campbelltown, Liverpool, the Macarthur region and surrounding Sydney suburbs.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you offer free quotes?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, we offer free quotes on all roofing and guttering work. Simply send through your details via the quote form or give us a call.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can you help with roof leaks?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Absolutely. We specialise in leak identification and repairs, including emergency situations where possible.',
            },
          },
          {
            '@type': 'Question',
            name: 'What roofing types do you work with?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We work with tiled and metal roofs on residential and light commercial properties.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are you insured?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, we are fully insured and follow safe work practices on every job.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead
        title="Sydney Crown Roofing & Gutters | Roofing & Guttering Ingleburn & Sydney"
        description="Sydney Crown Roofing & Gutters provides new roof installations, roof restorations, gutter cleaning, repointing and leak repairs across Ingleburn and Sydney. Get a free quote today."
        schema={schema}
      />
      <Hero />
      <TrustBadges />
      <ServicesSummary />
      <Process />
      <ServiceArea />
      <FAQs />
      <QuoteCta />
    </>
  );
}
