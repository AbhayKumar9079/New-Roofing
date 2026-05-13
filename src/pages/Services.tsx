import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { Home as HomeIcon, RefreshCw, Droplets, Wrench, AlertCircle } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: HomeIcon,
      title: 'New Roof Installation',
      description:
        'Complete new roofing for new builds, extensions and renovations. We help you choose the right materials and finishes to suit your home and budget, and ensure everything is installed to a high standard.',
    },
    {
      icon: RefreshCw,
      title: 'Roof Restorations',
      description:
        'Full roof restoration services including cleaning, repairs, repointing, and coating systems to refresh the look of your roof and prolong its life.',
    },
    {
      icon: Droplets,
      title: 'Gutter Cleaning & Maintenance',
      description:
        'Regular gutter cleaning reduces the risk of leaks and water damage. We clear gutters and downpipes, inspect for damage, and can arrange repairs where needed.',
    },
    {
      icon: Wrench,
      title: 'Repointing & Roof Repairs',
      description:
        'Professional repointing of ridge capping and targeted repairs to cracked tiles, flashing and problem areas that cause leaks.',
    },
    {
      icon: AlertCircle,
      title: 'Leak Identification & Emergency Repairs',
      description:
        'We quickly track down the source of leaks and provide practical repair options to protect your home.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Roofing & Guttering Services | Sydney Crown Roofing & Gutters"
        description="Explore roofing and guttering services from Sydney Crown Roofing & Gutters, including new roofs, restorations, gutter cleaning, repointing and leak repairs."
      />

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Roofing & Guttering Services</h1>
          <p className="text-lg text-slate-200">
            All your roofing enquiries handled by one reliable local team.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col gap-6 rounded-lg border border-slate-200 p-8 md:flex-row md:items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-red-100 text-red-600">
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h2 className="mb-3 text-2xl font-bold text-slate-900">{service.title}</h2>
                    <p className="text-lg text-slate-600">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-slate-900">Not Sure What You Need?</h2>
          <p className="mb-8 text-lg text-slate-600">
            If you've noticed stains on your ceiling, broken tiles or overflowing gutters, get in
            touch and we'll help you work out the best fix.
          </p>
          <Link
            to="/quote"
            className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
