import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Tractor, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Users, 
  Clock, 
  Wheat, 
  CheckCircle2, 
  ArrowRight,
  HeartHandshake
} from 'lucide-react';
import { OFFICE_LOCATIONS } from '../data';

interface AboutProps {
  onOpenInquiry: (productName?: string) => void;
}

export const About: React.FC<AboutProps> = ({ onOpenInquiry }) => {
  const dharashivOffice = OFFICE_LOCATIONS.find(o => o.city.includes('Dharashiv'))!;
  const vijapurOffice = OFFICE_LOCATIONS.find(o => o.city.includes('Vijapur'))!;

  return (
    <div className="w-full bg-theme-canvas text-theme-body">
      {/* Hero Header */}
      <section className="bg-theme-dark text-white py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden border-b border-theme-dark">
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none font-display text-[260px] font-black text-white leading-none flex items-center justify-center">
          HERITAGE
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/10 text-theme-accent rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5" />
            Authorised Dealership Heritage
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white">
            Rooted in Soil. Driven by Engineering.
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            As the authorised dealership for <strong>Kartar Agro Industries (Kartar Combines)</strong>, Pratishtha Agro Sales provides genuine Kartar combine harvesters, Ashok Leyland-powered machinery, and complete field service across Maharashtra and Karnataka.
          </p>
        </div>
      </section>

      {/* Main Story & Mission Section */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-theme-primary-light text-theme-primary rounded-full text-xs font-bold uppercase tracking-wider">
              <Wheat className="w-3.5 h-3.5 text-theme-accent" />
              Our Agricultural Journey
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading leading-tight">
              Solving the Harvest Dilemma in Central & Southern India
            </h2>
            <p className="text-base text-theme-muted leading-relaxed">
              Harvesting is the most intense, time-critical phase in agriculture. In unpredictable weather windows, rain delays or severe farm labour shortages can ruin months of a farmer’s hard work and investment.
            </p>
            <p className="text-base text-theme-muted leading-relaxed">
              <strong>Pratishtha Agro Sales</strong> was established as an authorised dealership for <strong>Kartar Combine Harvesters (Kartar Agro Industries)</strong> to deliver top-tier agricultural machinery with genuine Ashok Leyland engines engineered for tough black cotton soils and wet paddy terrains. Operating with our primary headquarters in <strong>Dharashiv (Maharashtra)</strong> and our <strong>Vijapur (Karnataka)</strong> regional hub, we have enabled over 500+ farm families and custom hiring entrepreneurs to achieve maximum yield recovery.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <div className="p-4 rounded-2xl bg-white border border-theme-default flex-1 shadow-xs">
                <div className="text-2xl font-extrabold text-theme-primary font-heading">500+</div>
                <div className="text-xs text-theme-muted font-bold uppercase mt-1">Machines in Field</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-theme-default flex-1 shadow-xs">
                <div className="text-2xl font-extrabold text-theme-primary font-heading">24/7</div>
                <div className="text-xs text-theme-muted font-bold uppercase mt-1">Mobile Field Vans</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-theme-default flex-1 shadow-xs">
                <div className="text-2xl font-extrabold text-theme-primary font-heading">100%</div>
                <div className="text-xs text-theme-muted font-bold uppercase mt-1">Genuine OEM Parts</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80"
                alt="Pratishtha Harvester in Wheat Field"
                referrerPolicy="no-referrer"
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-theme-dark/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-theme-accent text-xs font-bold uppercase tracking-wider">
                  Authorised Dealership
                </span>
                <h4 className="text-xl font-bold font-heading">
                  High-Capacity Combine & Sugarcane Harvesters
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Hub Presence Details */}
      <section className="py-20 px-4 sm:px-8 bg-theme-subtle border-y border-theme-default">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-accent">
              Our Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading">
              Two Fully Equipped Regional Hubs
            </h2>
            <p className="text-sm text-theme-muted">
              Strategically stationed to provide under-4-hour emergency spare part dispatch and technician field response.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hub 1 */}
            <div className="bg-white rounded-3xl p-8 border border-theme-default shadow-md space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 bg-theme-primary text-white text-xs font-bold uppercase tracking-wider rounded-full">
                    Head Office & Central Yard
                  </span>
                  <span className="text-xs font-bold text-theme-primary">Dharashiv (MH)</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-theme-heading">
                  Maharashtra Hub
                </h3>
                <p className="text-xs text-theme-muted leading-relaxed">
                  Home to our primary machinery showroom, testing yard, 10-bay heavy maintenance workshop, and Central Spares Warehouse catering to all Western and Central Maharashtra farming clusters.
                </p>

                <div className="space-y-2 text-xs text-theme-body pt-2 border-t border-theme-default">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                    <span>{dharashivOffice.address}, {dharashivOffice.landmark}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-theme-primary shrink-0" />
                    <span>+91 86980 15972 / +91 89990 24800 / +91 92701 03636</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-theme-primary shrink-0" />
                    <span>{dharashivOffice.email}</span>
                  </div>
                  <div className="pt-1">
                    <a 
                      href="https://maps.app.goo.gl/11YsVvr6sThrtnNE8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-theme-primary font-bold hover:underline"
                    >
                      <MapPin className="w-3.5 h-3.5" /> View on Google Maps ↗
                    </a>
                  </div>
                </div>

                <div className="pt-2">
                  <h5 className="text-xs font-bold uppercase text-theme-heading mb-2">Key Facilities:</h5>
                  <div className="grid grid-cols-2 gap-2 text-xs text-theme-muted">
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-primary" /> Live Testing Yard</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-primary" /> Central Spares Rack</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-primary" /> Bank Subsidy Desk</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-primary" /> 6 Mobile Vans</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-theme-default">
                <Link
                  to="/contact?hub=Dharashiv+Showroom+Visit"
                  className="w-full bg-theme-primary bg-theme-primary-hover text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors text-center inline-flex items-center justify-center cursor-pointer shadow-xs"
                >
                  Contact Maharashtra Desk
                </Link>
              </div>
            </div>

            {/* Hub 2 */}
            <div className="bg-white rounded-3xl p-8 border border-theme-default shadow-md space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 bg-theme-accent text-gray-900 text-xs font-bold uppercase tracking-wider rounded-full">
                    Regional Sales & Spares Hub
                  </span>
                  <span className="text-xs font-bold text-theme-accent">Vijapur (KA)</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-theme-heading">
                  Karnataka Regional Hub
                </h3>
                <p className="text-xs text-theme-muted leading-relaxed">
                  Strategically established on the bypass corridor to serve North Karnataka’s fertile sugarcane zones, Krishna river paddy basins, and dryland grain farming belts.
                </p>

                <div className="space-y-2 text-xs text-theme-body pt-2 border-t border-theme-default">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                    <span>{vijapurOffice.address}, {vijapurOffice.landmark}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                    <span>+91 98450 67890 / 08352-264500</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                    <span>{vijapurOffice.email}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <h5 className="text-xs font-bold uppercase text-theme-heading mb-2">Key Facilities:</h5>
                  <div className="grid grid-cols-2 gap-2 text-xs text-theme-muted">
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-accent" /> Sugarcane Spares Depot</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-accent" /> Track Repair Bay</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-accent" /> Kannada & Marathi Desk</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-theme-accent" /> 5 Field Service Vans</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-theme-default">
                <Link
                  to="/contact?hub=Vijapur+Showroom+Visit"
                  className="w-full bg-theme-accent bg-theme-accent-hover text-gray-900 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors text-center inline-flex items-center justify-center cursor-pointer shadow-xs"
                >
                  Contact Karnataka Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Commitments */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-theme-accent">
            The Pratishtha Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-theme-heading">
            Our 4 Pillars of Farmer Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-theme-default shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-theme-primary-light text-theme-primary flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-theme-heading font-heading">Genuine Engineering</h4>
            <p className="text-xs text-theme-muted">
              We exclusively represent certified OEM manufacturers known for rugged durability in Indian field conditions.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-theme-default shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-theme-accent-light text-theme-accent flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-theme-heading font-heading">Zero Harvest Stoppage</h4>
            <p className="text-xs text-theme-muted">
              Our mobile breakdown vans carry critical spares to resolve field issues rapidly within hours.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-theme-default shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-theme-primary-light text-theme-primary flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-theme-heading font-heading">Financial Guidance</h4>
            <p className="text-xs text-theme-muted">
              End-to-end support for bank loans, low-interest agricultural credit, and government subsidy applications.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-theme-default shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-theme-accent-light text-theme-accent flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-theme-heading font-heading">Operator Training</h4>
            <p className="text-xs text-theme-muted">
              Free hands-on maintenance & driving training for harvester operators and farm technicians upon delivery.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-theme-dark rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-theme-dark shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Speak with Our Dealership Directors & Engineers
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm max-w-xl">
              Visit our Dharashiv or Vijapur facilities for a personal machinery walk-around and test run.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/contact"
              className="bg-theme-primary bg-theme-primary-hover text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md shadow-theme-primary inline-flex items-center justify-center cursor-pointer"
            >
              Get In Touch
            </Link>
            <Link
              to="/products"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>View Machinery</span>
              <ArrowRight className="w-4 h-4 text-theme-accent" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
