import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Tractor, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  CheckCircle2,
  Facebook,
  Youtube,
  Instagram,
  MessageCircle
} from 'lucide-react';
import { OFFICE_LOCATIONS, SOCIAL_LINKS } from '../data';

interface FooterProps {
  onOpenInquiry: (productName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry }) => {
  const dharashivOffice = OFFICE_LOCATIONS.find(o => o.city.includes('Dharashiv'))!;
  const vijapurOffice = OFFICE_LOCATIONS.find(o => o.city.includes('Vijapur'))!;

  return (
    <footer className="relative bg-theme-dark text-gray-300 pt-16 pb-8 overflow-hidden border-t border-theme-dark">
      {/* Background subtle watermark */}
      <div className="absolute top-0 right-0 pointer-events-none opacity-5 select-none font-display text-[220px] font-black text-white leading-none translate-x-20 -translate-y-10">
        AGRO
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Banner inside Footer */}
        <div className="bg-theme-dark-surface rounded-3xl p-6 sm:p-10 mb-14 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-theme-dark">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-theme-accent text-gray-900 text-xs font-black uppercase tracking-wider rounded-full">
              Harvest Season Hotline Ready
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Ready to Upgrade Your Farm’s Harvesting Power?
            </h3>
            <p className="text-gray-300 text-sm max-w-xl">
              Get official dealer pricing, bank subsidy paperwork support, and a free on-field machine demonstration in Maharashtra & Karnataka.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact?inquiry=Free+Quotation"
              id="footer-quote-btn"
              className="bg-theme-accent bg-theme-accent-hover text-gray-900 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md hover:scale-105 inline-flex items-center justify-center cursor-pointer"
            >
              Get Free Quotation
            </Link>
            <a
              href="tel:+919270103636"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Engineer
            </a>
          </div>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Credibility */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-theme-primary rounded-xl flex items-center justify-center text-white border border-white/20">
                <Tractor className="w-5 h-5 text-theme-accent" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white font-heading tracking-tight block">
                  PRATISHTHA
                </span>
                <span className="text-[11px] font-bold tracking-widest text-theme-accent uppercase">
                  AGRO SALES
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Authorised Dealership for <strong>Kartar Agro Industries (Kartar Combines)</strong>. Serving the agrarian heartlands of Maharashtra and Karnataka with authentic machinery, factory spare parts, and 24/7 field service.
            </p>

            {/* Social Media Channels */}
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5 flex-wrap">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook - Pratishtha Agro Sales"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube - Pratishtha Agro Sales"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#FF0000] text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram - Pratishtha Agro Sales"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp - Pratishtha Agro Sales"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  aria-label="Email - Pratishtha Agro Sales"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-theme-accent hover:text-gray-900 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>


          </div>

          {/* Col 2: Quick Links & Machine Range */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 pb-1 border-b border-white/10 inline-block font-heading">
              Kartar Machinery Range
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  Kartar 4000 Multicrop Combine
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  Kartar 4000 DLX AC Cabin
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  Kartar 4000 Maize Harvester
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  Kartar 36 Mayuraa Track Combine
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  Kartar 3500 & 3500(G) Track
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  Kartar Cane Cruiser Harvester
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  NVT Back Tokri Multicrop Thresher
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-theme-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-theme-accent" />
                  NVT Side Tokri Cutter Thresher
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Head Office (Maharashtra) */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-theme-primary text-white text-[10px] font-bold rounded-sm uppercase tracking-wider">
                Head Office & Main Yard
              </span>
              <h4 className="text-sm font-bold text-white font-heading">
                Osmanabad (Dharashiv), MH
              </h4>
            </div>
            <div className="text-xs text-gray-400 space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                <span>{dharashivOffice.address}, {dharashivOffice.landmark}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                <a href="tel:+918698015972" className="hover:text-white transition-colors">
                  +91 86980 15972 / +91 89990 24800
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                <a href="mailto:pratishthaagro@rediffmail.com" className="hover:text-white transition-colors">
                  pratishthaagro@rediffmail.com
                </a>
              </p>
              <div className="pt-1">
                <a
                  href="https://maps.app.goo.gl/11YsVvr6sThrtnNE8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-accent hover:underline font-semibold flex items-center gap-1 text-[11px]"
                >
                  <MapPin className="w-3 h-3" /> View Location on Google Maps ↗
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Regional Office (Karnataka) */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-theme-accent text-gray-900 text-[10px] font-bold rounded-sm uppercase tracking-wider">
                Regional Hub
              </span>
              <h4 className="text-sm font-bold text-white font-heading">
                Vijayapura (Bijapur), KA
              </h4>
            </div>
            <div className="text-xs text-gray-400 space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                <span>{vijapurOffice.address}, {vijapurOffice.landmark}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                <a href="tel:+918698015972" className="hover:text-white transition-colors">
                  +91 86980 15972 / +91 89990 24800
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                <a href="mailto:pratishthaagro@rediffmail.com" className="hover:text-white transition-colors">
                  pratishthaagro@rediffmail.com
                </a>
              </p>
              <p className="text-[11px] text-gray-500 pt-1">
                <strong>Serving:</strong> Vijapur, Bagalkot, Belagavi, Kalaburagi, Raichur, Yadgir, Koppal
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Pratishtha Agro Sales. All Rights Reserved. Authorised Combine & Sugarcane Harvester Dealership.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/products" className="hover:text-white transition-colors">Harvesters</Link>
            <Link to="/services" className="hover:text-white transition-colors">Service Network</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact Offices</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
