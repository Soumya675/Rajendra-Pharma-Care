import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Navigation,
  Clock,
  Building2,
  ExternalLink,
  LocateFixed,
  CheckCircle2,
  Truck,
  MessageCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { LanguageCode } from '../../types';
import { db } from '../../services/db';

interface PharmacyClinicLocatorProps {
  language: LanguageCode;
  onBrowseProducts?: () => void;
  onOpenConsultant?: () => void;
  onOpenWhatsAppOrder?: () => void;
}

function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1));
}

const FREE_DELIVERY_ZONES = [
  {
    zone: 'Saheed Nagar & Immediate Vicinity',
    eta: '20 – 35 mins',
    areas: 'E-Block, Street No. 6, Rupali Square, Vani Vihar, Maharishi College Road',
  },
  {
    zone: 'Central Bhubaneswar Corridor',
    eta: '35 – 55 mins',
    areas: 'Satya Nagar, Acharya Vihar, Bapuji Nagar, Unit 4, Unit 9, Ashok Nagar',
  },
  {
    zone: 'East & North Bhubaneswar',
    eta: '45 – 75 mins',
    areas: 'VSS Nagar, Rasulgarh, Mancheswar, Jayadev Vihar, Nayapalli',
  },
  {
    zone: 'Extended City Delivery',
    eta: 'Same-Day Dispatch',
    areas: 'Patia, Chandrasekharpur, Khandagiri, Old Town (confirm via WhatsApp)',
  },
];

export const PharmacyClinicLocator: React.FC<PharmacyClinicLocatorProps> = ({
  onBrowseProducts,
  onOpenConsultant,
  onOpenWhatsAppOrder,
}) => {
  const [activeTab, setActiveTab] = useState<'delivery' | 'store'>('delivery');
  const [isLocating, setIsLocating] = useState(false);
  const [calculatedDistance, setCalculatedDistance] = useState<number | null>(null);

  const mainStore = db.getPharmacies()[0];
  const storeCoords = mainStore?.coordinates || { lat: 20.2961, lng: 85.8456 };

  const requestUserLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const dist = calculateDistanceKm(
          pos.coords.latitude,
          pos.coords.longitude,
          storeCoords.lat,
          storeCoords.lng
        );
        setCalculatedDistance(dist);
        setIsLocating(false);
      },
      () => {
        setCalculatedDistance(0);
        setIsLocating(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    setCalculatedDistance(0);
  }, []);

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${storeCoords.lat},${storeCoords.lng}&destination_place_id=Rajendra+Pharma+Care+Saheed+Nagar+Bhubaneswar`;

  return (
    <div className="py-10 bg-[#150a05]/40 backdrop-blur-[2px] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-100/15 pb-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
              ₹0 Delivery Charge · Plot No-216, St. No. 6, E-Block, Saheed Nagar, Bhubaneswar
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#fbeee3] tracking-tight">
              Free Home Delivery &amp; Store Location
            </h1>
            <p className="text-sm text-amber-100/75 mt-1 max-w-2xl">
              Every medicine, surgical supply, and healthcare product order ships free from our Saheed Nagar pharmacy across Bhubaneswar—open all 7 days from 08:00 AM to 10:00 PM.
            </p>
          </div>

          <button
            type="button"
            onClick={requestUserLocation}
            disabled={isLocating}
            className="flex items-center gap-2 bg-[#1d110a]/80 hover:bg-[#1d110a] border border-amber-100/20 text-[#fbeee3] text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer shrink-0 transition-colors"
          >
            <LocateFixed className={`w-4 h-4 text-emerald-400 ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? 'Detecting GPS...' : 'Measure Distance From Me'}</span>
          </button>
        </div>

        {/* Highlight Banner */}
        <div className="bg-[#0d0704]/90 backdrop-blur-md text-[#fbeee3] rounded-3xl p-6 sm:p-8 border border-amber-100/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Free Doorstep Delivery + Up to 20% Off MRP
            </div>
            <h2 className="font-display text-2xl font-bold text-[#fbeee3]">
              Dispatched Directly From Our Saheed Nagar Store
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
              No minimum delivery surcharge—zero delivery fee on medicines, chronic care refills, surgical dressings, and health devices. Pay via Cash on Delivery or UPI at your doorstep.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenWhatsAppOrder}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp (7008269332)</span>
            </button>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-[#fbeee3] font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors"
            >
              <Navigation className="w-4 h-4 text-emerald-300" />
              <span>Google Maps Directions</span>
            </a>
          </div>
        </div>

        {/* Clean 2-Tab Switcher */}
        <div className="grid grid-cols-1 sm:inline-flex p-1 bg-[#1d110a]/80 backdrop-blur-md border border-amber-100/15 rounded-2xl w-full sm:w-fit gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('delivery')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center sm:justify-start gap-2 ${
              activeTab === 'delivery'
                ? 'bg-[#f6ece2] text-[#1d110a] shadow-xs'
                : 'text-amber-100/75 hover:text-white'
            }`}
          >
            <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Free Home Delivery Coverage</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('store')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center sm:justify-start gap-2 ${
              activeTab === 'store'
                ? 'bg-[#f6ece2] text-[#1d110a] shadow-xs'
                : 'text-amber-100/75 hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Store Location &amp; Timings</span>
          </button>
        </div>

        {/* Main 12-Col Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            {activeTab === 'delivery' && (
              <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-amber-100/15 space-y-6 shadow-xl">
                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Doorstep Service · ₹0 Delivery Fee
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#fbeee3]">
                    Free Home Delivery Zones Across Bhubaneswar
                  </h2>
                  <p className="text-xs sm:text-sm text-amber-100/75">
                    Orders placed via our Delivery Bag, WhatsApp (7008269332), or store phone (8455087117) are packed by our registered pharmacist and delivered free to your home.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {FREE_DELIVERY_ZONES.map((item) => (
                    <div
                      key={item.zone}
                      className="p-4 rounded-2xl bg-black/30 border border-amber-100/15 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <h3 className="font-display font-bold text-sm text-[#fbeee3]">{item.zone}</h3>
                        <span className="text-[11px] font-bold text-emerald-400 whitespace-nowrap tabular-nums">
                          {item.eta}
                        </span>
                      </div>
                      <p className="text-xs text-amber-100/70 leading-relaxed">{item.areas}</p>
                      <div className="text-[11px] font-semibold text-[#f1b98a]">
                        Delivery Charge: ₹0 (FREE)
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-emerald-950/60 border border-emerald-400/25 rounded-2xl p-4 space-y-2 text-xs text-amber-100/85">
                  <div className="font-bold text-[#fbeee3]">What Can You Order for Free Home Delivery?</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Monthly diabetes, BP &amp; cardiac refills</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Fever, cough syrups &amp; OTC essentials</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Surgical cotton, gauze &amp; dressings</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>BP monitors, glucometers &amp; strips</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  {onBrowseProducts && (
                    <button
                      type="button"
                      onClick={onBrowseProducts}
                      className="bg-[#f6ece2] hover:bg-white text-[#1d110a] text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer transition-colors"
                    >
                      Browse Products &amp; Add to Bag
                    </button>
                  )}
                  {onOpenConsultant && (
                    <button
                      type="button"
                      onClick={onOpenConsultant}
                      className="bg-white/10 hover:bg-white/20 text-[#fbeee3] border border-amber-100/20 text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer transition-colors"
                    >
                      Ask Care Consultant
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'store' && (
              <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-amber-100/15 space-y-6 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-amber-100/15">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Medical &amp; Surgical Store · Saheed Nagar
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#fbeee3] mt-1">
                      RAJENDRA PHARMA CARE
                    </h2>
                    <p className="text-xs text-amber-100/65 mt-0.5">
                      Genuine medicines, healthcare products &amp; pharmacist guidance
                    </p>
                  </div>

                  {calculatedDistance !== null && (
                    <div className="bg-black/35 border border-amber-100/15 rounded-xl px-4 py-2.5 text-left sm:text-right shrink-0 w-fit">
                      <span className="text-[10px] font-bold text-amber-100/60 uppercase tracking-wider block">
                        Distance
                      </span>
                      <span className="text-lg font-extrabold text-[#fbeee3] tabular-nums">
                        {calculatedDistance} km
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="bg-black/30 rounded-2xl p-4 border border-amber-100/15 space-y-1">
                    <span className="text-[#f1b98a] font-bold uppercase text-[10px] tracking-wider block">
                      Store Address
                    </span>
                    <p className="font-bold text-[#fbeee3]">Plot No-216, Street Number 6, E-Block</p>
                    <p className="text-amber-100/75">Saheed Nagar, Bhubaneswar, Odisha 751007</p>
                  </div>

                  <div className="bg-black/30 rounded-2xl p-4 border border-amber-100/15 space-y-1">
                    <span className="text-[#f1b98a] font-bold uppercase text-[10px] tracking-wider block">
                      Operating Hours
                    </span>
                    <p className="font-bold text-[#fbeee3]">08:00 AM – 10:00 PM</p>
                    <p className="text-emerald-400 font-semibold">Open Monday to Sunday (All 7 Days)</p>
                  </div>

                  <div className="bg-black/30 rounded-2xl p-4 border border-amber-100/15 space-y-1">
                    <span className="text-[#f1b98a] font-bold uppercase text-[10px] tracking-wider block">
                      Direct Helplines
                    </span>
                    <p className="font-bold text-[#fbeee3] tabular-nums">8455087117 / 7008269332</p>
                    <p className="text-emerald-400 font-semibold text-xs">Calls &amp; WhatsApp Orders</p>
                  </div>

                  <div className="bg-black/30 rounded-2xl p-4 border border-amber-100/15 space-y-1">
                    <span className="text-[#f1b98a] font-bold uppercase text-[10px] tracking-wider block">
                      Customer Benefit
                    </span>
                    <p className="font-bold text-emerald-400">FREE Home Delivery (₹0)</p>
                    <p className="text-amber-100/75 text-xs">Plus up to 20% discount on MRP</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-amber-100/15">
                  <a
                    href="tel:8455087117"
                    className="bg-[#f6ece2] hover:bg-white text-[#1d110a] font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-700" />
                    <span>Call Store (8455087117)</span>
                  </a>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 hover:bg-white/20 text-[#fbeee3] border border-amber-100/20 font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition-colors"
                  >
                    <Navigation className="w-4 h-4 text-emerald-400" />
                    <span>Get Google Maps Directions</span>
                  </a>
                </div>
              </div>
            )}

            {/* Official Store Board */}
            <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-amber-100/15 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#fbeee3]">
                  <ImageIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Official Store Board — Saheed Nagar, Bhubaneswar</span>
                </div>
                <span className="text-amber-100/60">Single Verified Location</span>
              </div>
              <div className="rounded-2xl overflow-hidden border border-amber-100/20 bg-black">
                <img
                  src="/assets/aistudio/image_f766025b.png"
                  alt="Rajendra Pharma Care Store Board"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover max-h-72 object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Map Pin Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-5 border border-amber-100/15 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h3 className="font-display font-bold text-[#fbeee3] text-sm">Saheed Nagar Dispatch Hub</h3>
                </div>
                <span className="text-[11px] font-medium text-amber-100/60">Pin 751007</span>
              </div>

              <div className="relative w-full min-h-[18rem] bg-[#0d0704] rounded-2xl overflow-hidden p-4 sm:p-5 border border-amber-100/15 flex flex-col justify-between gap-4">
                <div className="flex flex-wrap justify-between gap-2 text-[11px] text-amber-100/70 font-mono">
                  <span>20.2961° N · 85.8456° E</span>
                  <span className="text-emerald-400 font-semibold font-sans">Free Delivery Origin</span>
                </div>

                <div className="flex flex-col items-center justify-center text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <p className="text-[#fbeee3] font-display font-bold text-sm">RAJENDRA PHARMA CARE</p>
                  <p className="text-amber-100/75 text-xs">
                    Plot No-216, Street Number 6, E-Block, Saheed Nagar
                  </p>
                  <p className="text-emerald-400 text-[11px] font-semibold">
                    08:00 AM – 10:00 PM · Open All 7 Days
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-amber-100/80 text-[11px] tabular-nums">
                    {calculatedDistance !== null ? `${calculatedDistance} km from reference` : 'Saheed Nagar, Bhubaneswar'}
                  </span>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3 py-1.5 rounded-lg inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/30 border border-amber-100/15 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-amber-100/70">WhatsApp Orders</span>
                  <a href="tel:7008269332" className="font-bold text-[#fbeee3] tabular-nums">
                    7008269332
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-amber-100/70">Store Call Helpline</span>
                  <a href="tel:8455087117" className="font-bold text-[#fbeee3] tabular-nums">
                    8455087117
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-100/10">
                  <span className="text-amber-100/70 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Hours
                  </span>
                  <span className="font-semibold text-[#fbeee3]">08:00 AM – 10:00 PM Daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
