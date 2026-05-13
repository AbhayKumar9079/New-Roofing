import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4">
              <img
                src="/img_6254_-_yahya_soultan.jpeg"
                alt="Sydney Crown Roofing & Gutters"
                className="h-16 w-auto sm:h-20"
              />
            </div>
            <p className="mb-4 text-sm">
              Expert new roof installations, restorations and guttering for homes and businesses
              across Sydney.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="tel:0451873035"
                className="flex items-center gap-2 hover:text-red-400 transition-colors"
              >
                <Phone className="h-4 w-4" />
                0451 873 035
              </a>
              <a
                href="mailto:sydneycrownroofingandgutters@gmail.com"
                className="flex items-center gap-2 hover:text-red-400 transition-colors"
              >
                <Mail className="h-4 w-4" />
                sydneycrownroofingandgutters@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>New roof installation</li>
              <li>Roof restorations</li>
              <li>Gutter cleaning</li>
              <li>Repointing</li>
              <li>Leak identification & repairs</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Service Areas</h3>
            <ul className="space-y-2 text-sm">
              <li>Ingleburn & surrounds</li>
              <li>South West Sydney</li>
              <li>Campbelltown</li>
              <li>Liverpool</li>
              <li>Macarthur region</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm">
          <p>
            © {currentYear} Sydney Crown Roofing & Gutters Pty Ltd. All rights reserved.
          </p>
          <p className="mt-2">
            Built & designed by{' '}
            <a
              href="https://ad-vise.net.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              Ad-Vise
            </a>
            {' · '}
            <a
              href="https://ad-vise.net.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              Get a high-performing tradie website
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
