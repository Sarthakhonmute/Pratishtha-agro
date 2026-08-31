import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Tractor, 
  ShieldCheck, 
  Wrench, 
  Wheat, 
  ArrowRight, 
  Star, 
  MapPin, 
  PhoneCall, 
  CheckCircle2, 
  ChevronRight,
  Layers,
  Fuel
} from 'lucide-react';
import { PRODUCTS_DATA, TESTIMONIALS_DATA, SERVICES_DATA } from '../data';
import { FloatingAgriElements } from '../components/FloatingAgriElements';
import { HarvesterGraphic } from '../components/HarvesterGraphic';
import sugarcaneBg from '../assets/images/Sugarcane_field_with_text_and_202608211917.jpeg';

interface HomeProps {
  onOpenInquiry?: (productName?: string) => void;
}

export const Home: React.FC<HomeProps> = () => {
  const [heroMachineType, setHeroMachineType] = useState<'combine-wheel' | 'combine-track' | 'sugarcane'>('combine-wheel');

  const featuredProducts = PRODUCTS_DATA.filter(p => p.featured);
  const featuredServices = SERVICES_DATA.slice(0, 3);

  return (
    <div className="w-full bg-theme-canvas text-theme-body overflow-hidden">
      {/* ========================================================================= */}
      {/* 0. FULL-WINDOW SUGARCANE HARVESTER BANNER SECTION (MERGED WITH HEADER) */}
      {/* ========================================================================= */}
      <section 
        id="sugarcane-hero-banner"
        className="w-full relative overflow-hidden min-h-screen flex flex-col justify-between pt-24 sm:pt-28 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sugarcaneBg})` }}
      >
        {/* Top spacer for transparent navbar overlay */}
        <div className="w-full"></div>

        {/* Clean subtle footer overlay to interact with the machine */}
        <div className="w-full bg-gradient-to-t from-black/90 via-black/40 to-transparent pt-24 pb-10 sm:pb-14 px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white text-xs font-bold uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-theme-accent animate-pulse"></span>
              Kartar Sugarcane Harvester
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-md font-heading">
              Power. Precision. Pure Tonnage.
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-gray-200 drop-shadow-xs max-w-xl">
              225 HP Ashok Leyland H6 Engine • Full Hydrostatic Drive • 30–50 Tonnes/Hr Continuous Billet Output
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact?product=Kartar+Sugarcane+Harvester&inquiry=demo"
              id="banner-demo-btn"
              className="bg-theme-accent hover:bg-theme-accent/90 text-white font-bold text-xs sm:text-sm uppercase tracking-widest px-7 py-3.5 rounded-full shadow-lg shadow-black/40 transition-all hover:scale-105 inline-flex items-center justify-center cursor-pointer"
            >
              Book In-Field Demo
            </Link>
            <Link
              to="/products"
              id="banner-specs-btn"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 font-bold text-xs sm:text-sm uppercase tracking-widest px-7 py-3.5 rounded-full transition-all hover:scale-105"
            >
              View Full Specs
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[720px] lg:min-h-[780px] bg-theme-canvas flex flex-col justify-between pt-6 pb-28 sm:pb-32 px-4 sm:px-8 lg:px-12 overflow-hidden border-b border-theme-default">
        
        {/* Floating Agricultural Foliage & Accents */}
        <FloatingAgriElements />

        {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY BEHIND HERO */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
          <h1 className="text-[180px] sm:text-[260px] lg:text-[340px] font-black text-theme-heading opacity-[0.035] leading-none uppercase tracking-tighter font-display transform -translate-y-6">
            HARVEST
          </h1>
        </div>

        {/* Top Hero Breadcrumb Badge & Machine Selector Pills */}
        <div className="max-w-7xl mx-auto w-full z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-theme-accent-light/80 border border-theme-accent/40 text-theme-accent rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-theme-primary animate-pulse"></span>
            Authorised Harvester Dealership • MH & KA
          </div>

          {/* Interactive Machine Switcher Pills */}
          <div className="inline-flex items-center p-1 bg-white/90 backdrop-blur-xs border border-theme-default rounded-full shadow-xs">
            <button
              onClick={() => setHeroMachineType('combine-wheel')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                heroMachineType === 'combine-wheel'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'text-theme-muted hover:text-theme-heading'
              }`}
            >
              Wheel Combine
            </button>
            <button
              onClick={() => setHeroMachineType('combine-track')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                heroMachineType === 'combine-track'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'text-theme-muted hover:text-theme-heading'
              }`}
            >
              Rubber Track
            </button>
            <button
              onClick={() => setHeroMachineType('sugarcane')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                heroMachineType === 'sugarcane'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'text-theme-muted hover:text-theme-heading'
              }`}
            >
              Sugarcane King
            </button>
          </div>
        </div>

        {/* Hero Middle Content: Left Copy + Right Cutout Harvester Visual */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10 flex-1 my-auto">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-theme-heading font-heading tracking-tight leading-[1.1]">
              Powering the <br />
              <span className="text-theme-primary italic font-serif font-normal">
                Future of Indian Farming.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-theme-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Reliable, high-capacity <strong>Combine Harvesters</strong> and <strong>Sugarcane Harvesters</strong> engineered for tough black cotton soils, wet paddy wetlands, and intensive custom hiring across <strong>Maharashtra and Karnataka</strong>.
            </p>

            {/* Pill-shaped CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/products"
                id="hero-explore-btn"
                className="bg-theme-primary bg-theme-primary-hover text-white px-8 sm:px-10 py-4 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest shadow-lg shadow-theme-primary transition-all hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>EXPLORE PRODUCTS</span>
                <ArrowRight className="w-4 h-4 text-theme-accent" />
              </Link>
              <Link
                to="/contact"
                id="hero-enquire-btn"
                className="border-2 border-theme-primary text-theme-primary hover:bg-theme-primary hover:text-white px-8 sm:px-10 py-4 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest transition-all inline-flex items-center justify-center cursor-pointer"
              >
                ENQUIRE NOW
              </Link>
            </div>

            {/* Micro Highlights below CTA */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-theme-muted font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-theme-primary" />
                MahaDBT Subsidy Approved
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-theme-primary" />
                Free On-Field Demo
              </span>
            </div>
          </div>

          {/* Right Column: High Quality Harvester Cutout */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <HarvesterGraphic activeType={heroMachineType} />
          </div>
        </div>

        {/* Hero Bottom Stats Counter Bar */}
        <div className="max-w-7xl mx-auto w-full z-20 pt-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-theme-default shadow-xs">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold text-theme-primary font-heading">
                10+ Years
              </span>
              <span className="text-xs font-semibold text-theme-muted uppercase tracking-wider">
                Authorised Experience
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold text-theme-primary font-heading">
                500+
              </span>
              <span className="text-xs font-semibold text-theme-muted uppercase tracking-wider">
                Harvesters in Fields
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold text-theme-primary font-heading">
                2 States
              </span>
              <span className="text-xs font-semibold text-theme-muted uppercase tracking-wider">
                MH (Dharashiv) & KA (Vijapur)
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold text-theme-accent font-heading">
                24/7
              </span>
              <span className="text-xs font-semibold text-theme-muted uppercase tracking-wider">
                Field Breakdown Support
              </span>
            </div>
          </div>
        </div>

        {/* ORGANIC WAVE CURVE DIVIDER */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10">
          <svg
            className="relative block w-full h-12 sm:h-16 text-white"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 C150,90 350,-40 500,60 C650,160 900,10 1200,40 L1200,120 L0,120 Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. DUAL HUB HIGHLIGHT SECTION */}
      {/* ========================================================================= */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto bg-white">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-theme-accent">
            Dual State Reach
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading">
            Authorised Sales, Spares & Service Network
          </h2>
          <p className="text-sm text-theme-muted">
            Strategic Showroom and Spare Parts Depots located directly on major agrarian transport corridors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Dharashiv HQ Card */}
          <div className="bg-theme-canvas rounded-3xl p-8 border border-theme-default shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 bg-theme-primary text-white text-xs font-bold uppercase tracking-wider rounded-full">
                  Head Office & Main Yard
                </span>
                <span className="text-xs font-bold text-theme-primary flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Maharashtra
                </span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-theme-heading">
                Pratishtha Agro Sales (Dharashiv / Osmanabad)
              </h3>
              <p className="text-xs text-theme-muted leading-relaxed">
                Complete machinery display yard, heavy maintenance workshop, Central Spares Depot, and bank subsidy processing desk.
              </p>
              <div className="space-y-1.5 text-xs text-theme-body pt-2 border-t border-theme-default">
                <p>📍 Plot No. B-4, M.I.D.C., Near Dr. Babasaheb Ambedkar Marathwada University Sub-Campus, Osmanabad (Dharashiv) - 413501</p>
                <p>📞 Phone: +91 86980 15972 / +91 89990 24800 / +91 92701 03636</p>
                <p className="text-[11px] text-theme-muted">
                  <strong>Serving:</strong> Dharashiv, Solapur, Latur, Beed, Nanded, Kolhapur, Sangli, Ahmednagar, Parbhani
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact?hub=Dharashiv+Showroom+Visit"
                className="bg-theme-primary text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all inline-flex items-center justify-center cursor-pointer"
              >
                Book Showroom Visit
              </Link>
              <a
                href="https://maps.app.goo.gl/11YsVvr6sThrtnNE8"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-theme-default text-theme-heading px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-all flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-theme-primary" /> View on Maps ↗
              </a>
              <a
                href="tel:+918698015972"
                className="border border-theme-default text-theme-heading px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-all flex items-center gap-1.5"
              >
                <PhoneCall className="w-3 h-3 text-theme-primary" /> Call Hub
              </a>
            </div>
          </div>

          {/* Vijapur Regional Card */}
          <div className="bg-theme-canvas rounded-3xl p-8 border border-theme-default shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 bg-theme-accent text-gray-900 text-xs font-bold uppercase tracking-wider rounded-full">
                  Regional Office
                </span>
                <span className="text-xs font-bold text-theme-accent flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Karnataka
                </span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-theme-heading">
                Vijapur (Bijapur) Showroom & Service Depot
              </h3>
              <p className="text-xs text-theme-muted leading-relaxed">
                Dedicated sales and rapid response team catering to North Karnataka's sugarcane belt and Krishna/Tungabhadra paddy basins.
              </p>
              <div className="space-y-1.5 text-xs text-theme-body pt-2 border-t border-theme-default">
                <p>📍 Honmute Complex, Shop No. 04, Bagalkot Road Bypass, Hubli Road, Vijayapura (Bijapur) - 586102</p>
                <p>📞 Phone: +91 86980 15972 / +91 89990 24800 / +91 98450 67890</p>
                <p className="text-[11px] text-theme-muted">
                  <strong>Serving:</strong> Vijapur, Bagalkot, Belagavi, Kalaburagi, Raichur, Yadgir, Koppal, Bidar
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact?hub=Vijapur+Showroom+Visit"
                className="bg-theme-accent bg-theme-accent-hover text-gray-900 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center cursor-pointer shadow-xs"
              >
                Book Showroom Visit
              </Link>
              <a
                href="tel:+918698015972"
                className="border border-theme-default text-theme-heading px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-all flex items-center gap-1.5"
              >
                <PhoneCall className="w-3 h-3 text-theme-accent" /> Call KA Hub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURED PRODUCTS SECTION */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 sm:px-8 bg-theme-subtle border-y border-theme-default">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-theme-accent">
                Heavy Machinery Fleet
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading">
                Top Performing Harvesters
              </h2>
              <p className="text-sm text-theme-muted max-w-xl">
                Field-proven in Maharashtra and Karnataka for wheat, paddy, soybean, gram, pulses, and high-tonnage sugarcane.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-theme-primary hover:opacity-80 transition-colors"
            >
              <span>View All Kartar Models</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-theme-default shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-60 overflow-hidden bg-gray-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-theme-primary text-white text-[11px] font-bold uppercase px-3 py-1 rounded-full shadow-md">
                      {product.subCategory}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold font-heading text-theme-heading group-hover:text-theme-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-theme-primary font-semibold mt-0.5">
                        {product.tagline}
                      </p>
                    </div>

                    <p className="text-xs text-theme-muted line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 pt-0 flex items-center gap-2">
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}&inquiry=price`}
                    className="flex-1 bg-theme-primary bg-theme-primary-hover text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors text-center inline-flex items-center justify-center cursor-pointer shadow-xs"
                  >
                    Get On-Road Price
                  </Link>
                  <Link
                    to="/products"
                    className="p-3 bg-theme-canvas text-theme-heading hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
                    title="View Full Technical Specifications"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. WHY CHOOSE PRATISHTHA AGRO SALES */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Bento */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-theme-canvas rounded-3xl p-6 border border-theme-default space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-theme-primary-light text-theme-primary flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base text-theme-heading font-heading">
                  100% Genuine OEM Spares
                </h4>
                <p className="text-xs text-theme-muted">
                  Over 3,500+ genuine cutter blades, belts, chains, and rubber tracks in stock at our Dharashiv & Vijapur warehouses.
                </p>
              </div>

              <div className="bg-theme-canvas rounded-3xl p-6 border border-theme-default space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-theme-accent-light text-theme-accent flex items-center justify-center">
                  <Wrench className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base text-theme-heading font-heading">
                  24/7 Mobile Breakdown Vans
                </h4>
                <p className="text-xs text-theme-muted">
                  Factory-trained service technicians dispatched directly to your field within 2 to 4 hours during peak harvest.
                </p>
              </div>

              <div className="bg-theme-canvas rounded-3xl p-6 border border-theme-default space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-theme-primary-light text-theme-primary flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base text-theme-heading font-heading">
                  MahaDBT & Bank Subsidy Desk
                </h4>
                <p className="text-xs text-theme-muted">
                  Fast-track paperwork assistance for SMAM, Krishi Yantra, and low-interest nationalised bank loans.
                </p>
              </div>

              <div className="bg-theme-canvas rounded-3xl p-6 border border-theme-default space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-theme-accent-light text-theme-accent flex items-center justify-center">
                  <Tractor className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base text-theme-heading font-heading">
                  Pre-Season Field Health Check
                </h4>
                <p className="text-xs text-theme-muted">
                  Comprehensive 45-point pre-monsoon and pre-sugarcane crushing inspections to avoid sudden in-season downtime.
                </p>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-theme-primary-light text-theme-primary rounded-full text-xs font-bold uppercase tracking-wider">
              <Wheat className="w-3.5 h-3.5 text-theme-accent" />
              The Pratishtha Advantage
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading leading-tight">
              We Don’t Just Sell Machinery. <br />
              <span className="text-theme-primary">We Protect Your Entire Harvest.</span>
            </h2>

            <p className="text-base text-theme-muted leading-relaxed">
              When harvest weather windows narrow down to just 3–5 days, machine reliability is everything. A single day of breakdown can cause devastating financial loss.
            </p>

            <p className="text-base text-theme-muted leading-relaxed">
              That's why farmers and commercial harvester contractors in Solapur, Dharashiv, Latur, Vijapur, Bagalkot, and Belagavi rely on <strong>Pratishtha Agro Sales</strong> for authentic engineering, immediate field spare deliveries, and guaranteed service availability.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/contact?service=Farm+Visit+and+Machinery+Consultation"
                className="bg-theme-primary bg-theme-primary-hover text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md shadow-theme-primary inline-flex items-center justify-center cursor-pointer"
              >
                Schedule Farm Visit
              </Link>
              <Link
                to="/products"
                className="border-2 border-theme-primary text-theme-primary hover:bg-theme-primary hover:text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
              >
                Explore All Harvesters
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FARMER TESTIMONIALS */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 sm:px-8 bg-theme-subtle border-t border-theme-default">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-accent">
              Farmer Voices & Trust
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading">
              Trusted by 500+ Farmers in MH & KA
            </h2>
            <p className="text-sm text-theme-muted">
              Read authentic feedback from custom hiring operators and farm owners running Pratishtha harvesters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-3xl p-8 border border-theme-default shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-theme-accent">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs text-theme-body italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-theme-default flex items-center gap-3">
                  <img
                    src={t.photoUrl}
                    alt={t.farmerName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-theme-primary"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-theme-heading font-heading">
                      {t.farmerName}
                    </h4>
                    <p className="text-[11px] text-theme-muted">
                      {t.location} ({t.state === 'Maharashtra' ? 'MH' : 'KA'})
                    </p>
                    <p className="text-[10px] font-bold text-theme-primary">
                      {t.machinePurchased}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CALL TO ACTION BANNER */}
      {/* ========================================================================= */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-theme-dark rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 border border-theme-dark shadow-2xl relative overflow-hidden">
          <div className="space-y-3 text-center lg:text-left z-10">
            <span className="px-3.5 py-1 bg-theme-accent text-gray-900 text-xs font-black uppercase tracking-wider rounded-full inline-block">
              Immediate Dispatch Ready
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Planning to Buy a Harvester Before Next Season?
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm max-w-xl">
              Get detailed quotations, bank financing quotes, on-road prices, and reserve on-field demo slots in Dharashiv or Vijapur.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 z-10">
            <Link
              to="/contact?inquiry=General+Harvester+Consultation"
              className="bg-theme-accent bg-theme-accent-hover text-gray-900 px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-lg hover:scale-105 inline-flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              Request Free Consultation
            </Link>
            <a
              href="tel:+919270103636"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              Call Hub Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
