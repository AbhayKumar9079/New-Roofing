import { Home as HomeIcon, RefreshCw, Droplets, Wrench, AlertCircle } from 'lucide-react';

export default function ServicesSummary() {
  const services = [
    {
      icon: HomeIcon,
      title: 'New Roof Installation',
      description:
        'New roofs for extensions, knock-down rebuilds and new homes. Tiled and metal roofing options with a focus on durability and neat finish.',
      image: '/chatgpt_image_jan_7,_2026,_03_30_40_pm.png',
    },
    {
      icon: RefreshCw,
      title: 'Roof Restorations',
      description:
        'Bring tired roofs back to life with cleaning, repairs, repointing, and coatings to improve appearance and extend roof life.',
      image: '/gallery/image2.jpeg',
    },
    {
      icon: Droplets,
      title: 'Gutter Cleaning',
      description:
        'Thorough gutter and downpipe cleaning to help prevent leaks, overflow and water damage.',
      image: '/gallery/image4.jpeg',
    },
    {
      icon: Wrench,
      title: 'Repointing & Repairs',
      description:
        'Professional repointing of ridge caps and targeted roof repairs to keep your home watertight.',
      image: '/gallery/img_2853-yahyasoultan1.jpeg',
    },
    {
      icon: AlertCircle,
      title: 'Leak Identification',
      description:
        'Fast, accurate leak detection and repairs before minor issues become major damage.',
      image: '/chatgpt_image_jan_7,_2026,_03_26_44_pm.png',
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Roofing & Guttering Services
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            From minor repairs to full roof replacements, Sydney Crown Roofing & Gutters is set up
            to handle all roofing enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/95 text-[#ff4b3a] shadow-lg backdrop-blur-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
