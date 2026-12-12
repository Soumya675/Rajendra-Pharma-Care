import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Truck,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ClipboardList,
  Activity,
  HeartPulse,
  Sparkles,
  Send,
} from 'lucide-react';
import { ConsultantRequest, LanguageCode } from '../../types';
import { db } from '../../services/db';
import { PRODUCT_IMAGES } from '../../assets/productImages';

interface ConsultantSectionProps {
  language: LanguageCode;
  onOpenAiAssistant: () => void;
  onBrowseProducts: () => void;
}

const CONSULTATION_TOPICS = [
  {
    id: 'prescription-guidance',
    title: 'Prescription Guidance & Dosage Timing',
    desc: 'Clear instructions on before/after food timing, drug-food spacing, and missed-dose queries for your valid prescription.',
    icon: ClipboardList,
  },
  {
    id: 'free-delivery-order',
    title: 'Free Home Delivery Order Assistance',
    desc: 'Help compiling monthly diabetes, cardiac, or elder-care refill lists for ₹0 doorstep delivery across Bhubaneswar.',
    icon: Truck,
  },
  {
    id: 'device-setup',
    title: 'Diabetes & BP Device Setup Advice',
    desc: 'Practical guidance on upper-arm BP cuff positioning, glucometer test strip storage, and thermometer/nebulizer use.',
    icon: Activity,
  },
  {
    id: 'surgical-care',
    title: 'Surgical Dressings & Home-Care Supplies',
    desc: 'Consultant help picking sterile gauze, micropore tapes, antiseptic care packs, and post-care essentials.',
    icon: HeartPulse,
  },
];

const BHUBANESWAR_AREAS = [
  'Saheed Nagar',
  'VSS Nagar',
  'Rasulgarh',
  'Satya Nagar',
  'Acharya Vihar',
  'Nayapalli',
  'Bapuji Nagar',
  'Unit 4 / Unit 9',
  'Patia / Chandrasekharpur',
  'Other Bhubaneswar Area',
];

export const ConsultantSection: React.FC<ConsultantSectionProps> = ({
  onOpenAiAssistant,
  onBrowseProducts,
}) => {
  const [selectedTopic, setSelectedTopic] = useState(CONSULTATION_TOPICS[0].title);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [area, setArea] = useState('Saheed Nagar');
  const [preferredTime, setPreferredTime] = useState('Immediate Callback (08 AM – 10 PM)');
  const [notes, setNotes] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<ConsultantRequest | null>(null);

  const recentRequests = db.getConsultantRequests();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !notes.trim()) return;

    const created = db.submitConsultantRequest({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      area,
      topic: selectedTopic,
      preferredTime,
      notes: notes.trim(),
    });

    setSubmittedRequest(created);
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
  };

  return (
    <div className="py-12 bg-[#150a05]/40 backdrop-blur-[2px] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-amber-100/15 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Registered Pharmacist &amp; Healthcare Product Consultant · Saheed Nagar, Bhubaneswar
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#fbeee3] tracking-tight">
              Speak With Our Care &amp; Delivery Consultant
            </h1>
            <p className="text-sm sm:text-base text-amber-100/75 leading-relaxed">
              Get attentive pharmacist guidance on dosage timing, medicine availability, surgical supplies, home-care devices, and recurring monthly refills—paired with <strong className="text-[#fbeee3]">FREE doorstep home delivery</strong> and up to 20% savings across Bhubaneswar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:8455087117"
              className="bg-[#f6ece2] hover:bg-white text-[#1d110a] text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>Call 8455087117</span>
            </a>
            <button
              type="button"
              onClick={onOpenAiAssistant}
              className="bg-[#1d110a]/80 hover:bg-[#1d110a] text-[#fbeee3] border border-amber-100/20 text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#f1b98a]" />
              <span>Instant AI Care Consultant</span>
            </button>
          </div>
        </div>

        {/* Consultation Topics Grid */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h2 className="font-display text-xl font-bold text-[#fbeee3]">
              How Our Pharmacist Consultant Helps You
            </h2>
            <span className="text-xs text-amber-100/60">Select a topic to pre-fill your callback request</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CONSULTATION_TOPICS.map((topic) => {
              const Icon = topic.icon;
              const isSelected = selectedTopic === topic.title;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.title)}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between space-y-4 backdrop-blur-md ${
                    isSelected
                      ? 'bg-emerald-600/90 text-white border-emerald-400 shadow-lg'
                      : 'bg-[#1d110a]/80 border-amber-100/15 hover:border-amber-100/35 text-[#fbeee3]'
                  }`}
                >
                  <div className="space-y-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-white/10 text-[#f1b98a]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm leading-snug">
                      {topic.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${isSelected ? 'text-emerald-50/90' : 'text-amber-100/70'}`}>
                      {topic.desc}
                    </p>
                  </div>
                  <div className={`text-xs font-semibold ${isSelected ? 'text-white' : 'text-emerald-400'}`}>
                    {isSelected ? 'Selected for callback' : 'Select topic'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Consultation Form + Store Promise Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Request Callback Form */}
          <div className="lg:col-span-7 bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-amber-100/15 shadow-xl">
            {submittedRequest ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Reference {submittedRequest.referenceNumber}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#fbeee3]">
                  Consultant Callback Scheduled
                </h3>
                <p className="text-xs sm:text-sm text-amber-100/80 max-w-md mx-auto leading-relaxed">
                  Our registered pharmacist at Rajendra Pharma Care (Saheed Nagar) has received your enquiry regarding <strong className="text-[#fbeee3]">{submittedRequest.topic}</strong> and will call <strong className="text-[#fbeee3]">{submittedRequest.customerPhone}</strong> shortly.
                </p>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/917008269332?text=${encodeURIComponent(
                      `Hello Rajendra Pharma Care Consultant (${submittedRequest.referenceNumber})\nTopic: ${submittedRequest.topic}\nName: ${submittedRequest.customerName}\nLocation of Delivery: ${submittedRequest.area}, Bhubaneswar\nQuery: ${submittedRequest.notes}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Continue on WhatsApp (7008269332)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="bg-white/10 hover:bg-white/20 text-[#fbeee3] text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer transition-colors"
                  >
                    Ask Another Question
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#fbeee3]">
                    Request a Free Care Consultant Callback
                  </h3>
                  <p className="text-xs text-amber-100/70 mt-1">
                    No consultation fee. Our pharmacist also arranges FREE home delivery across Bhubaneswar once your items are confirmed.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">Consultation Topic</label>
                    <select
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    >
                      {CONSULTATION_TOPICS.map((t) => (
                        <option key={t.id} value={t.title}>{t.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">Bhubaneswar Locality</label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    >
                      {BHUBANESWAR_AREAS.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">Preferred Callback Time</label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Immediate Callback (08 AM – 10 PM)">Immediate Callback (08 AM – 10 PM)</option>
                    <option value="Morning (08:00 AM – 12:00 PM)">Morning (08:00 AM – 12:00 PM)</option>
                    <option value="Afternoon (12:00 PM – 04:00 PM)">Afternoon (12:00 PM – 04:00 PM)</option>
                    <option value="Evening (04:00 PM – 10:00 PM)">Evening (04:00 PM – 10:00 PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-100/90 mb-1.5">
                    Medicines, Products or Usage Question
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write your medicine names, BP/diabetes device questions, or list of monthly refills for free home delivery..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Schedule Free Consultant Callback</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Support & Clinical Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0d0704]/90 backdrop-blur-md text-[#fbeee3] rounded-3xl overflow-hidden border border-amber-100/15 shadow-xl">
              <div className="aspect-[16/10] w-full relative overflow-hidden bg-[#0d0704]">
                <img
                  src={PRODUCT_IMAGES.pharmacistChecks}
                  alt="Registered pharmacist reviewing medicines and prescription quality"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0704] via-[#0d0704]/35 to-transparent" />
                <div className="absolute bottom-3 left-6 right-6 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Free Home Delivery Promise
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-2 space-y-5">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#fbeee3]">
                    ₹0 Delivery Charge · Up to 20% Off MRP
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
                    Every phone, WhatsApp, or web consultation includes complimentary order verification and FREE doorstep delivery of medicines, surgical supplies, and healthcare products across Saheed Nagar and Bhubaneswar.
                  </p>
                </div>

                <div className="space-y-3 text-xs border-t border-amber-100/15 pt-4">
                  <div className="flex items-center gap-2.5 text-amber-50/90">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>100% genuine batch-verified stock · Registered pharmacist checks</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-amber-50/90">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Available daily: 08:00 AM – 10:00 PM (All 7 Days)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-amber-50/90">
                    <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Express dispatch from Plot No-216, Street Number 6, E-Block, Saheed Nagar</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={`https://wa.me/917008269332?text=${encodeURIComponent(
                      'Hello Rajendra Pharma Care Consultant, I need medicine guidance and FREE home delivery.\nName: \nLocation of Delivery: '
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp (7008269332)</span>
                  </a>
                  <button
                    type="button"
                    onClick={onBrowseProducts}
                    className="bg-white/10 hover:bg-white/20 text-[#fbeee3] font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <span>Browse Products</span>
                  </button>
                </div>
              </div>
            </div>

            {recentRequests.length > 0 && (
              <div className="bg-[#1d110a]/85 backdrop-blur-md rounded-3xl p-6 border border-amber-100/15 space-y-3">
                <h4 className="font-display font-bold text-sm text-[#fbeee3]">
                  Your Recent Consultation Requests
                </h4>
                <div className="space-y-2.5">
                  {recentRequests.slice(0, 3).map((req) => (
                    <div key={req.id} className="p-3 rounded-xl bg-black/30 border border-amber-100/15 text-xs space-y-1">
                      <div className="flex flex-wrap justify-between gap-2 font-bold text-[#fbeee3]">
                        <span>{req.referenceNumber}</span>
                        <span className="text-emerald-400">{req.status}</span>
                      </div>
                      <div className="text-amber-100/85 font-medium">{req.topic}</div>
                      <div className="text-amber-100/60 line-clamp-1">{req.notes}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
