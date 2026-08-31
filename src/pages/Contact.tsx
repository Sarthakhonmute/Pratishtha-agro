import React, { useState, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Navigation,
  Facebook,
  Youtube,
  Instagram,
  MessageCircle,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { OFFICE_LOCATIONS, PRODUCTS_DATA, SOCIAL_LINKS, MAHARASHTRA_DISTRICTS, KARNATAKA_DISTRICTS } from '../data';
import { submitLeadToGoogleSheets } from '../services/leadService';

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: 'Maharashtra',
    district: 'Dharashiv (Osmanabad)',
    product: 'KARTAR 4000 (Standard Combine Harvester)',
    customDistrict: '',
    customProduct: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const districtList = formData.state === 'Maharashtra' 
    ? MAHARASHTRA_DISTRICTS 
    : formData.state === 'Karnataka' 
      ? KARNATAKA_DISTRICTS 
      : [];

  // Handle incoming product, service, hub, or inquiry query parameters
  useEffect(() => {
    const productParam = searchParams.get('product');
    const serviceParam = searchParams.get('service');
    const hubParam = searchParams.get('hub');
    const inquiryParam = searchParams.get('inquiry');
    const stateProduct = (location.state as { product?: string; service?: string } | null)?.product;
    const stateService = (location.state as { product?: string; service?: string } | null)?.service;

    const item = productParam || stateProduct || (serviceParam ? `Service: ${serviceParam}` : stateService ? `Service: ${stateService}` : null);

    let defaultMsg = '';
    let targetState = 'Maharashtra';
    let targetDistrict = 'Dharashiv (Osmanabad)';

    if (hubParam?.includes('Vijapur')) {
      targetState = 'Karnataka';
      targetDistrict = 'Vijayapura (Bijapur)';
      defaultMsg = 'I would like to schedule a visit to the Vijapur showroom and explore harvester machinery.';
    } else if (hubParam?.includes('Dharashiv')) {
      targetState = 'Maharashtra';
      targetDistrict = 'Dharashiv (Osmanabad)';
      defaultMsg = 'I would like to schedule a visit to the Dharashiv head office and main yard.';
    } else if (inquiryParam === 'demo') {
      defaultMsg = `I would like to book an on-farm live demo for ${item || 'Kartar Harvester'}. Please contact me with available schedule slots.`;
    } else if (inquiryParam === 'price') {
      defaultMsg = `Please share the on-road price quotation, bank financing schemes, and MahaDBT subsidy details for ${item || 'the selected machinery'}.`;
    } else if (serviceParam?.includes('Farm Visit') || inquiryParam?.includes('Consultation')) {
      defaultMsg = 'I would like to request an on-farm visit and machinery consultation from a Pratishtha Agro technical expert.';
    } else if (item) {
      defaultMsg = `Interested in price quotation, government subsidy eligibility, and on-farm demo for ${item}.`;
    }

    if (item || hubParam || inquiryParam || serviceParam) {
      setFormData(prev => ({
        ...prev,
        state: hubParam?.includes('Vijapur') ? 'Karnataka' : prev.state,
        district: hubParam?.includes('Vijapur') ? 'Vijayapura (Bijapur)' : prev.district,
        product: item || (hubParam ? 'General Machinery Inquiry' : prev.product),
        message: defaultMsg || prev.message
      }));

      // Smoothly scroll to the form
      setTimeout(() => {
        const formEl = document.getElementById('inquiry-form');
        if (formEl) {
          formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [searchParams, location.state]);

  const dharashivOffice = OFFICE_LOCATIONS.find(o => o.city.includes('Dharashiv'))!;
  const vijapurOffice = OFFICE_LOCATIONS.find(o => o.city.includes('Vijapur'))!;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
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
    const newTicket = `PAS-ENQ-${Math.floor(100000 + Math.random() * 900000)}`;

    const finalDistrict = formData.state === 'Other' 
      ? formData.customDistrict 
      : formData.district;
    
    const finalProduct = formData.product === 'Other' 
      ? formData.customProduct 
      : formData.product;

    try {
      await submitLeadToGoogleSheets({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        state: formData.state,
        district: finalDistrict,
        product: finalProduct,
        message: formData.message,
        ticketId: newTicket,
        source: 'Contact Page Direct Message Form'
      });
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
      setTicketNumber(newTicket);
      setIsSubmitted(true);

      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 }
        });
      } catch {
        // fallback
      }
    }
  };

  return (
    <div className="w-full bg-theme-canvas text-theme-body">
      {/* Header Banner */}
      <section className="bg-theme-dark text-white py-16 px-4 sm:px-8 relative overflow-hidden border-b border-theme-dark">
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/10 text-theme-accent rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
            <Phone className="w-3.5 h-3.5" />
            Direct Dealership Communication
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-white">
            Contact Pratishtha Agro Sales
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Get instant quotations, book farm demonstrations, order genuine spare parts, or request on-field mobile service engineers.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Office Locations */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Official Contact Form */}
          <div id="inquiry-form" className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-theme-default shadow-xl scroll-mt-24">
            <div className="mb-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-theme-accent">
                Quick Response Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-theme-heading">
                Send Direct Message or Inquiry
              </h2>
              <p className="text-xs text-theme-muted">
                Our sales and service desk responds within 30 minutes during working hours.
              </p>
              {formData.product && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-theme-primary-light text-theme-primary rounded-xl text-xs font-bold border border-theme-primary/30 mt-1">
                  <span>Inquiring for:</span>
                  <span className="text-theme-heading font-extrabold">{formData.product}</span>
                </div>
              )}
            </div>

            {isSubmitted ? (
              <div className="bg-theme-primary-light p-8 rounded-2xl border border-theme-primary/30 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-theme-primary mx-auto" />
                <h3 className="text-2xl font-bold font-heading text-theme-heading">
                  Inquiry Registered Successfully!
                </h3>
                <p className="text-xs text-theme-muted max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>.{formData.product ? <> Your message regarding <strong>{formData.product}</strong> has been logged.</> : <> Your inquiry has been registered.</>}
                </p>
                <div className="inline-block bg-white border border-theme-accent px-6 py-2 rounded-xl text-base font-mono font-bold text-theme-heading">
                  {ticketNumber}
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => { 
                      setIsSubmitted(false); 
                      setFormData({ name: '', phone: '', email: '', state: '', district: '', product: '', message: '' }); 
                    }}
                    className="bg-theme-primary bg-theme-primary-hover text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Submit Another Inquiry
                  </button>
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
                      className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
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
                      className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
                    />
                    {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="farmer@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
                    />
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                      State
                    </label>
                    <select
                      value={formData.state}
                      onChange={(e) => {
                        const newState = e.target.value;
                        setFormData({
                          ...formData,
                          state: newState,
                          district: newState === 'Maharashtra' 
                            ? MAHARASHTRA_DISTRICTS[0] 
                            : newState === 'Karnataka' 
                              ? KARNATAKA_DISTRICTS[0] 
                              : ''
                        });
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary font-medium"
                    >
                      <option value="Maharashtra">Maharashtra (HQ: Dharashiv)</option>
                      <option value="Karnataka">Karnataka (Regional: Vijapur)</option>
                      <option value="Other">Other State</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* District */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                      District / Taluka
                    </label>
                    {formData.state === 'Other' ? (
                      <input
                        type="text"
                        placeholder="Enter your District / City (Optional)"
                        value={formData.customDistrict}
                        onChange={(e) => setFormData({ ...formData, customDistrict: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
                      />
                    ) : (
                      <select
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary font-medium"
                      >
                        {districtList.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Product of interest */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                      Product / Requirement
                    </label>
                    <select
                      value={PRODUCTS_DATA.some(p => p.name === formData.product) ? formData.product : 'Other'}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === 'Other') {
                          setFormData({ ...formData, product: 'Other' });
                        } else {
                          setFormData({ ...formData, product: val, customProduct: '' });
                        }
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary font-medium"
                    >
                      <optgroup label="Combine Harvesters (Kartar)">
                        {PRODUCTS_DATA.filter(p => p.category === 'combine').map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} ({p.subCategory})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Sugarcane Harvesters (Kartar)">
                        {PRODUCTS_DATA.filter(p => p.category === 'sugarcane').map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Power Threshers (NV Series)">
                        {PRODUCTS_DATA.filter(p => p.category === 'thresher').map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </optgroup>
                      <option value="Other">Other Requirement / Spare Parts / Service</option>
                    </select>
                    {formData.product === 'Other' && (
                      <input
                        type="text"
                        placeholder="Please specify machinery or service needed (Optional)"
                        value={formData.customProduct}
                        onChange={(e) => setFormData({ ...formData, customProduct: e.target.value })}
                        className="w-full mt-2 px-4 py-2 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
                      />
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-theme-muted mb-1">
                    Your Message / Land Acreage Details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your soil type, crops, or machine requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-theme-primary hover:bg-theme-primary/90 disabled:opacity-75 disabled:cursor-not-allowed text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md shadow-theme-primary flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending to Sales Desk...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Office Cards & Map Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Dharashiv Office Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-theme-default shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-theme-primary text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                  Head Office & Main Yard
                </span>
                <span className="text-xs font-bold text-theme-primary">Maharashtra Hub</span>
              </div>

              <h3 className="text-xl font-bold font-heading text-theme-heading">
                Pratishtha Agro Sales (Dharashiv / Osmanabad)
              </h3>

              <div className="space-y-2 text-xs text-theme-muted">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                  <span>{dharashivOffice.address}, {dharashivOffice.landmark}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-theme-primary shrink-0" />
                  <div className="flex flex-wrap gap-x-2">
                    <a href="tel:+918698015972" className="font-bold text-theme-heading hover:text-theme-primary">
                      +91 86980 15972
                    </a>
                    <span>/</span>
                    <a href="tel:+918999024800" className="font-bold text-theme-heading hover:text-theme-primary">
                      +91 89990 24800
                    </a>
                    <span>/</span>
                    <a href="tel:+919270103636" className="font-bold text-theme-heading hover:text-theme-primary">
                      +91 92701 03636
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-theme-primary shrink-0" />
                  <a href={`mailto:${dharashivOffice.email}`} className="font-semibold text-theme-heading hover:text-theme-primary">
                    {dharashivOffice.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-theme-primary shrink-0" />
                  <span>{dharashivOffice.timings}</span>
                </div>
              </div>

              {/* Embedded Map Representation with Direct Link */}
              <a
                href={dharashivOffice.googleMapsUrl || 'https://maps.app.goo.gl/11YsVvr6sThrtnNE8'}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-36 rounded-2xl overflow-hidden bg-theme-dark border border-theme-default flex items-center justify-center text-center p-4 transition-all hover:border-theme-primary block cursor-pointer"
              >
                <div className="space-y-1.5 z-10 text-white">
                  <Navigation className="w-6 h-6 text-theme-accent mx-auto animate-bounce group-hover:scale-110 transition-transform" />
                  <div className="text-xs font-bold font-heading">Plot No. B-4, M.I.D.C., Osmanabad</div>
                  <div className="text-[10px] text-gray-300 flex items-center justify-center gap-1">
                    Near Dr. B.A.M. University Sub-Campus • <span className="text-theme-accent underline font-semibold">Open in Google Maps ↗</span>
                  </div>
                </div>
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]"></div>
              </a>
            </div>

            {/* Vijapur Office Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-theme-default shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-theme-accent text-gray-900 text-[10px] font-bold uppercase tracking-wider rounded-full">
                  Regional Office
                </span>
                <span className="text-xs font-bold text-theme-accent">Karnataka Hub</span>
              </div>

              <h3 className="text-xl font-bold font-heading text-theme-heading">
                Vijapur (Bijapur) Showroom & Depot
              </h3>

              <div className="space-y-2 text-xs text-theme-muted">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                  <span>{vijapurOffice.address}, {vijapurOffice.landmark}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-theme-accent shrink-0" />
                  <div className="flex flex-wrap gap-x-2">
                    <a href="tel:+918698015972" className="font-bold text-theme-heading hover:text-theme-accent">
                      +91 86980 15972
                    </a>
                    <span>/</span>
                    <a href="tel:+918999024800" className="font-bold text-theme-heading hover:text-theme-accent">
                      +91 89990 24800
                    </a>
                    <span>/</span>
                    <a href="tel:+919845067890" className="font-bold text-theme-heading hover:text-theme-accent">
                      +91 98450 67890
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-theme-accent shrink-0" />
                  <a href={`mailto:${vijapurOffice.email}`} className="font-semibold text-theme-heading hover:text-theme-accent">
                    {vijapurOffice.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-theme-accent shrink-0" />
                  <span>{vijapurOffice.timings}</span>
                </div>
              </div>

              {/* Embedded Map Representation */}
              <div className="relative h-36 rounded-2xl overflow-hidden bg-theme-dark border border-theme-default flex items-center justify-center text-center p-4">
                <div className="space-y-1.5 z-10 text-white">
                  <Navigation className="w-6 h-6 text-theme-accent mx-auto animate-bounce" />
                  <div className="text-xs font-bold font-heading">Honmute Complex, Bagalkot Road Bypass</div>
                  <div className="text-[10px] text-gray-300">Hubli Road, Vijayapura (Bijapur) - 586102</div>
                </div>
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]"></div>
              </div>
            </div>

            {/* Social Connect Card */}
            <div className="bg-theme-dark text-white rounded-3xl p-6 sm:p-8 border border-theme-dark shadow-md space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-theme-accent block">
                Direct Channels
              </span>
              <h4 className="text-lg font-bold font-heading">
                Follow Pratishtha Agro Online
              </h4>
              <p className="text-xs text-gray-300">
                Watch field demonstration videos, harvester deliveries, farmer testimonials, and seasonal maintenance advice.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/10 hover:bg-[#1877F2] transition-colors text-center group"
                >
                  <Facebook className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold">Facebook</span>
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/10 hover:bg-[#FF0000] transition-colors text-center group"
                >
                  <Youtube className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold">YouTube</span>
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/10 hover:bg-[#E4405F] transition-colors text-center group"
                >
                  <Instagram className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold">Instagram</span>
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/10 hover:bg-[#25D366] transition-colors text-center group"
                >
                  <MessageCircle className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold">WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
