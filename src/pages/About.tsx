import SEOHead from '../components/SEOHead';
import { MessageCircle, Award, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: MessageCircle,
      title: 'Honest Advice',
      description: 'We explain what actually needs doing and why, without confusing jargon.',
    },
    {
      icon: Award,
      title: 'Quality Workmanship',
      description:
        'Attention to detail on every job, from small repairs to full roof replacements.',
    },
    {
      icon: Heart,
      title: 'Respect for Your Home',
      description: 'We work safely, tidy up after ourselves and treat your property with care.',
    },
  ];

  return (
    <>
      <SEOHead
        title="About Sydney Crown Roofing & Gutters | Local Roofing Specialists"
        description="Learn more about Sydney Crown Roofing & Gutters, your local Ingleburn roofing and guttering specialists focused on quality workmanship and honest service."
      />

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            About Sydney Crown Roofing & Gutters
          </h1>
          <p className="text-lg text-slate-200">
            A local roofing team focused on quality, safety and long-term results.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-slate-900">Our Story</h2>
              <p className="text-lg leading-relaxed text-slate-600">
                Sydney Crown Roofing & Gutters was created to give homeowners and builders a
                reliable, straightforward roofing partner in Ingleburn and across Sydney. We focus
                on doing the job properly the first time, using quality materials and workmanship
                that lasts.
              </p>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold text-slate-900">Our Approach</h2>
              <p className="text-lg leading-relaxed text-slate-600">
                From new roofs on brand-new builds to urgent leak repairs after heavy rain, we take
                pride in clear communication, neat finishes and friendly service. Our aim is to
                leave every roof in better condition than we found it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-lg bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white md:p-12">
            <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mb-6 text-lg text-slate-200">
              Get in touch for a free quote on your roofing or guttering project.
            </p>
            <a
              href="tel:0451873035"
              className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700"
            >
              Call 0451 873 035
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
