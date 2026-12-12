import React, { useState, useMemo } from 'react';
import {
  Search,
  ShieldAlert,
  Plus,
  Truck,
  MessageCircle,
  ClipboardList,
} from 'lucide-react';
import { MedicineProduct, LanguageCode } from '../../types';
import { db } from '../../services/db';

interface MedicineCatalogProps {
  language: LanguageCode;
  onAddToBag: (product: MedicineProduct) => void;
  onWhatsAppOrder: (product: MedicineProduct) => void;
  onOpenConsultant: () => void;
  onOpenEnquiry: () => void;
}

export const MedicineCatalog: React.FC<MedicineCatalogProps> = ({
  onAddToBag,
  onWhatsAppOrder,
  onOpenConsultant,
  onOpenEnquiry,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const medicines = db.getMedicines();

  const categories = [
    'All',
    'Tablets',
    'Capsules',
    'Syrups',
    'Injections',
    'Drops & Inhalers',
    'Baby & Nutrition',
    'Healthcare Products',
    'Medical Supplies',
  ];

  const filteredMedicines = useMemo(() => {
    return medicines.filter((m) => {
      const matchesSearch =
        searchTerm === '' ||
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.genericComposition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.brandManufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat = selectedCategory === 'All' || m.category === selectedCategory;

      return matchesSearch && matchesCat;
    });
  }, [medicines, searchTerm, selectedCategory]);

  return (
    <div className="py-10 bg-[#150a05]/40 backdrop-blur-[2px] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-100/15 pb-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
              WhatsApp Orders: 7008269332 · Free Home Delivery (₹0) · Up to 20% Off MRP
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#fbeee3] tracking-tight">
              Medicines &amp; Healthcare Products
            </h1>
            <p className="text-sm text-amber-100/75 mt-1 max-w-2xl">
              Order genuine medicines, cold-chain insulin, inhalers, baby care, surgical kits, and BP/glucose monitors from Rajendra Pharma Care, Saheed Nagar. Tap WhatsApp on any item to enter your name &amp; delivery location and send to 7008269332.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultant}
              className="bg-[#1d110a]/80 hover:bg-[#1d110a] text-[#fbeee3] border border-amber-100/20 text-xs font-semibold px-4 py-3 rounded-xl cursor-pointer transition-colors"
            >
              Ask Care Consultant
            </button>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-3 rounded-xl cursor-pointer transition-colors"
            >
              <ClipboardList className="w-4 h-4" />
              <span>All-Types Medicine Enquiry</span>
            </button>
          </div>
        </div>

        {/* Prescription Compliance Note */}
        <div className="bg-amber-950/75 backdrop-blur-md border border-amber-400/25 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-100">
          <ShieldAlert className="w-5 h-5 text-[#f1b98a] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-[#fbeee3]">Prescription Dispensing Safety:</strong> Schedule H / H1 medicines are dispensed strictly against a valid prescription. Send your prescription photo straight to WhatsApp (+91 7008269332) for verified pharmacist check and ₹0 doorstep delivery.
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-2xl p-5 border border-amber-100/15 space-y-4 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search brand, salt (Paracetamol, Metformin, Insulin), or category..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Product Categories' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-amber-100/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#f6ece2] text-[#1d110a] font-bold'
                    : 'bg-white/10 text-amber-100/80 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredMedicines.length === 0 ? (
          <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-2xl border border-amber-100/15 p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#fbeee3]">
              Need a specific brand or strength not listed above?
            </p>
            <p className="text-xs text-amber-100/70">
              Send any prescription, injection, inhaler, or specialty medicine enquiry directly to our WhatsApp desk (7008269332).
            </p>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Open All-Types Medicine Enquiry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedicines.map((medicine) => (
              <div
                key={medicine.id}
                className="bg-[#1d110a]/80 backdrop-blur-md rounded-2xl border border-amber-100/15 overflow-hidden flex flex-col justify-between hover:border-amber-100/35 transition-colors shadow-lg"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#0d0704] overflow-hidden">
                    <img
                      src={medicine.image}
                      alt={medicine.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="text-[11px] font-medium text-amber-100/60">
                      {medicine.category} · {medicine.requiresPrescription ? 'Rx Required' : 'OTC Genuine'} · {medicine.packaging}
                    </div>
                    <h3 className="font-display font-bold text-base text-[#fbeee3] leading-snug">
                      {medicine.name}
                    </h3>
                    <p className="text-xs text-[#f1b98a] font-medium line-clamp-1">
                      {medicine.genericComposition}
                    </p>
                    <p className="text-[11px] text-amber-100/55">
                      {medicine.brandManufacturer} · {medicine.totalStockQuantity} in store
                    </p>
                    <p className="text-xs text-amber-100/75 line-clamp-2 leading-relaxed pt-1">
                      {medicine.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-amber-100/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="tabular-nums min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-extrabold text-[#fbeee3]">
                          ₹{medicine.price.toFixed(2)}
                        </span>
                        <span className="text-xs text-amber-100/45 line-through">
                          ₹{medicine.mrp.toFixed(2)}
                        </span>
                      </div>
                      <div className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                        <Truck className="w-3 h-3 shrink-0" />
                        <span>Free Home Delivery</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => onAddToBag(medicine)}
                        className="bg-[#f6ece2] hover:bg-white text-[#1d110a] font-semibold text-xs px-3 sm:px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span>Add Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onWhatsAppOrder(medicine)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3 sm:px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1">
                    <button
                      type="button"
                      onClick={onOpenEnquiry}
                      className="text-amber-100/70 hover:text-white font-medium cursor-pointer"
                    >
                      Request bulk / custom pack
                    </button>
                    <button
                      type="button"
                      onClick={onOpenConsultant}
                      className="text-emerald-400 hover:underline font-semibold cursor-pointer"
                    >
                      Ask usage advice
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
