import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AnimatedHealthBackdrop } from './components/layout/AnimatedHealthBackdrop';
import { Hero } from './components/home/Hero';
import { FeaturedProductsShowcase } from './components/home/FeaturedProductsShowcase';
import { AllMedicineEnquirySection } from './components/medicines/AllMedicineEnquirySection';
import { HowItWorks } from './components/home/HowItWorks';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { CustomerTestimonials } from './components/home/CustomerTestimonials';
import { FaqSection } from './components/home/FaqSection';
import { AboutUs } from './components/home/AboutUs';

import { PharmacyClinicLocator } from './components/locator/PharmacyClinicLocator';
import { MedicineCatalog } from './components/medicines/MedicineCatalog';
import { DeliveryBagDrawer } from './components/medicines/DeliveryBagDrawer';
import { WhatsAppQuickOrderModal } from './components/medicines/WhatsAppQuickOrderModal';
import { ConsultantSection } from './components/consultant/ConsultantSection';
import { RajendraAiAssistant } from './components/ai/RajendraAiAssistant';

import { DeliveryBagItem, LanguageCode, MedicineProduct } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<DeliveryBagItem[]>([]);
  const [quickOrderModal, setQuickOrderModal] = useState<{
    isOpen: boolean;
    product: MedicineProduct | null;
  }>({ isOpen: false, product: null });

  const handleOpenWhatsAppOrder = (product: MedicineProduct | null = null) => {
    setQuickOrderModal({ isOpen: true, product });
  };

  const handleAddToBag = (product: MedicineProduct) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsBagOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#150a05] text-[#fbeee3] flex flex-col selection:bg-amber-200 selection:text-[#150a05]">
      {/* Fixed 3D Animated Cracking DNA Helix Backdrop running behind the entire website */}
      <AnimatedHealthBackdrop />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Header */}
        <Header
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          language={language}
          bagCount={totalBagCount}
          onOpenBag={() => setIsBagOpen(true)}
          onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        />

        {/* User Storefront Views */}
        <main className="flex-1">
          {currentTab === 'home' && (
            <div>
              <Hero
                setCurrentTab={setCurrentTab}
                language={language}
                onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
                onOpenWhatsAppOrder={() => handleOpenWhatsAppOrder(null)}
              />

              <FeaturedProductsShowcase
                onAddToBag={handleAddToBag}
                onWhatsAppOrder={(product) => handleOpenWhatsAppOrder(product)}
                onViewAllProducts={() => setCurrentTab('medicines')}
                onOpenEnquiry={() => setCurrentTab('enquiry')}
              />

              <AllMedicineEnquirySection
                compact
                onBrowseCatalog={() => setCurrentTab('medicines')}
              />

              <WhyChooseUs />

              <HowItWorks
                onBrowseProducts={() => setCurrentTab('medicines')}
                onOpenConsultant={() => setCurrentTab('consultant')}
              />

              <CustomerTestimonials />

              <FaqSection />
            </div>
          )}

          {currentTab === 'medicines' && (
            <MedicineCatalog
              language={language}
              onAddToBag={handleAddToBag}
              onWhatsAppOrder={(product) => handleOpenWhatsAppOrder(product)}
              onOpenConsultant={() => setCurrentTab('consultant')}
              onOpenEnquiry={() => setCurrentTab('enquiry')}
            />
          )}

          {currentTab === 'enquiry' && (
            <AllMedicineEnquirySection
              onBrowseCatalog={() => setCurrentTab('medicines')}
            />
          )}

          {currentTab === 'consultant' && (
            <ConsultantSection
              language={language}
              onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
              onBrowseProducts={() => setCurrentTab('medicines')}
            />
          )}

          {currentTab === 'locator' && (
            <PharmacyClinicLocator
              language={language}
              onBrowseProducts={() => setCurrentTab('medicines')}
              onOpenConsultant={() => setCurrentTab('consultant')}
              onOpenWhatsAppOrder={() => handleOpenWhatsAppOrder(null)}
            />
          )}

          {currentTab === 'about' && (
            <AboutUs onOpenWhatsAppOrder={() => handleOpenWhatsAppOrder(null)} />
          )}
        </main>

        {/* Global Footer */}
        <Footer
          setCurrentTab={setCurrentTab}
          language={language}
          setLanguage={setLanguage}
          onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
          onOpenWhatsAppOrder={() => handleOpenWhatsAppOrder(null)}
        />
      </div>

      {/* Free Home Delivery Bag Drawer */}
      <DeliveryBagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onBrowseProducts={() => setCurrentTab('medicines')}
        onOpenEnquiry={() => setCurrentTab('enquiry')}
      />

      {/* Quick Direct WhatsApp Order Modal (Enforces Name & Delivery Location -> 7008269332) */}
      <WhatsAppQuickOrderModal
        isOpen={quickOrderModal.isOpen}
        product={quickOrderModal.product}
        onClose={() => setQuickOrderModal({ isOpen: false, product: null })}
      />

      {/* Floating Care & Delivery Consultant Chat */}
      <RajendraAiAssistant
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen((prev) => !prev)}
        language={language}
        onNavigateToTab={(tab) => setCurrentTab(tab)}
      />
    </div>
  );
}
