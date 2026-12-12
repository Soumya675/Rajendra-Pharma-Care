import React, { useState, useEffect } from 'react';
import {
  X,
  Truck,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  MessageCircle,
  Phone,
  MapPin,
  ShoppingBag,
  Clock,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { DeliveryBagItem, FreeDeliveryOrder } from '../../types';
import { db } from '../../services/db';
import {
  BHUBANESWAR_AREAS,
  buildBagOrderWhatsAppMessage,
  buildWhatsAppLink,
  formatDisplayPhone,
  loadSavedDeliveryProfile,
  saveDeliveryProfile,
  STORE_WHATSAPP_PRIMARY,
  STORE_WHATSAPP_SECONDARY,
  StoreWhatsAppLine,
} from '../../utils/whatsapp';

interface DeliveryBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: DeliveryBagItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
  onBrowseProducts: () => void;
  onOpenEnquiry: () => void;
}

export const DeliveryBagDrawer: React.FC<DeliveryBagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onBrowseProducts,
  onOpenEnquiry,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('Saheed Nagar');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [hasPrescription, setHasPrescription] = useState(false);
  const [notes, setNotes] = useState('');
  const [selectedWaLine, setSelectedWaLine] = useState<StoreWhatsAppLine>(STORE_WHATSAPP_PRIMARY);
  const [confirmedOrder, setConfirmedOrder] = useState<FreeDeliveryOrder | null>(null);
  const [lastOrderMessage, setLastOrderMessage] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const saved = loadSavedDeliveryProfile();
      if (saved.name) setCustomerName(saved.name);
      if (saved.phone) setCustomerPhone(saved.phone);
      if (saved.area) setDeliveryArea(saved.area);
      if (saved.deliveryLocation) setDeliveryAddress(saved.deliveryLocation);
      setValidationError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const recentOrders = db.getFreeDeliveryOrders();
  const mrpTotal = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const payableTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalSavings = Math.max(0, mrpTotal - payableTotal);
  const requiresRxItemPresent = items.some((i) => i.product.requiresPrescription);

  const trimmedName = customerName.trim();
  const trimmedLocation = deliveryAddress.trim();
  const isDeliveryDetailsComplete = Boolean(trimmedName && trimmedLocation);

  const liveOrderMessage = buildBagOrderWhatsAppMessage({
    items,
    mrpTotal,
    payableTotal,
    totalSavings,
    customerName: trimmedName,
    customerPhone: customerPhone.trim(),
    deliveryArea,
    deliveryAddress: trimmedLocation,
    hasPrescription: hasPrescription || requiresRxItemPresent,
    notes: notes.trim() || undefined,
  });

  const liveWhatsAppUrl = buildWhatsAppLink(liveOrderMessage, selectedWaLine);

  const handleValidateAttempt = () => {
    if (!trimmedName) {
      setValidationError('Please enter your Full Name before sending your WhatsApp order.');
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

  const handleRecordAndDispatchOrder = () => {
    if (items.length === 0 || !isDeliveryDetailsComplete) return;

    saveDeliveryProfile({
      name: trimmedName,
      phone: customerPhone.trim(),
      area: deliveryArea,
      deliveryLocation: trimmedLocation,
    });

    const order = db.createFreeDeliveryOrder({
      customerName: trimmedName,
      customerPhone: customerPhone.trim() || 'Shared via WhatsApp',
      deliveryArea,
      deliveryAddress: `${trimmedLocation} (${deliveryArea}, Bhubaneswar)`,
      hasPrescription: hasPrescription || requiresRxItemPresent,
      notes: notes.trim() || undefined,
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        packaging: item.product.packaging,
        quantity: item.quantity,
        mrp: item.product.mrp,
        price: item.product.price,
      })),
    });

    const msgWithRef = buildBagOrderWhatsAppMessage({
      orderNumber: order.orderNumber,
      items,
      mrpTotal,
      payableTotal,
      totalSavings,
      customerName: order.customerName,
      customerPhone: customerPhone.trim(),
      deliveryArea: order.deliveryArea,
      deliveryAddress: trimmedLocation,
      hasPrescription: order.hasPrescription,
      notes: order.notes,
    });

    setLastOrderMessage(msgWithRef);
    setConfirmedOrder(order);
    onClearBag();
    setNotes('');
    setValidationError(null);
  };

  const handleCopyText = async (textToCopy: string) => {
    if (!confirmedOrder && !isDeliveryDetailsComplete) {
      handleValidateAttempt();
      return;
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
      <div className="bg-white text-slate-900 w-full max-w-md h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
              WhatsApp Free Delivery Bag
            </h2>
            <p className="text-xs text-emerald-700 font-medium">
              ₹0 Delivery Fee · WhatsApp Order Line: +91 {formatDisplayPhone(selectedWaLine)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label="Close delivery bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {confirmedOrder ? (
            <div className="space-y-5 py-2">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-3 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {confirmedOrder.orderNumber} Ready on WhatsApp
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900">
                  Complete Sending in WhatsApp
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your order for <strong className="text-slate-900">{confirmedOrder.customerName}</strong> at <strong className="text-slate-900">{confirmedOrder.deliveryArea}</strong> is formatted with <strong className="text-emerald-700">₹0 Free Delivery</strong>. Tap send inside WhatsApp, or resend below if needed.
                </p>
              </div>

              <pre className="bg-slate-900 text-slate-100 rounded-2xl p-4 text-[11px] leading-relaxed whitespace-pre-wrap break-words font-mono max-h-48 overflow-y-auto">
                {lastOrderMessage}
              </pre>

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppLink(lastOrderMessage, STORE_WHATSAPP_PRIMARY)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp ({formatDisplayPhone(STORE_WHATSAPP_PRIMARY)})</span>
                </a>
                <a
                  href={buildWhatsAppLink(lastOrderMessage, STORE_WHATSAPP_SECONDARY)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Alternate WhatsApp ({formatDisplayPhone(STORE_WHATSAPP_SECONDARY)})</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyText(lastOrderMessage)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Order Text Copied!' : 'Copy WhatsApp Order Text'}</span>
                </button>
                <a
                  href="tel:7008269332"
                  className="w-full text-slate-700 hover:text-slate-900 font-medium py-2 text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Call Store Desk: 7008269332 / 8455087117</span>
                </a>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="space-y-6">
              <div className="text-center py-10 space-y-3 bg-slate-50 rounded-2xl border border-slate-200 px-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Your delivery bag is empty
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Add medicines or care items to build a formatted WhatsApp order (+91 7008269332) with ₹0 Free Home Delivery, or submit any medicine enquiry directly.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseProducts();
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer transition-colors"
                  >
                    Browse Products
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenEnquiry();
                    }}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer transition-colors"
                  >
                    Custom Medicine Enquiry
                  </button>
                </div>
              </div>

              {recentOrders.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Recent WhatsApp Orders
                  </div>
                  <div className="space-y-2.5">
                    {recentOrders.slice(0, 3).map((ord) => (
                      <div key={ord.id} className="bg-white border border-slate-200 rounded-xl p-3.5 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{ord.orderNumber}</span>
                          <span className="text-emerald-700 font-semibold">FREE Delivery</span>
                        </div>
                        <div className="text-slate-600">
                          {ord.customerName} · {ord.deliveryArea} ·{' '}
                          <span className="font-semibold tabular-nums">₹{ord.payableTotal.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Items List */}
              <div className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex gap-3 items-start"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover bg-white border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-slate-900 leading-snug truncate">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="text-slate-400 hover:text-rose-600 p-0.5 cursor-pointer"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {product.packaging} · {product.requiresPrescription ? 'Rx Required' : 'OTC'}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                        <div className="flex items-center border border-slate-300 bg-white rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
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
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <div className="text-sm font-bold text-slate-900">
                            ₹{(product.price * quantity).toFixed(2)}
                          </div>
                          <div className="text-[11px] text-slate-400 line-through">
                            ₹{(product.mrp * quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Savings & Free Delivery Breakdown */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Total MRP</span>
                  <span className="tabular-nums">₹{mrpTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>20% Store Discount</span>
                  <span className="tabular-nums">−₹{totalSavings.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-800 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" /> Home Delivery Fee
                  </span>
                  <span className="tabular-nums">FREE (₹0)</span>
                </div>
                <div className="pt-2 border-t border-emerald-200 flex justify-between text-sm font-bold text-slate-900">
                  <span>Payable on Delivery</span>
                  <span className="tabular-nums">₹{payableTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Required Name & Location of Delivery */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Required: Name &amp; Location of Delivery</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        setValidationError(null);
                      }}
                      placeholder="Full name"
                      className={`w-full px-3 py-2 rounded-xl text-xs text-slate-900 placeholder-slate-400 border focus:outline-hidden focus:ring-2 focus:ring-emerald-600 ${
                        validationError && !trimmedName
                          ? 'bg-rose-50 border-rose-400'
                          : 'bg-slate-50 border-slate-200 focus:bg-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit phone"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Bhubaneswar Locality <span className="text-rose-600">*</span>
                  </label>
                  <select
                    value={deliveryArea}
                    onChange={(e) => setDeliveryArea(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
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
                    Location of Delivery (Plot / House / Landmark){' '}
                    <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                      setValidationError(null);
                    }}
                    placeholder="Plot / House / Flat No., Street, Landmark..."
                    className={`w-full px-3 py-2 rounded-xl text-xs text-slate-900 placeholder-slate-400 border focus:outline-hidden focus:ring-2 focus:ring-emerald-600 ${
                      validationError && !trimmedLocation
                        ? 'bg-rose-50 border-rose-400'
                        : 'bg-slate-50 border-slate-200 focus:bg-white'
                    }`}
                  />
                </div>

                <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-[11px] text-slate-700">
                  <input
                    type="checkbox"
                    checked={hasPrescription || requiresRxItemPresent}
                    onChange={(e) => setHasPrescription(e.target.checked)}
                    className="mt-0.5 rounded accent-emerald-700"
                  />
                  <span>
                    Prescription ready (attach photo in WhatsApp chat for Rx items)
                  </span>
                </label>

                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional delivery note (e.g. deliver after 6 PM)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
                />

                {/* Choose Store WhatsApp Number (7008269332 Default) */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-slate-600 block">
                    WhatsApp Order Number:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                    {([STORE_WHATSAPP_PRIMARY, STORE_WHATSAPP_SECONDARY] as const).map((line) => (
                      <button
                        key={line}
                        type="button"
                        onClick={() => setSelectedWaLine(line)}
                        className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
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

                {/* Live Preview Box */}
                <details className="bg-slate-900 text-slate-200 rounded-2xl p-3 text-[11px]">
                  <summary className="cursor-pointer font-semibold text-emerald-400">
                    Preview Formatted WhatsApp Order Message
                  </summary>
                  <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-[10px] leading-relaxed text-slate-300 max-h-40 overflow-y-auto">
                    {liveOrderMessage}
                  </pre>
                </details>

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Dispatched from Saheed Nagar · 08:00 AM – 10:00 PM Daily</span>
                </div>

                {validationError && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{validationError}</span>
                  </div>
                )}

                {/* Primary Direct WhatsApp Order Action (Requires Name & Delivery Location) */}
                <div className="space-y-2">
                  {isDeliveryDetailsComplete ? (
                    <a
                      href={liveWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleRecordAndDispatchOrder}
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        Order on WhatsApp ({formatDisplayPhone(selectedWaLine)}) · ₹
                        {payableTotal.toFixed(2)}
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
                        Order on WhatsApp ({formatDisplayPhone(selectedWaLine)}) · ₹
                        {payableTotal.toFixed(2)}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyText(liveOrderMessage)}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Order Message Copied!' : 'Copy WhatsApp Order Text'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
