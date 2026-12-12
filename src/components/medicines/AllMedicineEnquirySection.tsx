import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Copy,
  Check,
  Phone,
  Truck,
  Pill,
  Syringe,
  Droplets,
  Stethoscope,
  Baby,
  Sparkles,
  PackageSearch,
  CalendarClock,
  Activity,
  Bandage,
  AlertCircle,
} from 'lucide-react';
import {
  BHUBANESWAR_AREAS,
  buildMedicineEnquiryWhatsAppMessage,
  buildWhatsAppLink,
  formatDisplayPhone,
  loadSavedDeliveryProfile,
  saveDeliveryProfile,
  STORE_WHATSAPP_PRIMARY,
  STORE_WHATSAPP_SECONDARY,
  StoreWhatsAppLine,
} from '../../utils/whatsapp';
import { db } from '../../services/db';

interface MedicineEnquiryCategory {
  id: string;
  title: string;
  shortTitle: string;
  examples: string;
  placeholder: string;
  defaultRequiresRx: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

export const MEDICINE_ENQUIRY_TYPES: MedicineEnquiryCategory[] = [
  {
    id: 'prescription-refill',
    title: 'Prescription & Chronic Care Refills',
    shortTitle: 'Prescription Refills',
    examples: 'Diabetes, BP, Thyroid, Heart, Antibiotics (Tablets & Capsules)',
    placeholder: 'e.g., Glycomet-GP 1 (2 strips), Telma 40 (1 strip), Pan-D (2 strips)...',
    defaultRequiresRx: true,
    icon: Pill,
  },
  {
    id: 'otc-fever-cough',
    title: 'OTC, Fever, Cold, Cough & Pain Relief',
    shortTitle: 'Fever & OTC Care',
    examples: 'Dolo 650, Cough Syrups, Antacids, Pain Balms, ORS, Allergy Relief',
    placeholder: 'e.g., Dolo 650 (2 strips), Ascoril D Plus 100ml, ORS packets...',
    defaultRequiresRx: false,
    icon: Sparkles,
  },
  {
    id: 'injections-coldchain',
    title: 'Injections, Insulin & Cold-Chain Medicines',
    shortTitle: 'Injections & Insulin',
    examples: 'Insulin Pens, Refrigerated Vials, Biologics, Vaccines, IV Supplies',
    placeholder: 'e.g., Insulin Glargine Pen (2 pens) with cold-pack home delivery...',
    defaultRequiresRx: true,
    icon: Syringe,
  },
  {
    id: 'drops-inhalers',
    title: 'Eye, Ear, Nasal Drops & Asthma Inhalers',
    shortTitle: 'Drops & Inhalers',
    examples: 'MDI Inhalers, Nebulizer Respules, Lubricating Eye Drops, Nasal Sprays',
    placeholder: 'e.g., Budecort Inhaler, Refresh Tears Eye Drops, Levolin Respules...',
    defaultRequiresRx: true,
    icon: Droplets,
  },
  {
    id: 'surgical-wound-care',
    title: 'Surgical, First-Aid & Wound Care Supplies',
    shortTitle: 'Surgical & Dressings',
    examples: 'Sterile Gauze, Cotton, Bandages, Micropore Tape, Gloves, Catheters',
    placeholder: 'e.g., Sterile gauze pads, Crepe bandage 6-inch, Betadine solution...',
    defaultRequiresRx: false,
    icon: Bandage,
  },
  {
    id: 'monitoring-devices',
    title: 'Diabetes, BP & Home Monitoring Devices',
    shortTitle: 'BP & Glucose Devices',
    examples: 'Glucometers, Accu-Chek Strips, Upper Arm BP Monitors, Thermometers',
    placeholder: 'e.g., Accu-Chek Active 50 Strips, Omron Digital BP Monitor...',
    defaultRequiresRx: false,
    icon: Activity,
  },
  {
    id: 'baby-mother-nutrition',
    title: 'Mother, Baby Care & Nutritional Supplements',
    shortTitle: 'Baby & Nutrition',
    examples: 'Infant Formula, Pediatric Drops, Protein Powders, Calcium, Multivitamins',
    placeholder: 'e.g., Becosules Z (2 strips), Shelcal 500, Gentle Baby Care Pack...',
    defaultRequiresRx: false,
    icon: Baby,
  },
  {
    id: 'derma-ayurvedic',
    title: 'Dermatology, Skin Ointments & Ayurvedic Care',
    shortTitle: 'Skin & Ayurvedic',
    examples: 'Antifungal Creams, Sunscreen, Hair Fall Serums, Ayurvedic Tonics',
    placeholder: 'e.g., Medicated skin cream, Antifungal powder, Ayurvedic liver tonic...',
    defaultRequiresRx: false,
    icon: Stethoscope,
  },
  {
    id: 'rare-specialty',
    title: 'Rare / Specialty Medicine Pre-Order',
    shortTitle: 'Rare / Specialty Sourcing',
    examples: 'Specialty Oncology, Neuro, Nephro or Specific Brand Sourcing (24 hr)',
    placeholder: 'Enter exact brand name, strength (mg/mcg), and manufacturer name...',
    defaultRequiresRx: true,
    icon: PackageSearch,
  },
  {
    id: 'senior-monthly-pack',
    title: 'Monthly Senior Citizen Care Box (20% Off)',
    shortTitle: 'Monthly Senior Pack',
    examples: 'Full 30-day multi-medicine household order with Free Doorstep Delivery',
    placeholder: 'List all monthly family medicines + quantities for a consolidated 20% Off bill...',
    defaultRequiresRx: true,
    icon: CalendarClock,
  },
];

interface AllMedicineEnquirySectionProps {
  compact?: boolean;
  onBrowseCatalog?: () => void;
}

export const AllMedicineEnquirySection: React.FC<AllMedicineEnquirySectionProps> = ({
  compact = false,
  onBrowseCatalog,
}) => {
  const [selectedTypeId, setSelectedTypeId] = useState<string>(MEDICINE_ENQUIRY_TYPES[0].id);
  const [urgency, setUrgency] = useState<'Standard (Same Day)' | 'Urgent (Within 1 Hour)' | 'Monthly Refill Schedule'>('Standard (Same Day)');
  const [deliveryMode, setDeliveryMode] = useState<'FREE Home Delivery (₹0)' | 'Store Pickup (Saheed Nagar)'>('FREE Home Delivery (₹0)');
  const [medicineNames, setMedicineNames] = useState('');
  const [quantityOrDuration, setQuantityOrDuration] = useState('');
  const [hasPrescription, setHasPrescription] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [area, setArea] = useState('Saheed Nagar');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedWaLine, setSelectedWaLine] = useState<StoreWhatsAppLine>(STORE_WHATSAPP_PRIMARY);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedRef, setSavedRef] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadSavedDeliveryProfile();
    if (saved.name) setCustomerName(saved.name);
    if (saved.phone) setCustomerPhone(saved.phone);
    if (saved.area) setArea(saved.area);
    if (saved.deliveryLocation) setAddress(saved.deliveryLocation);
  }, []);

  const selectedCategory =
    MEDICINE_ENQUIRY_TYPES.find((t) => t.id === selectedTypeId) || MEDICINE_ENQUIRY_TYPES[0];

  const handleSelectCategory = (cat: MedicineEnquiryCategory) => {
    setSelectedTypeId(cat.id);
    setHasPrescription(cat.defaultRequiresRx);
    setSavedRef(null);
  };

  const trimmedName = customerName.trim();
  const trimmedLocation = address.trim();
  const isDeliveryDetailsComplete = Boolean(trimmedName && trimmedLocation);

  const formattedMessage = buildMedicineEnquiryWhatsAppMessage({
    enquiryNumber: savedRef || undefined,
    enquiryType: selectedCategory.title,
    urgency,
    medicineNames,
    quantityOrDuration,
    hasPrescription,
    deliveryMode,
    customerName: trimmedName,
    customerPhone: customerPhone.trim(),
    area,
    address: trimmedLocation,
    notes,
  });

  const whatsappUrl = buildWhatsAppLink(formattedMessage, selectedWaLine);

  const handleValidateAttempt = () => {
    if (!trimmedName) {
      setValidationError('Please enter Your Name before sending your WhatsApp order/enquiry.');
      return;
    }
    if (!trimmedLocation) {
      setValidationError(
        'Please enter your Location of Delivery (Plot / House / Street / Landmark) before sending.'
      );
      return;
    }
    setValidationError(null);
  };

  const handleSendClick = () => {
    if (!isDeliveryDetailsComplete) return;
    saveDeliveryProfile({
      name: trimmedName,
      phone: customerPhone.trim(),
      area,
      deliveryLocation: trimmedLocation,
    });
    const record = db.submitMedicineEnquiry({
      medicineName: `[${selectedCategory.shortTitle}] ${medicineNames || 'Custom Medicine Enquiry'}`,
      notes: `${quantityOrDuration ? `Qty/Duration: ${quantityOrDuration}. ` : ''}${deliveryMode} (${area} - ${trimmedLocation}). ${notes}`,
      preferredPharmacyId: 'rajendra-pharma-care-main',
    });
    setSavedRef(record.enquiryNumber);
    setValidationError(null);
  };

  const handleCopy = async () => {
    if (!isDeliveryDetailsComplete) {
      handleValidateAttempt();
      return;
    }
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      className={
        compact
          ? 'py-14 bg-[#150a05]/45 backdrop-blur-[2px] border-b border-amber-100/10'
          : 'py-10 bg-[#150a05]/45 backdrop-blur-[2px] min-h-screen'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-amber-100/15 pb-6">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              All Types of Medicine Enquiry · Direct WhatsApp Orders: 7008269332
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#fbeee3] tracking-tight">
              Send Any Medicine Enquiry Directly on WhatsApp
            </h2>
            <p className="text-sm text-amber-100/75 leading-relaxed">
              Select your medicine category, add your name and delivery location, and send your formatted order straight to our WhatsApp order desk (<strong className="text-[#fbeee3]">7008269332</strong>) for free doorstep delivery across Bhubaneswar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onBrowseCatalog && (
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="bg-[#1d110a]/80 hover:bg-[#1d110a] text-[#fbeee3] border border-amber-100/20 text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer transition-colors"
              >
                Browse Product Catalog
              </button>
            )}
            <a
              href="tel:7008269332"
              className="bg-[#f6ece2] hover:bg-white text-[#1d110a] text-xs font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>Call 7008269332</span>
            </a>
          </div>
        </div>

        {/* Step 1: 10 Medicine Enquiry Types Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-[#f1b98a]">
              1. Choose Medicine / Product Enquiry Type (10 Categories)
            </span>
            <span className="text-amber-100/60 hidden sm:inline">
              Tap a category to tailor your WhatsApp enquiry
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {MEDICINE_ENQUIRY_TYPES.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedTypeId === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleSelectCategory(type)}
                  className={`text-left rounded-2xl p-3 sm:p-4 border transition-all cursor-pointer flex flex-col justify-between gap-2.5 min-w-0 ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg'
                      : 'bg-[#1d110a]/75 hover:bg-[#2a180f]/90 backdrop-blur-md text-[#fbeee3] border-amber-100/15 hover:border-amber-100/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white/10 text-[#f1b98a] border border-amber-100/15'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {isSelected && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                        Selected
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="font-display font-bold text-xs sm:text-sm leading-snug">
                      {type.shortTitle}
                    </div>
                    <p
                      className={`text-[11px] leading-snug line-clamp-2 ${
                        isSelected ? 'text-emerald-50/90' : 'text-amber-100/65'
                      }`}
                    >
                      {type.examples}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Structured Details + Live WhatsApp Order Message Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-5 sm:p-7 border border-amber-100/15 space-y-5 shadow-xl">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Selected Enquiry Category
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#fbeee3]">
                {selectedCategory.title}
              </h3>
              <p className="text-xs text-amber-100/70">{selectedCategory.examples}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                  Delivery / Fulfillment Option
                </label>
                <select
                  value={deliveryMode}
                  onChange={(e) =>
                    setDeliveryMode(
                      e.target.value as 'FREE Home Delivery (₹0)' | 'Store Pickup (Saheed Nagar)'
                    )
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="FREE Home Delivery (₹0)">FREE Home Delivery (₹0 Charge)</option>
                  <option value="Store Pickup (Saheed Nagar)">Express Store Pickup (Saheed Nagar)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                  Urgency Level
                </label>
                <select
                  value={urgency}
                  onChange={(e) =>
                    setUrgency(
                      e.target.value as
                        | 'Standard (Same Day)'
                        | 'Urgent (Within 1 Hour)'
                        | 'Monthly Refill Schedule'
                    )
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Standard (Same Day)">Standard (Same Day Dispatch)</option>
                  <option value="Urgent (Within 1 Hour)">Urgent (Priority 1-Hour Dispatch)</option>
                  <option value="Monthly Refill Schedule">Monthly Refill Schedule (20% Off)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                Medicine / Product Names &amp; Strength (mg / ml)
              </label>
              <textarea
                rows={3}
                value={medicineNames}
                onChange={(e) => setMedicineNames(e.target.value)}
                placeholder={selectedCategory.placeholder}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                  Quantity / Pack Duration
                </label>
                <input
                  type="text"
                  value={quantityOrDuration}
                  onChange={(e) => setQuantityOrDuration(e.target.value)}
                  placeholder="e.g. 2 strips, 1 bottle, 30-day pack"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                  Bhubaneswar Locality <span className="text-rose-400">*</span>
                </label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  {BHUBANESWAR_AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                  Your Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="Enter your name"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 border focus:outline-hidden focus:ring-2 focus:ring-emerald-500 ${
                    validationError && !trimmedName
                      ? 'bg-rose-50 border-rose-400'
                      : 'bg-white border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                Location of Delivery (Plot / House / Street / Landmark){' '}
                <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setValidationError(null);
                }}
                placeholder="Plot / House / Flat No., Street, Landmark..."
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 border focus:outline-hidden focus:ring-2 focus:ring-emerald-500 ${
                  validationError && !trimmedLocation
                    ? 'bg-rose-50 border-rose-400'
                    : 'bg-white border-slate-200'
                }`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={hasPrescription}
                  onChange={(e) => setHasPrescription(e.target.checked)}
                  className="mt-0.5 rounded accent-emerald-700"
                />
                <span>I have a valid prescription photo to attach in WhatsApp chat</span>
              </label>

              <div>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Extra notes (e.g. call before arriving)"
                  className="w-full px-3.5 py-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Right Live WhatsApp Preview & Direct Send Box */}
          <div className="lg:col-span-5 bg-[#0d0704]/90 backdrop-blur-md text-[#fbeee3] rounded-3xl p-4 sm:p-6 space-y-5 border border-amber-100/15 lg:sticky lg:top-24 shadow-xl min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100/15 pb-4">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Live WhatsApp Order &amp; Enquiry Link
                </div>
                <h3 className="font-display text-lg font-bold mt-0.5 text-[#fbeee3]">
                  Direct WhatsApp Message Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="bg-white/10 hover:bg-white/20 text-[#fbeee3] text-xs font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>

            {/* Store WhatsApp Number Toggle (7008269332 Default) */}
            <div className="space-y-1.5">
              <div className="text-[11px] text-amber-100/70 font-medium">
                Send straight to Rajendra Pharma Care WhatsApp number:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-white/10 rounded-xl">
                {([STORE_WHATSAPP_PRIMARY, STORE_WHATSAPP_SECONDARY] as const).map((line) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => setSelectedWaLine(line)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                      selectedWaLine === line
                        ? 'bg-emerald-600 text-white'
                        : 'text-amber-100/80 hover:text-white'
                    }`}
                  >
                    +91 {formatDisplayPhone(line)}
                    {line === STORE_WHATSAPP_PRIMARY ? ' (Orders)' : ' (Alt)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Formatted Text Preview */}
            <pre className="bg-black/45 border border-amber-100/15 rounded-2xl p-4 text-[11px] leading-relaxed text-amber-50/90 whitespace-pre-wrap break-words font-mono max-h-60 overflow-y-auto">
              {formattedMessage}
            </pre>

            {validationError && (
              <div className="bg-rose-950/90 border border-rose-700 rounded-xl p-3 text-xs text-rose-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            {savedRef && (
              <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-xl p-3 text-xs text-emerald-200">
                Enquiry <strong>{savedRef}</strong> logged — tap the WhatsApp button below if your WhatsApp app did not open automatically.
              </div>
            )}

            <div className="space-y-2.5">
              {isDeliveryDetailsComplete ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSendClick}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 px-5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order / Enquiry on WhatsApp ({formatDisplayPhone(selectedWaLine)})</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleValidateAttempt}
                  className="w-full bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold py-3.5 px-5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order / Enquiry on WhatsApp ({formatDisplayPhone(selectedWaLine)})</span>
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-100/60 pt-1">
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <Truck className="w-3.5 h-3.5 shrink-0" /> ₹0 Free Home Delivery
                </span>
                <span>Up to 20% Off MRP · Daily 8 AM – 10 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
