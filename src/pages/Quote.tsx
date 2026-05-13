import { useState } from 'react';
import SEOHead from '../components/SEOHead';
import { Phone, Mail, CheckCircle } from 'lucide-react';

export default function Quote() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSubmitStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Request a Free Roofing Quote | Sydney Crown Roofing & Gutters"
        description="Request a free quote for new roofs, restorations, gutter cleaning, repointing or leak repairs from Sydney Crown Roofing & Gutters."
      />

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            Request a Free Roofing & Guttering Quote
          </h1>
          <p className="text-lg text-slate-200">
            Tell us about your roof or gutter issue and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {submitStatus === 'success' ? (
            <div className="rounded-lg bg-green-50 p-8 text-center">
              <div className="mb-4 flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <h2 className="mb-2 text-2xl font-bold text-slate-900">Thank You!</h2>
              <p className="text-lg text-slate-600">
                Thanks for getting in touch. Sydney Crown Roofing & Gutters will contact you as
                soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="hidden"
                name="access_key"
                value="YOUR_WEB3FORMS_ACCESS_KEY_HERE"
              />
              <input type="hidden" name="subject" value="New Quote Request from Website" />
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
              />

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label htmlFor="suburb" className="mb-2 block text-sm font-medium text-slate-700">
                  Suburb <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="suburb"
                  name="suburb"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="service_type"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  What do you need help with? <span className="text-red-600">*</span>
                </label>
                <select
                  id="service_type"
                  name="service_type"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Please select...</option>
                  <option value="New roof installation">New roof installation</option>
                  <option value="Roof restoration">Roof restoration</option>
                  <option value="Gutter cleaning">Gutter cleaning</option>
                  <option value="Repointing">Repointing</option>
                  <option value="Leak identification / repair">
                    Leak identification / repair
                  </option>
                  <option value="Other">Other (please describe)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
                  Tell us about your roof or gutter issue <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Include any details such as roof type, single or double storey, and how urgent the issue is."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                ></textarea>
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  required
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                />
                <label htmlFor="consent" className="ml-2 text-sm text-slate-700">
                  I agree to be contacted about my enquiry. <span className="text-red-600">*</span>
                </label>
              </div>

              {submitStatus === 'error' && (
                <div className="rounded-lg bg-red-50 p-4 text-red-800">
                  Something went wrong. Please try again or call us on 0451 873 035.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700 disabled:bg-slate-400"
              >
                {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Prefer to Call?</h2>
            <p className="mb-6 text-lg text-slate-600">
              If your roof is leaking or you need urgent help, the fastest way to reach us is by
              phone.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="tel:0451873035"
                className="flex items-center gap-2 text-lg font-semibold text-red-600 hover:text-red-700"
              >
                <Phone className="h-5 w-5" />
                0451 873 035
              </a>
              <span className="hidden text-slate-400 sm:inline">•</span>
              <a
                href="mailto:sydneycrownroofingandgutters@gmail.com"
                className="flex items-center gap-2 text-lg font-semibold text-red-600 hover:text-red-700"
              >
                <Mail className="h-5 w-5" />
                sydneycrownroofingandgutters@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
