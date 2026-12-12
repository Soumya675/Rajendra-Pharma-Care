import React from 'react';
import { ShieldCheck, Clock, Percent, Truck, MessageSquareHeart, PackageCheck } from 'lucide-react';
import { PRODUCT_IMAGES } from '../../assets/productImages';

export const WhyChooseUs: React.FC = () => {
  const healthVisuals = [
    {
      title: 'Clinical Pharmacist Checks',
      caption: 'Every Rx verified for strength & batch expiry',
      image: PRODUCT_IMAGES.pharmacistChecks,
    },
    {
      title: 'Family & Senior Wellness',
      caption: 'Trusted monthly refills across Bhubaneswar',
      image: PRODUCT_IMAGES.familyWellness,
    },
    {
      title: 'Precision Home Care',
      caption: 'Cold-chain insulin & sterile surgical supplies',
      image: PRODUCT_IMAGES.precisionHomeCare,
    },
    {
      title: 'Daily Health Monitoring',
      caption: 'Digital BP monitors, glucometers & strips',
      image: PRODUCT_IMAGES.healthMonitoring,
    },
  ];

  const points = [
    {
      title: 'FREE Home Delivery (₹0 Charge)',
      desc: 'Zero delivery fee on medicines, surgical supplies, and healthcare products across Saheed Nagar and Bhubaneswar.',
      icon: Truck,
      color: 'text-emerald-300 bg-emerald-500/15 border border-emerald-400/25',
    },
    {
      title: 'Up to 20% Everyday Savings',
      desc: 'Transparent savings below MRP on genuine prescription refills, vitamins, surgical kits, and wellness devices.',
      icon: Percent,
      color: 'text-rose-300 bg-rose-500/15 border border-rose-400/25',
    },
    {
      title: 'Registered Pharmacist Consultant',
      desc: 'One-on-one pharmacist support for prescription dosage timing, product compatibility, and home-care device setup.',
      icon: MessageSquareHeart,
      color: 'text-sky-300 bg-sky-500/15 border border-sky-400/25',
    },
    {
      title: '100% Batch-Verified Medicines',
      desc: 'Procured directly from authorized pharmaceutical stockists with proper storage temperature and expiry verification.',
      icon: ShieldCheck,
      color: 'text-indigo-300 bg-indigo-500/15 border border-indigo-400/25',
    },
    {
      title: 'Open All 7 Days (8 AM – 10 PM)',
      desc: 'Consistent daily access from our Saheed Nagar pharmacy at Plot No-216, Street Number 6, E-Block, Bhubaneswar.',
      icon: Clock,
      color: 'text-amber-300 bg-amber-500/15 border border-amber-400/25',
    },
    {
      title: 'All Medical & Surgical Essentials',
      desc: 'Complete family inventory covering chronic care, fever & cough syrups, sterile dressings, glucometers, and BP monitors.',
      icon: PackageCheck,
      color: 'text-teal-300 bg-teal-500/15 border border-teal-400/25',
    },
  ];

  return (
    <section className="py-16 bg-[#150a05]/40 backdrop-blur-[2px] border-b border-amber-100/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Our Promise to Bhubaneswar Families
          </div>
          <h2 className="font-display text-3xl font-extrabold text-[#fbeee3] tracking-tight">
            Why Choose RAJENDRA PHARMA CARE?
          </h2>
          <p className="text-sm text-amber-100/75">
            Dedicated storefront care, pharmacist guidance, and complimentary doorstep home delivery.
          </p>
        </div>

        {/* Modern Health Photography Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {healthVisuals.map((item) => (
            <div
              key={item.title}
              className="group bg-[#1d110a]/80 backdrop-blur-md rounded-2xl border border-amber-100/15 overflow-hidden hover:border-amber-100/35 transition-colors shadow-lg flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0d0704]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-1 flex-1">
                <h3 className="font-display font-bold text-sm text-[#fbeee3]">{item.title}</h3>
                <p className="text-xs text-amber-100/70 leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-[#1d110a]/80 backdrop-blur-md rounded-2xl p-6 border border-amber-100/15 flex items-start gap-4 shadow-md"
              >
                <div className={`w-11 h-11 rounded-xl ${p.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-[#fbeee3] text-sm leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs text-amber-100/70 mt-1.5 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
