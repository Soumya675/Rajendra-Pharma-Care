import React from 'react';
import { Phone, MapPin, Clock, MessageCircle, Truck, Globe } from 'lucide-react';
import { LanguageCode } from '../../types';
import { RajendraLogo } from '../common/RajendraLogo';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  onOpenAiAssistant: () => void;
  onOpenWhatsAppOrder: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setCurrentTab,
  language,
  setLanguage,
  onOpenAiAssistant,
  onOpenWhatsAppOrder,
}) => {
  return (
    <footer className="bg-[#0d0704]/85 backdrop-blur-md text-amber-50/80 pt-14 pb-24 sm:pb-12 border-t border-amber-100/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10">
          {/* Column 1: Brand & Custom Logo */}
          <div className="space-y-4">
            <div>
              <RajendraLogo size="sm" variant="dark" />
              <div className="text-xs text-emerald-400 font-semibold mt-1.5">
                Medical &amp; Surgical Store · Saheed Nagar
              </div>
            </div>
            <p className="text-xs sm:text-sm text-amber-100/65 leading-relaxed">
              Genuine medicines, cold-chain insulin, surgical supplies, and home-care devices with FREE doorstep delivery across Bhubaneswar and direct WhatsApp ordering.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
              <Truck className="w-4 h-4 shrink-0" />
              <span>Free Home Delivery (₹0) · Up to 20% Off MRP</span>
            </div>
          </div>

          {/* Column 2: Customer Portal Links */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#fbeee3] uppercase tracking-wider mb-4">
              Customer Portal
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentTab('medicines')}
                  className="hover:text-[#f1b98a] transition-colors cursor-pointer"
                >
                  Medicines &amp; Care Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentTab('enquiry')}
                  className="hover:text-[#f1b98a] transition-colors cursor-pointer"
                >
                  All-Types Medicine Enquiry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentTab('consultant')}
                  className="hover:text-[#f1b98a] transition-colors cursor-pointer"
                >
                  Care &amp; Product Consultant
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentTab('locator')}
                  className="hover:text-[#f1b98a] transition-colors cursor-pointer"
                >
                  Free Home Delivery Zones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentTab('about')}
                  className="hover:text-[#f1b98a] transition-colors cursor-pointer"
                >
                  About Saheed Nagar Store
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAiAssistant}
                  className="text-emerald-400 hover:underline font-semibold cursor-pointer"
                >
                  Chat With Care Consultant
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Store Hours & Language */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold text-[#fbeee3] uppercase tracking-wider">
              Store Hours &amp; Language
            </h4>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm">
              <Clock className="w-4 h-4 text-[#f1b98a] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#fbeee3]">08:00 AM – 10:00 PM</div>
                <div className="text-amber-100/60 text-xs">Open All 7 Days (Mon – Sun)</div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-1.5 text-xs text-amber-100/60">
                <Globe className="w-3.5 h-3.5 text-[#f1b98a]" />
                <span>Language Preference</span>
              </div>
              <div className="inline-flex rounded-xl bg-white/10 p-1 gap-1 border border-amber-100/15">
                {(
                  [
                    { code: 'en', label: 'EN' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'or', label: 'ଓଡ଼ିଆ' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      language === item.code
                        ? 'bg-emerald-600 text-white'
                        : 'text-amber-100/75 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Column 4: Store Contact & WhatsApp Numbers */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#fbeee3] uppercase tracking-wider mb-4">
              WhatsApp &amp; Store Address
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f1b98a] shrink-0 mt-0.5" />
                <span>
                  Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f1b98a] shrink-0" />
                <div className="tabular-nums">
                  <a href="tel:7008269332" className="font-bold text-[#fbeee3] hover:text-emerald-300 block">
                    7008269332 (WhatsApp Orders)
                  </a>
                  <a href="tel:8455087117" className="font-bold text-[#fbeee3] hover:text-emerald-300 block">
                    8455087117 (Store Desk)
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-emerald-400">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <button
                  type="button"
                  onClick={onOpenWhatsAppOrder}
                  className="hover:underline font-semibold cursor-pointer text-left"
                >
                  WhatsApp Order (7008269332)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-100/15 pt-6 text-xs text-amber-100/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:pr-44 lg:pr-48">
          <span>
            © 2026 RAJENDRA PHARMA CARE · Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar 751007
          </span>
          <span className="text-amber-100/45">
            Valid prescriptions required for Schedule H / H1 medications.
          </span>
        </div>
      </div>
    </footer>
  );
};
