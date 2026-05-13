import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';

export default function QuoteCta() {
  return (
    <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Need Roofing Help?</h2>
        <p className="mb-8 text-lg text-slate-200">
          Tell us about your roof or gutter issue and we'll be in touch with a fast, fair quote.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/quote"
            className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700"
          >
            Request a Free Quote
          </Link>
          <a
            href="tel:0451873035"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white bg-transparent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white hover:text-slate-900"
          >
            <Phone className="h-5 w-5" />
            Call 0451 873 035
          </a>
        </div>
      </div>
    </section>
  );
}
