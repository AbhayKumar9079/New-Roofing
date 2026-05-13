import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Free Quote', href: '/quote' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="absolute top-0 left-0 right-0 z-50 h-[72px] lg:h-[88px]">
      <nav className="mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center">
            <Link
              to="/"
              className="relative z-10 flex max-h-[56px] max-w-[96px] items-center justify-center transition-transform hover:scale-105 sm:max-h-[72px] sm:max-w-[120px] lg:max-h-[72px] lg:max-w-[140px]"
            >
              <img
                src="/img_6254_-_yahya_soultan.jpeg"
                alt="Sydney Crown Roofing & Gutters"
                className="h-auto w-full max-h-full"
              />
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm font-medium tracking-wide transition-colors ${
                    isActive(item.href)
                      ? 'text-[#ff4b3a]'
                      : 'text-white hover:text-[#ff7a5c]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <a
              href="tel:0451873035"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff4b3a] px-[22px] py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#e6442f] hover:shadow-lg"
            >
              <Phone className="h-4 w-4" />
              Call 0451 873 035
            </a>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md bg-white/10 p-2 text-white backdrop-blur-sm hover:bg-white/20"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/20 bg-slate-900/95 backdrop-blur-lg">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-[#ff4b3a] text-white'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:0451873035"
              className="flex items-center gap-2 rounded-md bg-[#ff4b3a] px-3 py-2 text-base font-medium text-white"
            >
              <Phone className="h-4 w-4" />
              Call 0451 873 035
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
