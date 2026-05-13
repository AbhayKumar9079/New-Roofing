import { MapPin } from 'lucide-react';

export default function ServiceArea() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
            <MapPin className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Local Roofers Serving Ingleburn & Beyond
          </h2>
          <p className="max-w-3xl text-lg text-slate-600">
            Sydney Crown Roofing & Gutters is based in Ingleburn and services South West Sydney,
            Campbelltown, Liverpool, the Macarthur region and surrounding suburbs across Sydney.
          </p>
        </div>
      </div>
    </section>
  );
}
