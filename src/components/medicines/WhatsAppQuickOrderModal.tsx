import React, { useState, useEffect } from 'react';
import {
  X,
  MessageCircle,
  MapPin,
  User,
  Plus,
  Minus,
  Truck,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { MedicineProduct } from '../../types';
import {
  BHUBANESWAR_AREAS,
  buildSingleProductWhatsAppMessage,
  buildWhatsAppLink,
  formatDisplayPhone,
  loadSavedDeliveryProfile,
  saveDeliveryProfile,
  STORE_WHATSAPP_PRIMARY,
  STORE_WHATSAPP_SECONDARY,
  StoreWhatsAppLine,
} from '../../utils/whatsapp';

interface WhatsAppQuickOrderModalProps {
  isOpen: boolean;
  product: MedicineProduct | null;
  onClose: () => void;
}

export const WhatsAppQuickOrderModal: React.FC<WhatsAppQuickOrderModalProps> = ({
  isOpen,
  product,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [customItemsText, setCustomItemsText] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('Saheed Nagar');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedWaLine, setSelectedWaLine] = useState<StoreWhatsAppLine>(STORE_WHATSAPP_PRIMARY);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const saved = loadSavedDeliveryProfile();
      setCustomerName(saved.name);
      setCustomerPhone(saved.phone);
      setDeliveryArea(saved.area);
      setDeliveryLocation(saved.deliveryLocation);
      setQuantity(1);
      setValidationError(null);
    }
  }, [isOpen, product]);

  if (!isOpen) return null;

  const trimmedName = customerName.trim();
  const trimmedLocation = deliveryLocation.trim();
  const trimmedItems = customItemsText.trim();
  const isReady = Boolean(trimmedName && trimmedLocation && (product || trimmedItems));

  const formattedMessage = buildSingleProductWhatsAppMessage({
    product: product || undefined,
    customItemsText: trimmedItems,
    quantity,
    customerName: trimmedName || '[Enter Full Name]',
    customerPhone: customerPhone.trim() || undefined,
    deliveryArea,
    deliveryLocation: trimmedLocation || '[Enter Delivery Location]',
    notes: notes.trim() || undefined,
  });

  const waUrl = buildWhatsAppLink(formattedMessage, selectedWaLine);

  const handleValidateAttempt = () => {
    if (!product && !trimmedItems) {
      setValidationError('Please write the medicine or item names you want to order.');
      return;
    }
    if (!trimmedName) {
      setValidationError('Please enter your Full Name before sending on WhatsApp.');
      return;
    }
    if (!trimmedLocation) {
      setValidationError(
        'Please enter your Location of Delivery (House / Plot / Street / Landmark) before sending.'
      );
      return;
    }
    setValidationError(null);
  };

  const handleSaveAndProceed = () => {
    saveDeliveryProfile({
      name: trimmedName,
      phone: customerPhone.trim(),
      area: deliveryArea,
      deliveryLocation: trimmedLocation,
    });
  };

  const handleCopyText = async () => {
    if (!isReady) {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 backdrop-blur-xs">
      <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3 z-10">
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 truncate">
              WhatsApp Order · +91 {formatDisplayPhone(selectedWaLine)}
            </div>
            <h3 className="font-display font-bold text-base sm:text-lg text-slate-900">
              {product ? 'Direct WhatsApp Product Order' : 'Direct WhatsApp Medicine Order'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer shrink-0"
            aria-label="Close quick WhatsApp order"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Selected Product Card OR Custom Items Input */}
          {product ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 sm:gap-3.5">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-xl object-cover bg-white border border-slate-200 shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="font-display font-bold text-sm text-slate-900 truncate">
                  {product.name}
                </h4>
                <p className="text-[11px] text-slate-500 truncate">{product.packaging}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center border border-slate-300 bg-white rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2.5 text-xs font-bold text-slate-900 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="text-base font-extrabold text-slate-900">
                      ₹{(product.price * quantity).toFixed(2)}
                    </span>
                    <span className="block text-[10px] font-semibold text-emerald-700">
                      ₹0 Free Delivery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Medicines / Healthcare Items Needed <span className="text-rose-600">*</span>
              </label>
              <textarea
                rows={2}
                value={customItemsText}
                onChange={(e) => {
                  setCustomItemsText(e.target.value);
                  setValidationError(null);
                }}
                placeholder="e.g., Dolo 650 (2 strips), Telma 40 (1 strip), Accu-Chek strips..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          )}

          {/* Mandatory Name & Location of Delivery */}
          <div className="space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Required: Your Name &amp; Location of Delivery</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="flex items-center gap-1 text-xs font-semibold text-slate-700 mb-1">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    Your Full Name <span className="text-rose-600">*</span>
                  </span>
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
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 border focus:outline-hidden focus:ring-2 focus:ring-emerald-600 ${
                    validationError && !trimmedName
                      ? 'bg-rose-50 border-rose-400'
                      : 'bg-slate-50 border-slate-200 focus:bg-white'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mobile Number (Optional)
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit phone"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bhubaneswar Area / Locality <span className="text-rose-600">*</span>
              </label>
              <select
                value={deliveryArea}
                onChange={(e) => setDeliveryArea(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
              >
                {BHUBANESWAR_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Exact Location of Delivery (Plot / House / Landmark){' '}
                <span className="text-rose-600">*</span>
              </label>
              <textarea
                rows={2}
                required
                value={deliveryLocation}
                onChange={(e) => {
                  setDeliveryLocation(e.target.value);
                  setValidationError(null);
                }}
                placeholder="e.g., Plot No. 112, Street 4, Near Maharishi College..."
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 border focus:outline-hidden focus:ring-2 focus:ring-emerald-600 ${
                  validationError && !trimmedLocation
                    ? 'bg-rose-50 border-rose-400'
                    : 'bg-slate-50 border-slate-200 focus:bg-white'
                }`}
              />
            </div>

            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional delivery note (e.g., deliver before 7 PM)"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          {/* WhatsApp Order Number Switcher (7008269332 Default) */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-600 block">
              WhatsApp Order Number:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              {([STORE_WHATSAPP_PRIMARY, STORE_WHATSAPP_SECONDARY] as const).map((line) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => setSelectedWaLine(line)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                    selectedWaLine === line
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  +91 {formatDisplayPhone(line)}
                  {line === STORE_WHATSAPP_PRIMARY ? ' (Orders)' : ' (Alt)'}
                </button>
              ))}
            </div>
          </div>

          {/* Live Formatted Preview */}
          <details className="bg-slate-900 text-slate-200 rounded-2xl p-3 text-[11px]">
            <summary className="cursor-pointer font-semibold text-emerald-400">
              Preview Formatted WhatsApp Order Text
            </summary>
            <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-[10px] leading-relaxed text-slate-300 max-h-36 overflow-y-auto">
              {formattedMessage}
            </pre>
          </details>

          {/* Inline Validation Banner */}
          {validationError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="font-medium">{validationError}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            {isReady ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSaveAndProceed}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  Send Order on WhatsApp (+91 {formatDisplayPhone(selectedWaLine)})
                </span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleValidateAttempt}
                className="w-full bg-emerald-700/90 hover:bg-emerald-700 text-white font-semibold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  Send Order on WhatsApp (+91 {formatDisplayPhone(selectedWaLine)})
                </span>
              </button>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 shrink-0" /> ₹0 Free Home Delivery
              </span>
              <button
                type="button"
                onClick={handleCopyText}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
