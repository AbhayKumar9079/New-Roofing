import { Shield, Users, Award, Clock, MessageSquare } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      text: 'Fully insured & safety focused',
    },
    {
      icon: Users,
      text: 'Experienced local team',
    },
    {
      icon: Award,
      text: 'Quality materials for long-lasting roofs',
    },
    {
      icon: Clock,
      text: 'Fast response on leak and storm damage enquiries',
    },
    {
      icon: MessageSquare,
      text: 'Honest advice and clear communication',
    },
  ];

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Why Sydney Crown Roofing & Gutters?
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <Icon className="h-8 w-8" />
                </div>
                <p className="text-sm font-medium text-slate-700">{badge.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
