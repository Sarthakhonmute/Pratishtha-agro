import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wrench, 
  Tractor, 
  Cog, 
  Banknote, 
  RefreshCw, 
  CheckCircle2, 
  PhoneCall, 
  Send
} from 'lucide-react';
import { SERVICES_DATA } from '../data';

interface ServicesProps {
  onOpenInquiry?: (productName?: string) => void;
}

export const Services: React.FC<ServicesProps> = () => {
  const navigate = useNavigate();
  const [partSearch, setPartSearch] = useState('');
  const [partCategory, setPartCategory] = useState('All Spare Parts');
  const [partsRequested, setPartsRequested] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tractor': return <Tractor className="w-6 h-6" />;
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'Cog': return <Cog className="w-6 h-6" />;
      case 'Banknote': return <Banknote className="w-6 h-6" />;
      case 'RefreshCw': return <RefreshCw className="w-6 h-6" />;
      default: return <Wrench className="w-6 h-6" />;
    }
  };

  const handlePartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPartsRequested(true);
  };

  return (
    <div className="w-full bg-theme-canvas text-theme-body">
      {/* Hero Header */}
      <section className="bg-theme-dark text-white py-16 px-4 sm:px-8 relative overflow-hidden border-b border-theme-dark">
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/10 text-theme-accent rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
            <Wrench className="w-3.5 h-3.5" />
            Farmer First Service Ecosystem
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-white">
            Authorised Sales, Parts & 24/7 Field Service
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            From emergency field breakdown vans to authentic spare parts and hassle-free bank loan & subsidy assistance, we keep your harvest running at peak profit.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-8 border border-theme-default shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-theme-primary-light text-theme-primary flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-bold text-gray-900 bg-theme-accent px-3 py-1 rounded-full uppercase">
                    {service.turnaroundTime}
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-theme-heading">
                  {service.title}
                </h3>

                <p className="text-xs text-theme-muted leading-relaxed">
                  {service.fullDesc}
                </p>

                <div className="pt-2 border-t border-theme-default space-y-2">
                  <div className="text-[11px] font-bold uppercase text-theme-heading">
                    Key Service Inclusions:
                  </div>
                  <ul className="space-y-1.5 text-xs text-theme-muted">
                    {service.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-theme-primary shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate(`/contact?service=${encodeURIComponent(service.title)}`)}
                  className="w-full bg-theme-primary bg-theme-primary-hover text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors text-center cursor-pointer shadow-xs"
                >
                  Request This Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Genuine Spare Parts Warehouse Section */}
      <section className="py-20 bg-theme-subtle border-y border-theme-default">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-theme-primary-light text-theme-primary rounded-full text-xs font-bold uppercase tracking-wider">
                <Cog className="w-3.5 h-3.5 text-theme-accent" />
                Central Parts Depots (Dharashiv & Vijapur)
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading">
                Over 3,500+ Genuine OEM Harvester Spares in Stock
              </h2>

              <p className="text-base text-theme-muted leading-relaxed">
                Counterfeit belts, weak bearings, and dull cutter blades cause devastating field breakdowns. We supply 100% genuine factory-certified parts with immediate over-the-counter availability or same-day dispatch to remote talukas.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-theme-heading">
                <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-theme-default">
                  <CheckCircle2 className="w-4 h-4 text-theme-primary" />
                  <span>Heavy-Duty Cutter Blades</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-theme-default">
                  <CheckCircle2 className="w-4 h-4 text-theme-primary" />
                  <span>V-Belts & Elevator Chains</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-theme-default">
                  <CheckCircle2 className="w-4 h-4 text-theme-primary" />
                  <span>Hydraulic Pumps & Hoses</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-theme-default">
                  <CheckCircle2 className="w-4 h-4 text-theme-primary" />
                  <span>500mm Rubber Tracks</span>
                </div>
              </div>
            </div>

            {/* Quick Parts Availability Inquiry Box */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-theme-default shadow-xl">
              <h3 className="text-xl font-bold font-heading text-theme-heading mb-2">
                Quick Spare Parts Check & Order
              </h3>
              <p className="text-xs text-theme-muted mb-6">
                Tell us your machine model or required part. We'll check inventory at Dharashiv / Vijapur and quote immediate dispatch price.
              </p>

              {partsRequested ? (
                <div className="bg-theme-primary-light p-6 rounded-2xl border border-theme-primary/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-theme-primary mx-auto" />
                  <h4 className="font-bold text-lg text-theme-heading">Parts Request Received!</h4>
                  <p className="text-xs text-theme-muted">
                    Our parts manager is checking stock for <strong>"{partSearch || 'General Spares'}"</strong> and will message you the stock availability & price on WhatsApp within 15 minutes.
                  </p>
                  <button
                    onClick={() => setPartsRequested(false)}
                    className="text-xs font-bold text-theme-primary uppercase underline cursor-pointer"
                  >
                    Submit Another Parts Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePartSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-theme-muted mb-1">
                      Machine Model & Part Description *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Titan 9500 Cutter Bar Blades / Hydraulic Filter"
                      value={partSearch}
                      onChange={(e) => setPartSearch(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden focus:border-theme-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-theme-muted mb-1">
                        Part Category
                      </label>
                      <select
                        value={partCategory}
                        onChange={(e) => setPartCategory(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden"
                      >
                        <option>Cutter Bar & Blades</option>
                        <option>Hydraulic Cylinders & Valves</option>
                        <option>Belts, Chains & Bearings</option>
                        <option>Rubber Tracks & Rollers</option>
                        <option>Engine Filters & Lubricants</option>
                        <option>Electricals & Sensors</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-theme-muted mb-1">
                        Nearest Pickup Depot
                      </label>
                      <select className="w-full px-3 py-2.5 rounded-xl border border-theme-default bg-theme-canvas text-xs outline-hidden">
                        <option>Dharashiv Head Depot (MH)</option>
                        <option>Vijapur Regional Depot (KA)</option>
                        <option>Express Courier to My Taluka</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-theme-primary bg-theme-primary-hover text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-theme-primary"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Check Parts Stock & Price
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Field Breakdown Banner */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-theme-dark rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-theme-dark shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-theme-accent text-xs font-bold uppercase tracking-widest">
              Peak Season 24/7 Helpline
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Harvester Stalled in the Field? Call Mobile Service Now
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm max-w-xl">
              Our mobile engineers carry essential spares, diagnostic gear, and welding units to get your machine running again on the spot.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:+919270103636"
              className="bg-theme-accent bg-theme-accent-hover text-gray-900 px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <PhoneCall className="w-4 h-4" />
              MH Service: 92701 03636
            </a>
            <a
              href="tel:+919845067890"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              KA Service: 98450 67890
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
