import { FileText, Search, DollarSign, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '1',
      icon: FileText,
      title: 'Request a Free Quote',
      description: 'Send through your details and a brief description of the issue or project.',
    },
    {
      step: '2',
      icon: Search,
      title: 'On-Site Inspection',
      description: 'We assess your roof or gutters, identify issues, and discuss options.',
    },
    {
      step: '3',
      icon: DollarSign,
      title: 'Fixed, Clear Pricing',
      description: 'You receive straightforward pricing with no hidden extras.',
    },
    {
      step: '4',
      icon: CheckCircle,
      title: 'Quality Workmanship',
      description: 'Our team completes the work safely, on time, and leaves the site tidy.',
    },
  ];

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          How It Works
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="relative flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl font-bold text-white">
                  {item.step}
                </div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
