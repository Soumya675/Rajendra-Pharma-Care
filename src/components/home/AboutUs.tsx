import React from 'react';
import {
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Truck,
  MessageCircle,
  MessageSquareHeart,
} from 'lucide-react';
import { PRODUCT_IMAGES } from '../../assets/productImages';

interface AboutUsProps {
  onOpenWhatsAppOrder?: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onOpenWhatsAppOrder }) => {
  return (
    <div className="py-12 bg-[#150a05]/40 backdrop-blur-[2px] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Header + Official Emblem */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Single Dedicated Pharmacy &amp; Free Delivery Hub
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#fbeee3] tracking-tight">
              About RAJENDRA PHARMA CARE
            </h1>
            <p className="text-base text-[#f1b98a] font-medium">
              Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007
            </p>
            <p className="text-sm text-amber-100/80 leading-relaxed">
              A trusted neighborhood medical, surgical, and healthcare essentials store in Saheed Nagar built around direct WhatsApp ordering, <strong className="text-[#fbeee3]">FREE doorstep home delivery</strong> across Bhubaneswar, and <strong className="text-[#fbeee3]">registered pharmacist consultation</strong> on every medicine and home-care product.
            </p>
          </div>

          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border border-amber-100/20 bg-white p-3 shrink-0 shadow-xl mx-auto md:mx-0">
            <img
              src={PRODUCT_IMAGES.emblem}
              alt="Rajendra Pharma Care Brand Emblem"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Free Delivery + Discount Banner */}
        <div className="bg-[#0d0704]/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 text-[#fbeee3] border border-amber-100/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              ₹0 Delivery Charge · Up to 20% Off MRP
            </div>
            <h2 className="font-display text-2xl font-bold text-[#fbeee3]">
              Genuine Medicines Delivered Free to Your Doorstep
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
              Order regular monthly prescriptions, surgical dressings, cold-chain insulin, or digital BP/glucose monitors directly on WhatsApp and save up to 20% with zero delivery fee.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:8455087117"
              className="bg-[#f6ece2] hover:bg-white text-[#1d110a] font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>Call 8455087117</span>
            </a>
            <button
              type="button"
              onClick={onOpenWhatsAppOrder}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Order (7008269332)</span>
            </button>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1d110a]/80 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-amber-100/15 space-y-3 shadow-lg">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#fbeee3]">Free Home Delivery</h3>
            <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
              Zero doorstep delivery charges on medicines, surgical essentials, and wellness products across Saheed Nagar and Bhubaneswar localities.
            </p>
          </div>

          <div className="bg-[#1d110a]/80 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-amber-100/15 space-y-3 shadow-lg">
            <div className="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-400/25 flex items-center justify-center">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#fbeee3]">Care &amp; Product Consultant</h3>
            <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
              Every order is reviewed by a trained pharmacist who advises clearly on dosage timings, storage, and home healthcare device setup.
            </p>
          </div>

          <div className="bg-[#1d110a]/80 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-amber-100/15 space-y-3 shadow-lg">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-[#f1b98a] border border-amber-400/25 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#fbeee3]">100% Genuine Stock</h3>
            <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
              Strict batch and expiry checks with temperature-controlled inventory at our single physical pharmacy in Saheed Nagar.
            </p>
          </div>
        </div>

        {/* Store Verification & Official Board */}
        <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-amber-100/15 space-y-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-100/15 pb-5">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Verified Single Storefront
              </span>
              <h3 className="font-display text-2xl font-bold text-[#fbeee3] mt-1">
                Plot No-216, Street Number 6, E-Block, Saheed Nagar
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#fbeee3] bg-white/10 border border-amber-100/15 px-3.5 py-2 rounded-xl w-fit max-w-full">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>08:00 AM – 10:00 PM · Monday to Sunday</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-black/30 border border-amber-100/15 space-y-1.5">
                <div className="flex items-center gap-2 text-[#fbeee3] font-bold text-base">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Official Store Address</span>
                </div>
                <p className="text-amber-50 font-semibold">
                  Plot No-216, Street Number 6, E-Block, Saheed Nagar
                </p>
                <p className="text-amber-100/70">Bhubaneswar, Odisha - 751007</p>
                <p className="text-emerald-400 font-semibold pt-1">
                  Phones / WhatsApp: 8455087117 / 7008269332
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-display font-bold text-[#fbeee3] text-sm">Our Store Commitments:</h4>
                <div className="space-y-2 text-amber-100/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Free Home Delivery (₹0 charge) across Bhubaneswar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Direct WhatsApp order &amp; prescription enquiry support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Up to 20% discount on genuine medicines and surgical kits</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold text-amber-100/60 uppercase tracking-wider block">
                Official Store Board
              </span>
              <div className="rounded-2xl overflow-hidden border border-amber-100/20 bg-black">
                <img
                  src="/assets/aistudio/image_f766025b.png"
                  alt="Rajendra Pharma Care Store Board - Saheed Nagar Bhubaneswar"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover max-h-80 object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
