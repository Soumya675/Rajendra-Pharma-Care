import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Sparkles } from 'lucide-react';
import { LanguageCode } from '../../types';
import { translations } from '../../translations';
import { RajendraLogo } from '../common/RajendraLogo';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: LanguageCode;
  bagCount: number;
  onOpenBag: () => void;
  onOpenAiAssistant: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  language,
  bagCount,
  onOpenBag,
  onOpenAiAssistant,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'medicines', label: t.nav.products },
    { id: 'enquiry', label: t.nav.enquiry },
    { id: 'consultant', label: t.nav.consultant },
    { id: 'locator', label: t.nav.freeDelivery },
  ];

  const handleNav = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#150a05]/80 backdrop-blur-md border-b border-amber-100/15">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 xl:gap-8">
        {/* Zone 1: Custom Rajendra Logo + Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#f1b98a] rounded-lg min-w-0"
          aria-label="Rajendra Pharma Care Home"
        >
          <RajendraLogo size="md" variant="dark" />
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-5 text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#fbeee3] font-semibold'
                    : 'text-[#fbeee3]/75 hover:text-[#fbeee3]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#f1b98a]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-4 py-2 rounded-xl flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              <span className="hidden sm:inline">Delivery </span>Bag ({bagCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#fbeee3] hover:bg-white/10 cursor-pointer shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-amber-100/15 bg-[#150a05]/95 backdrop-blur-lg px-4 py-4 space-y-2 shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                currentTab === item.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  : 'text-[#fbeee3]/85 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              currentTab === 'about'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                : 'text-[#fbeee3]/85 hover:bg-white/10'
            }`}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAiAssistant();
            }}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1d110a] bg-[#f6ece2] hover:bg-white flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>{t.aiAssistant.title}</span>
          </button>
        </div>
      )}
    </header>
  );
};
