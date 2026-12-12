import React from 'react';
import { ArrowRight, Plus, Truck, MessageCircle } from 'lucide-react';
import { MedicineProduct } from '../../types';
import { db } from '../../services/db';

interface FeaturedProductsShowcaseProps {
  onAddToBag: (product: MedicineProduct) => void;
  onWhatsAppOrder: (product: MedicineProduct) => void;
  onViewAllProducts: () => void;
  onOpenEnquiry: () => void;
}

export const FeaturedProductsShowcase: React.FC<FeaturedProductsShowcaseProps> = ({
  onAddToBag,
  onWhatsAppOrder,
  onViewAllProducts,
  onOpenEnquiry,
}) => {
  const featuredProducts = db.getMedicines().slice(0, 6);

  return (
    <section className="py-16 bg-[#150a05]/40 backdrop-blur-[2px] border-b border-amber-100/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Free Home Delivery (₹0) · Up to 20% Off MRP · WhatsApp Orders: 7008269332
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#fbeee3] tracking-tight">
              Medicines &amp; Healthcare Essentials
            </h2>
            <p className="text-sm text-amber-100/75">
              Add items to your Delivery Bag or tap WhatsApp to enter your name &amp; delivery location and send your order directly to +91 7008269332.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllProducts}
            className="text-sm font-semibold text-[#f1b98a] hover:text-white inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
          >
            <span>Explore all categories (13+ items)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-[#1d110a]/80 backdrop-blur-md rounded-2xl border border-amber-100/15 overflow-hidden flex flex-col justify-between hover:border-amber-100/35 transition-colors shadow-lg"
            >
              <div>
                <div className="aspect-[4/3] bg-[#0d0704] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-5 space-y-2">
                  <div className="text-[11px] font-medium text-amber-100/60">
                    {product.category} · {product.requiresPrescription ? 'Rx Required' : 'OTC Genuine'} · {product.packaging}
                  </div>
                  <h3 className="font-display font-bold text-base text-[#fbeee3] leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#f1b98a] font-medium line-clamp-1">
                    {product.genericComposition}
                  </p>
                  <p className="text-xs text-amber-100/70 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Price & Dual Order Actions */}
              <div className="px-5 pb-5 pt-3 border-t border-amber-100/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="tabular-nums min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-lg font-extrabold text-[#fbeee3]">
                        ₹{product.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-amber-100/45 line-through">
                        ₹{product.mrp.toFixed(2)}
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
                      onClick={() => onAddToBag(product)}
                      className="bg-[#f6ece2] hover:bg-white text-[#1d110a] text-xs font-semibold px-3 sm:px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                      <span>Add Bag</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onWhatsAppOrder(product)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 sm:px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      title="Order on WhatsApp (7008269332)"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All-Types Medicine Enquiry Callout */}
        <div className="bg-[#1d110a]/85 backdrop-blur-md border border-amber-100/20 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-base text-[#fbeee3]">
              Looking for insulin, eye drops, inhalers, surgical packs, or specialty brands?
            </h3>
            <p className="text-xs text-amber-100/75">
              Use our All-Types Medicine Enquiry desk to pick any category and send your name, delivery location, and order text to +91 7008269332.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl cursor-pointer shrink-0 transition-colors"
          >
            Open All-Types Medicine Enquiry
          </button>
        </div>
      </div>
    </section>
  );
};
