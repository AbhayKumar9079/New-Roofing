import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-[#050a19] text-white">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-[rgba(5,10,25,0.82)]"></div>

      <div className="relative mx-auto max-w-7xl px-4 pt-[120px] pb-28 sm:px-6 sm:pt-[136px] sm:pb-32 lg:px-8 lg:pt-[176px] lg:pb-[110px]">
        <div className="max-w-[680px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#ff4b3a] sm:text-sm">
            Ingleburn & Sydney Roofing Experts
          </p>
          <h1 className="mb-6 text-[clamp(2.6rem,4vw,3.6rem)] font-extrabold leading-[1.15]">
            Quality Roofing & Gutter Solutions You Can Rely On
          </h1>
          <p className="mb-8 text-[1.05rem] leading-[1.7] text-white/90">
            New roof installations, roof restorations, gutter cleaning, repointing and leak repairs
            for homes and businesses across Sydney.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#ff4b3a] px-[26px] py-3.5 text-base font-semibold text-white transition-all hover:bg-[#e6442f] hover:shadow-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:0451873035"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white bg-transparent px-[26px] py-3.5 text-base font-medium text-white transition-all hover:bg-white hover:text-slate-900"
            >
              <Phone className="h-5 w-5" />
              Call 0451 873 035
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
