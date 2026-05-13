import SEOHead from '../components/SEOHead';

export default function Gallery() {
  const images = [
    {
      src: '/gallery/image2.jpeg',
      alt: 'New roof installation - Sydney Crown Roofing & Gutters',
    },
    {
      src: '/gallery/image4.jpeg',
      alt: 'Gutter cleaning service - Sydney Crown Roofing & Gutters',
    },
    {
      src: '/gallery/img_2852-yahyasoultan1.jpeg',
      alt: 'Roofing project - Sydney Crown Roofing & Gutters',
    },
    {
      src: '/gallery/img_2854-yahyasoultan1.jpeg',
      alt: 'Quality roofing installation - South West Sydney',
    },
    {
      src: '/gallery/img_2674-yahyasoultan.jpeg',
      alt: 'Professional roofing work - Ingleburn',
    },
    {
      src: '/gallery/img_2682-yahyasoultan.jpeg',
      alt: 'Completed roofing project - Sydney',
    },
    {
      src: '/gallery/img_2853-yahyasoultan1.jpeg',
      alt: 'Professional roof work - Sydney Crown Roofing',
    },
    {
      src: '/gallery/img_5611.jpeg',
      alt: 'Quality roofing project - South West Sydney',
    },
    {
      src: '/gallery/img_5612.jpeg',
      alt: 'Roof installation - Sydney Crown Roofing & Gutters',
    },
    {
      src: '/gallery/img_5613.jpeg',
      alt: 'Expert roofing service - Ingleburn',
    },
    {
      src: '/gallery/img_5614.jpeg',
      alt: 'Professional roof completion - Sydney',
    },
    {
      src: '/gallery/img_5137_(1).jpeg',
      alt: 'Quality roof installation - Sydney Crown Roofing',
    },
    {
      src: '/gallery/img_5233_(1).jpeg',
      alt: 'Professional roofing project - South West Sydney',
    },
    {
      src: '/gallery/img_5600.jpeg',
      alt: 'Expert roof installation - Sydney Crown Roofing',
    },
    {
      src: '/gallery/img_5601.jpeg',
      alt: 'Quality roofing work - South West Sydney',
    },
  ];

  return (
    <>
      <SEOHead
        title="Roofing Project Gallery | Sydney Crown Roofing & Gutters"
        description="View recent roofing and guttering projects completed by Sydney Crown Roofing & Gutters in Ingleburn and across Sydney."
      />

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Our Roofing & Guttering Projects</h1>
          <p className="text-lg text-slate-200">
            Before and after results, new roofs, restorations and gutter work.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-64 w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-slate-900">Like What You See?</h2>
          <p className="mb-8 text-lg text-slate-600">
            Get in touch for a free quote on your roofing or guttering project.
          </p>
          <a
            href="tel:0451873035"
            className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700"
          >
            Call 0451 873 035
          </a>
        </div>
      </section>
    </>
  );
}
