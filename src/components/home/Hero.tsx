import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  Phone,
  MessageCircle,
  Image as ImageIcon,
  X,
  Truck,
} from 'lucide-react';
import { LanguageCode } from '../../types';
import { translations } from '../../translations';
import { api } from '../../services/api';
import { PRODUCT_IMAGES } from '../../assets/productImages';

interface HeroProps {
  setCurrentTab: (tab: string) => void;
  language: LanguageCode;
  onOpenAiAssistant: () => void;
  onOpenWhatsAppOrder: () => void;
  onSearchQuerySubmit?: (query: string, searchResult?: unknown) => void;
}

export const Hero: React.FC<HeroProps> = ({
  setCurrentTab,
  language,
  onOpenWhatsAppOrder,
  onSearchQuerySubmit,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showPamphletModal, setShowPamphletModal] = useState(false);
  const t = translations[language];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const result = await api.aiSmartSearch(searchQuery);
      if (onSearchQuerySubmit) {
        onSearchQuerySubmit(searchQuery, result);
      }
      if (result.intent === 'consult_pharmacist' || result.consultationTopic) {
        setCurrentTab('consultant');
      } else if (result.intent === 'free_delivery_zone') {
        setCurrentTab('locator');
      } else {
        setCurrentTab('medicines');
      }
    } catch {
      setCurrentTab('medicines');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section className="bg-transparent border-b border-amber-100/10 pt-10 pb-14 lg:pt-14 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-7 min-w-0">
            <div className="space-y-4 sm:space-y-5">
              <div className="text-xs font-semibold text-[#f1b98a] tracking-wide drop-shadow-xs leading-relaxed">
                Saheed Nagar, Bhubaneswar · Plot No-216, St. No. 6, E-Block · Open 08:00 AM – 10:00 PM
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#fbeee3] tracking-tight leading-[1.12] drop-shadow-md">
                {t.hero.title}
              </h1>

              <p className="text-sm sm:text-base text-amber-50/85 max-w-2xl leading-relaxed drop-shadow-xs">
                {t.hero.description}
              </p>
            </div>

            {/* Frosted Glass Search */}
            <form onSubmit={handleSearch} className="max-w-2xl w-full">
              <div className="flex items-center bg-[#1d110a]/80 backdrop-blur-md rounded-2xl p-1.5 border border-amber-100/20 focus-within:border-[#f1b98a] focus-within:ring-2 focus-within:ring-[#f1b98a]/20 transition-all shadow-lg">
                <Search className="w-5 h-5 text-amber-100/60 ml-2.5 sm:ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full min-w-0 px-2.5 sm:px-3 py-2.5 text-xs sm:text-sm bg-transparent text-[#fbeee3] placeholder-amber-100/45 focus:outline-hidden"
                />
                <button
                  type="submit"
                  disabled={isSearching}
                  className="bg-[#f6ece2] hover:bg-white text-[#1d110a] font-semibold px-3.5 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm shrink-0 cursor-pointer transition-colors"
                >
                  {isSearching ? 'Searching...' : t.hero.searchBtn}
                </button>
              </div>
            </form>

            {/* Primary Actions & Direct WhatsApp Ordering */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenWhatsAppOrder}
                  className="w-full sm:w-auto justify-center bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors shadow-lg"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Order (7008269332)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentTab('enquiry')}
                  className="flex-1 sm:flex-none justify-center bg-[#f6ece2] hover:bg-white text-[#1d110a] font-semibold px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors shadow-lg"
                >
                  <span>All Medicine Enquiries</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentTab('medicines')}
                  className="flex-1 sm:flex-none justify-center bg-[#1d110a]/75 hover:bg-[#1d110a]/95 backdrop-blur-md text-[#fbeee3] border border-amber-100/20 font-semibold px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm cursor-pointer transition-colors"
                >
                  {t.hero.ctaProducts}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-amber-100/75 pt-1">
                <a
                  href="tel:7008269332"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#fbeee3] hover:text-emerald-300 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Orders: 7008269332 · Store Call: 8455087117</span>
                </a>
                <button
                  type="button"
                  onClick={() => setCurrentTab('consultant')}
                  className="font-semibold text-[#f1b98a] hover:underline cursor-pointer"
                >
                  Ask a Care Consultant
                </button>
              </div>
            </div>

            {/* Modern Health Photography Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-[#1d110a]/75 backdrop-blur-md border border-amber-100/15 rounded-2xl p-3 flex items-center gap-3.5">
                <div className="w-20 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-amber-100/20 bg-[#0d0704]">
                  <img
                    src={PRODUCT_IMAGES.pharmacistChecks}
                    alt="Clinical pharmacist lab verification"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#fbeee3]">Verified Pharmacist Care</div>
                  <p className="text-[11px] text-amber-100/70 leading-snug mt-0.5">
                    Batch-checked prescriptions, cold-chain insulin &amp; dosage guidance
                  </p>
                </div>
              </div>

              <div className="bg-[#1d110a]/75 backdrop-blur-md border border-amber-100/15 rounded-2xl p-3 flex items-center gap-3.5">
                <div className="w-20 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-amber-100/20 bg-[#0d0704]">
                  <img
                    src={PRODUCT_IMAGES.familyWellness}
                    alt="Family wellness and senior citizen monthly care"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#fbeee3]">Family &amp; Senior Wellness</div>
                  <p className="text-[11px] text-amber-100/70 leading-snug mt-0.5">
                    Monthly refills delivered free to Saheed Nagar &amp; Bhubaneswar homes
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Full-height Visual Frame */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[320px] lg:min-h-[440px] flex flex-col justify-end rounded-2xl overflow-hidden border border-amber-100/20 bg-[#1d110a]/80 shadow-2xl">
              <img
                src={PRODUCT_IMAGES.heroDelivery}
                alt="Free Home Delivery of genuine medicines and healthcare products from Rajendra Pharma Care"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0704]/95 via-[#150a05]/50 to-transparent" />
              <div className="relative z-10 mt-auto p-5 sm:p-6 pt-32 sm:pt-40 text-[#fbeee3] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <Truck className="w-4 h-4 shrink-0" />
                  <span>₹0 Delivery Charge · Saheed Nagar &amp; Bhubaneswar</span>
                </div>
                <p className="font-display font-bold text-base sm:text-lg leading-snug">
                  Safe, fast doorstep delivery of all medicines, surgical kits &amp; wellness essentials
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowPamphletModal(true)}
                    className="bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white text-xs font-semibold px-3.5 py-2 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors border border-white/15"
                  >
                    <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Official Store Board &amp; Crest</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentTab('locator')}
                    className="text-xs font-semibold text-[#f1b98a] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Check Free Delivery Areas
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Frosted Metric Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-[#1d110a]/75 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-amber-100/15 shadow-lg">
          <div className="space-y-1 min-w-0">
            <div className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-emerald-400 tabular-nums">
              Free · ₹0
            </div>
            <div className="text-xs sm:text-sm text-amber-100/75 font-medium">
              Home Delivery Charge
            </div>
          </div>
          <div className="space-y-1 min-w-0 md:border-l md:border-amber-100/15 md:pl-6">
            <div className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#fbeee3] tabular-nums">
              Up to 20%
            </div>
            <div className="text-xs sm:text-sm text-amber-100/75 font-medium">
              Everyday Savings on MRP
            </div>
          </div>
          <div className="space-y-1 min-w-0 md:border-l md:border-amber-100/15 md:pl-6">
            <div className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#f1b98a] tabular-nums">
              8 AM – 10 PM
            </div>
            <div className="text-xs sm:text-sm text-amber-100/75 font-medium">
              Open All 7 Days a Week
            </div>
          </div>
          <div className="space-y-1 min-w-0 md:border-l md:border-amber-100/15 md:pl-6">
            <div className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#fbeee3] tabular-nums">
              10 Types
            </div>
            <div className="text-xs sm:text-sm text-amber-100/75 font-medium">
              Direct WhatsApp Enquiries
            </div>
          </div>
        </div>
      </div>

      {/* Store Pamphlet & Brand Crest Modal */}
      {showPamphletModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
          <div className="bg-white text-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3 z-10">
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">RAJENDRA PHARMA CARE</h3>
                <p className="text-xs text-slate-500">
                  Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPamphletModal(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-3">
                  <img
                    src={PRODUCT_IMAGES.emblem}
                    alt="Rajendra Pharma Care Official Emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain aspect-square"
                  />
                </div>
                <div className="sm:col-span-2 rounded-2xl overflow-hidden border border-slate-200 bg-slate-950">
                  <img
                    src="/assets/aistudio/image_f766025b.png"
                    alt="Rajendra Pharma Care Store Board - Saheed Nagar Bhubaneswar"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <strong className="text-slate-900">Store Timings:</strong> 08:00 AM – 10:00 PM (All 7 Days)
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a href="tel:7008269332" className="font-bold text-emerald-700 hover:underline">
                    Call 7008269332
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPamphletModal(false);
                      onOpenWhatsAppOrder();
                    }}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-3.5 py-2 rounded-lg cursor-pointer"
                  >
                    WhatsApp Order (7008269332)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
