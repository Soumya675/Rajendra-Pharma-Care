import React from 'react';
import { ShoppingBag, ClipboardCheck, Truck, ArrowRight } from 'lucide-react';
import { PRODUCT_IMAGES } from '../../assets/productImages';

interface HowItWorksProps {
  onBrowseProducts: () => void;
  onOpenConsultant: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({
  onBrowseProducts,
  onOpenConsultant,
}) => {
  const steps = [
    {
      num: '01',
      title: 'Pick Products or Share Prescription',
      desc: 'Add medicines, surgical kits, or healthcare devices to your Delivery Bag, or ask our Care Consultant to build your refill list.',
      icon: ShoppingBag,
      color: 'bg-sky-500/15 text-sky-300 border border-sky-400/25',
      image: PRODUCT_IMAGES.tablets,
    },
    {
      num: '02',
      title: 'Pharmacist Verification & 20% Off',
      desc: 'Our registered pharmacist at Saheed Nagar checks valid prescriptions, expiry batches, and applies up to 20% discount on MRP.',
      icon: ClipboardCheck,
      color: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25',
      image: PRODUCT_IMAGES.surgicalKit,
    },
    {
      num: '03',
      title: 'FREE Doorstep Home Delivery (₹0)',
      desc: 'Receive your sealed order at your Bhubaneswar doorstep with zero delivery charges—pay easily via Cash on Delivery or UPI.',
      icon: Truck,
      color: 'bg-amber-500/15 text-[#f1b98a] border border-amber-400/25',
      image: PRODUCT_IMAGES.heroDelivery,
    },
  ];

  return (
    <section className="py-16 bg-[#150a05]/45 backdrop-blur-[2px] border-b border-amber-100/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Simple 3-Step Home Delivery
          </div>
          <h2 className="font-display text-3xl font-extrabold text-[#fbeee3] tracking-tight">
            How Free Home Delivery Works
          </h2>
          <p className="text-sm text-amber-100/75">
            Designed for seniors and families across Saheed Nagar and Bhubaneswar—fast, reliable, and always ₹0 delivery fee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="bg-[#1d110a]/80 backdrop-blur-md rounded-2xl border border-amber-100/15 overflow-hidden flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="h-36 bg-[#0d0704] overflow-hidden relative">
                    <img
                      src={st.image}
                      alt={st.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d110a] via-transparent to-transparent" />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-11 h-11 rounded-xl ${st.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display text-2xl font-extrabold text-amber-100/25 tabular-nums">
                        {st.num}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-[#fbeee3] text-lg">{st.title}</h3>
                    <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 text-xs font-semibold text-emerald-400">
                  Step {idx + 1} of 3
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBrowseProducts}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors shadow-lg"
          >
            <span>Order Medicines with Free Delivery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenConsultant}
            className="bg-[#f6ece2] hover:bg-white text-[#1d110a] font-semibold text-sm px-6 py-3 rounded-xl cursor-pointer transition-colors shadow-lg"
          >
            Ask a Care Consultant
          </button>
        </div>
      </div>
    </section>
  );
};
