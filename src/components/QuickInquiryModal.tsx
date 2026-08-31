import React, { useState } from 'react';
import { X, CheckCircle2, Phone, Send, ShieldCheck, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MAHARASHTRA_DISTRICTS, KARNATAKA_DISTRICTS, PRODUCTS_DATA } from '../data';
import { submitLeadToGoogleSheets } from '../services/leadService';

interface QuickInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
}

export const QuickInquiryModal: React.FC<QuickInquiryModalProps> = ({
  isOpen,
  onClose,
  initialProduct = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: 'Maharashtra' as 'Maharashtra' | 'Karnataka',
    district: 'Dharashiv (Osmanabad)',
    product: initialProduct || PRODUCTS_DATA[0].name,
    timeline: 'Immediate (Within 15 Days)',
    needLoanAssistance: true,
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your full name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/[\s-+]/g, '').slice(-10))) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    const generatedId = `PAS-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await submitLeadToGoogleSheets({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        state: formData.state,
        district: formData.district,
        product: formData.product,
        timeline: formData.timeline,
        needLoanAssistance: formData.needLoanAssistance,
        message: formData.message,
        ticketId: generatedId,
        source: 'Quick Inquiry Popup Modal'
      });
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
      setTicketId(generatedId);
      setSubmitted(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // fallback
      }
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  const districtList = formData.state === 'Maharashtra' ? MAHARASHTRA_DISTRICTS : KARNATAKA_DISTRICTS;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white text-theme-heading rounded-3xl w-full max-w-xl shadow-2xl border border-theme-default overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-theme-dark text-white p-6 relative border-b border-theme-dark">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 text-theme-accent text-xs font-bold uppercase tracking-wider rounded-full mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            Authorised Dealership Quote
          </div>
          <h3 className="text-2xl font-extrabold font-heading text-white">
            Request Machinery Quotation & Demo
          </h3>
          <p className="text-xs text-white/75 mt-1">
            Connect directly with our Dharashiv (MH) or Vijapur (KA) sales engineering desk.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-theme-primary-light text-theme-primary rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-theme-primary" />
              </div>
              <h4 className="text-2xl font-bold text-theme-heading font-heading">
                Inquiry Successfully Registered!
              </h4>
              <p className="text-sm text-theme-muted max-w-md mx-auto">
                Thank you, <strong>{formData.name}</strong>. Your quotation request for <strong>{formData.product}</strong> has been assigned reference ID:
              </p>
              <div className="inline-block bg-theme-subtle border border-theme-accent px-6 py-2 rounded-xl text-lg font-mono font-bold text-theme-heading">
                {ticketId}
              </div>
              <div className="bg-theme-primary-light/50 rounded-2xl p-4 text-xs text-theme-heading text-left space-y-2 border border-theme-primary/20 mt-4">
                <p className="font-semibold text-theme-primary flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> What happens next?
                </p>
                <p>1. Our regional sales engineer from the <strong>{formData.state === 'Maharashtra' ? 'Dharashiv' : 'Vijapur'}</strong> office will call you within <strong>30 minutes</strong>.</p>
                <p>2. We will share the complete technical PDF brochure, on-road pricing, and government subsidy application guidelines on your WhatsApp ({formData.phone}).</p>
                <p>3. Free on-field demo booking date will be confirmed.</p>
              </div>
              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="bg-theme-primary bg-theme-primary-hover text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Done
                </button>
                <a
                  href={`tel:${formData.state === 'Maharashtra' ? '+919270103636' : '+919845067890'}`}
                  className="border border-theme-primary text-theme-primary px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-theme-primary-light flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" /> Direct Call
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                    Farmer / Contractor Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patil"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-white focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/20 text-sm outline-hidden"
                  />
                  {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9890123456"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-white focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/20 text-sm outline-hidden"
                  />
                  {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* State & District Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                    State
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => {
                      const newState = e.target.value as 'Maharashtra' | 'Karnataka';
                      setFormData({
                        ...formData,
                        state: newState,
                        district: newState === 'Maharashtra' ? MAHARASHTRA_DISTRICTS[0] : KARNATAKA_DISTRICTS[0]
                      });
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-white focus:border-theme-primary text-sm outline-hidden font-medium"
                  >
                    <option value="Maharashtra">Maharashtra (HQ: Dharashiv)</option>
                    <option value="Karnataka">Karnataka (Regional: Vijapur)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                    District / Taluka
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-white focus:border-theme-primary text-sm outline-hidden font-medium"
                  >
                    {districtList.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Product selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                  Machinery Model of Interest
                </label>
                <select
                  value={formData.product}
                  onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-white focus:border-theme-primary text-sm outline-hidden font-medium"
                >
                  {PRODUCTS_DATA.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.subCategory})
                    </option>
                  ))}
                  <option value="General Spare Parts / Service Inquiry">General Spare Parts / Mobile Service</option>
                  <option value="Pre-Owned Certified Harvester">Pre-Owned Certified Harvester</option>
                </select>
              </div>

              {/* Timeline & Loan checkbox */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-1">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                    Purchase Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-theme-default bg-white text-xs outline-hidden"
                  >
                    <option value="Immediate (Within 15 Days)">Immediate (Within 15 Days)</option>
                    <option value="For Upcoming Harvest Season">For Upcoming Harvest Season (1-2 Months)</option>
                    <option value="Exploring & Planning Next Year">Exploring & Planning Next Year</option>
                  </select>
                </div>

                <div className="pt-4">
                  <label className="flex items-center gap-2 text-xs font-semibold text-theme-heading cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.needLoanAssistance}
                      onChange={(e) => setFormData({ ...formData, needLoanAssistance: e.target.checked })}
                      className="w-4 h-4 text-theme-primary rounded-md border-theme-default focus:ring-theme-primary"
                    />
                    <span>Need Bank Loan / Subsidy Assistance (MahaDBT / Krishi Yantra)</span>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                  Specific Requirements or Farm Acreage (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Looking for a track machine for 80 acres paddy in Sindhanur or custom hiring work in Kallam..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-theme-default bg-white focus:border-theme-primary text-sm outline-hidden"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-theme-primary hover:bg-theme-primary/90 disabled:opacity-75 disabled:cursor-not-allowed text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md shadow-theme-primary flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Inquiry to Sales Desk...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Quotation Request</span>
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] text-theme-muted mt-2">
                  🔒 Your contact information is strictly confidential and used only for official Pratishtha Agro Sales assistance.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
