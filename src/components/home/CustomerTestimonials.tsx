import React from 'react';
import { Star } from 'lucide-react';
import { PRODUCT_IMAGES } from '../../assets/productImages';

export const CustomerTestimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Priyabrata Mohanty',
      location: 'Saheed Nagar, Bhubaneswar',
      rating: 5,
      review:
        'Very helpful pharmacist consultant and up to 20% off on my parents\' monthly diabetes and BP refills. Free home delivery reached our doorstep without any extra fee.',
      service: 'Monthly Medicines · Free Home Delivery',
    },
    {
      name: 'Ananya Sahu',
      location: 'Satya Nagar, Bhubaneswar',
      rating: 5,
      review:
        'I sent our prescription list and sterile dressing requirement on WhatsApp. Rajendra Pharma Care verified everything quickly and delivered it free to our home within 25 minutes.',
      service: 'Surgical Supplies · Free Home Delivery',
    },
    {
      name: 'Bishnu Charan Jena',
      location: 'VSS Nagar, Bhubaneswar',
      rating: 5,
      review:
        'Bought an upper-arm BP monitor and glucose strips. Their care consultant explained the cuff setup patiently over call and delivered it free the same evening.',
      service: 'Care Consultant · Health Devices',
    },
  ];

  return (
    <section className="py-16 bg-[#150a05]/40 backdrop-blur-[2px] border-b border-amber-100/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Customer Feedback
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#fbeee3] tracking-tight">
              Trusted by Families in Saheed Nagar &amp; Bhubaneswar
            </h2>
            <p className="text-sm text-amber-100/75">
              Real feedback on our free doorstep home delivery, genuine stock, and pharmacist consultation.
            </p>
          </div>

          <div className="bg-[#1d110a]/80 backdrop-blur-md border border-amber-100/15 rounded-2xl p-3 flex items-center gap-3.5 w-full md:w-auto justify-center md:justify-start shrink-0">
            <div className="w-20 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-amber-100/20 bg-[#0d0704]">
              <img
                src={PRODUCT_IMAGES.familyWellness}
                alt="Happy families served in Bhubaneswar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="pr-2 min-w-0">
              <div className="font-display text-sm font-bold text-[#fbeee3]">4.9 / 5 Family Rating</div>
              <div className="text-xs text-emerald-400 font-medium">Saheed Nagar &amp; Bhubaneswar</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-[#1d110a]/80 backdrop-blur-md rounded-2xl p-6 border border-amber-100/15 flex flex-col justify-between space-y-5 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-amber-50/85 leading-relaxed">
                  &ldquo;{rev.review}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-amber-100/10 space-y-0.5 text-xs">
                <div className="font-bold text-[#fbeee3]">{rev.name}</div>
                <div className="text-amber-100/60">
                  {rev.location} · <span className="text-emerald-400 font-medium">{rev.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
