import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      question: 'Which areas do you service?',
      answer:
        'We are based in Ingleburn and service South West Sydney, Campbelltown, Liverpool, the Macarthur region and surrounding Sydney suburbs.',
    },
    {
      question: 'Do you offer free quotes?',
      answer:
        'Yes, we offer free quotes on all roofing and guttering work. Simply send through your details via the quote form or give us a call.',
    },
    {
      question: 'Can you help with roof leaks?',
      answer:
        'Absolutely. We specialise in leak identification and repairs, including emergency situations where possible.',
    },
    {
      question: 'What roofing types do you work with?',
      answer:
        'We work with tiled and metal roofs on residential and light commercial properties.',
    },
    {
      question: 'Are you insured?',
      answer: 'Yes, we are fully insured and follow safe work practices on every job.',
    },
  ];

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Roofing FAQs
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-slate-50"
              >
                <h3 className="text-lg font-semibold text-slate-900">{faq.question}</h3>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 flex-shrink-0 text-red-600" />
                ) : (
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-slate-400" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
