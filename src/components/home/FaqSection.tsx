import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is home delivery really FREE of charge for medicines and other healthcare products?',
      a: 'Yes! Rajendra Pharma Care provides FREE doorstep home delivery (₹0 delivery charge) across Saheed Nagar and Bhubaneswar for prescription medicines, OTC items, surgical kits, and home monitoring devices.',
    },
    {
      q: 'Where is Rajendra Pharma Care physically located, and what are your timings?',
      a: 'We operate from Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007. We are open all 7 days a week from 08:00 AM to 10:00 PM.',
    },
    {
      q: 'How does the "Up to 20% Discount" offer work?',
      a: 'You receive up to 20% savings below MRP across genuine medicines, surgical dressings, vitamins, and healthcare products—whether ordered via our Delivery Bag, WhatsApp (7008269332), or picked up at the store.',
    },
    {
      q: 'What can I ask the Care & Product Consultant?',
      a: 'Our registered pharmacist and healthcare product consultant helps with before/after-food dosage timing, prescription verification, chronic monthly refill schedules, wound-care supplies, and BP/glucometer setup guidance—at zero consultation fee.',
    },
    {
      q: 'How do I place an order for free home delivery?',
      a: 'Add products directly to your Delivery Bag on this portal and submit your Bhubaneswar address, or message/call +91 7008269332 / +91 8455087117 on WhatsApp with your prescription or product list.',
    },
    {
      q: 'Can I browse and communicate in Odia or Hindi?',
      a: 'Yes! Switch between English, हिन्दी, and ଓଡ଼ିଆ anytime using the language selector in the footer, or talk with our Care Consultant in Odia, Hindi, or English.',
    },
  ];

  return (
    <section className="py-16 bg-[#150a05]/45 backdrop-blur-[2px] border-b border-amber-100/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Frequently Asked Questions
          </div>
          <h2 className="font-display text-3xl font-extrabold text-[#fbeee3] tracking-tight">
            Delivery, Products &amp; Consultant Guide
          </h2>
          <p className="text-sm text-amber-100/75">
            Everything you need to know about FREE home delivery, 20% savings, and pharmacist consultation at Rajendra Pharma Care.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#1d110a]/80 backdrop-blur-md rounded-2xl border border-amber-100/15 overflow-hidden shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <span className="font-display font-bold text-[#fbeee3] text-sm sm:text-base leading-snug">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-100/60 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-emerald-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-amber-100/80 leading-relaxed border-t border-amber-100/10">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
