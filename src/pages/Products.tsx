import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Tractor, 
  Search, 
  CheckCircle2, 
  X
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data';
import { MachineProduct } from '../types';

interface ProductsProps {
  onOpenInquiry?: (productName?: string) => void;
}

export const Products: React.FC<ProductsProps> = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'combine' | 'sugarcane' | 'thresher' | 'wheel' | 'track'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductForModal, setSelectedProductForModal] = useState<MachineProduct | null>(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((p) => {
      // Category filter
      let matchesCategory = true;
      if (selectedCategory === 'combine') matchesCategory = p.category === 'combine';
      if (selectedCategory === 'sugarcane') matchesCategory = p.category === 'sugarcane';
      if (selectedCategory === 'thresher') matchesCategory = p.category === 'thresher';
      if (selectedCategory === 'wheel') matchesCategory = p.subCategory.toLowerCase().includes('wheel');
      if (selectedCategory === 'track') matchesCategory = p.subCategory.toLowerCase().includes('track');

      // Search query filter
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        p.name.toLowerCase().includes(query) ||
        p.subCategory.toLowerCase().includes(query) ||
        p.specs.suitableCrops.some(c => c.toLowerCase().includes(query)) ||
        p.specs.enginePower.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="w-full bg-theme-canvas text-theme-body">
      {/* Header Banner */}
      <section className="bg-theme-dark text-white py-16 px-4 sm:px-8 relative overflow-hidden border-b border-theme-dark">
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/10 text-theme-accent rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
            <Tractor className="w-3.5 h-3.5" />
            Official Dealership Catalog
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-white">
            Combine Harvesters, Sugarcane & Multicrop Threshers
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Heavy-duty agricultural machinery designed for high acreage efficiency, minimal grain breakage, and continuous operation in Maharashtra, Karnataka & pan-India.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-6 bg-white border-b border-theme-default shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
              }`}
            >
              All Machinery ({PRODUCTS_DATA.length})
            </button>
            <button
              onClick={() => setSelectedCategory('combine')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'combine'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
              }`}
            >
              Combine Harvesters
            </button>
            <button
              onClick={() => setSelectedCategory('thresher')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'thresher'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
              }`}
            >
              Multicrop Threshers
            </button>
            <button
              onClick={() => setSelectedCategory('sugarcane')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'sugarcane'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
              }`}
            >
              Sugarcane Harvesters
            </button>
            <button
              onClick={() => setSelectedCategory('track')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'track'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
              }`}
            >
              Rubber Track Type
            </button>
            <button
              onClick={() => setSelectedCategory('wheel')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'wheel'
                  ? 'bg-theme-primary text-white shadow-xs'
                  : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
              }`}
            >
              Wheel Type
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by crop, HP, model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full border border-theme-default bg-theme-canvas text-xs text-theme-heading focus:outline-hidden focus:border-theme-primary"
            />
            <Search className="w-4 h-4 text-theme-muted absolute left-3 top-2.5" />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-theme-default p-8 space-y-4">
            <Tractor className="w-12 h-12 text-theme-muted mx-auto opacity-50" />
            <h3 className="text-xl font-bold font-heading text-theme-heading">No Harvesters Match Your Filter</h3>
            <p className="text-xs text-theme-muted">Try resetting the category filter or searching for wheat, paddy, or sugarcane.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="bg-theme-primary text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-theme-default shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image Section */}
                <div>
                  <div className="relative h-60 overflow-hidden bg-gray-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-theme-primary text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-xs">
                        {product.subCategory}
                      </span>
                    </div>

                    {product.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-theme-accent text-gray-900 text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs">
                          High Demand
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-semibold flex items-center justify-between">
                      <span className="text-theme-accent font-bold">{product.specs.enginePower}</span>
                      <span className="bg-black/50 px-2.5 py-0.5 rounded-full text-[11px] backdrop-blur-xs">
                        {product.specs.cuttingWidth}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold font-heading text-theme-heading group-hover:text-theme-primary transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-theme-muted mt-2 line-clamp-2 leading-relaxed">
                        {product.tagline}
                      </p>
                    </div>

                    {/* Crop Tags */}
                    <div>
                      <span className="text-[10px] font-bold uppercase text-theme-muted block mb-1.5">
                        Ideal For Crops:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.specs.suitableCrops.slice(0, 4).map((crop, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 bg-theme-primary-light text-theme-primary rounded-md text-[11px] font-medium"
                          >
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 pt-0">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => navigate(`/contact?product=${encodeURIComponent(product.name)}`)}
                      className="flex-1 bg-theme-primary bg-theme-primary-hover text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider text-center transition-all shadow-xs cursor-pointer"
                    >
                      Enquire Price
                    </button>
                    <button
                      onClick={() => setSelectedProductForModal(product)}
                      className="px-5 py-3 border border-theme-primary text-theme-primary hover:bg-theme-primary-light rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Full Specs
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* DETAILED SPECIFICATION MODAL */}
      {selectedProductForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-theme-default">
            {/* Modal Top */}
            <div className="bg-theme-dark text-white p-6 relative flex items-start justify-between border-b border-theme-dark">
              <div>
                <span className="px-3 py-1 bg-white/10 text-theme-accent text-[10px] font-bold uppercase tracking-wider rounded-full inline-block mb-2">
                  {selectedProductForModal.subCategory}
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">
                  {selectedProductForModal.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProductForModal(null)}
                className="text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6 text-theme-heading">
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <img
                  src={selectedProductForModal.image}
                  alt={selectedProductForModal.name}
                  referrerPolicy="no-referrer"
                  className="w-full sm:w-1/2 h-48 object-cover rounded-2xl border border-theme-default"
                />
                <div className="w-full sm:w-1/2 space-y-2">
                  <h4 className="text-sm font-bold text-theme-primary uppercase tracking-wider">
                    Engineering Overview
                  </h4>
                  <p className="text-xs text-theme-muted leading-relaxed">
                    {selectedProductForModal.description}
                  </p>
                </div>
              </div>

              {/* Complete Specs Table / Full Grouped Specs */}
              <div>
                <h4 className="text-sm font-bold text-theme-heading font-heading uppercase tracking-wider mb-3">
                  Technical Specifications
                </h4>

                {selectedProductForModal.fullSpecs && selectedProductForModal.fullSpecs.length > 0 ? (
                  <div className="space-y-4">
                    {selectedProductForModal.fullSpecs.map((group, gIdx) => (
                      <div key={gIdx} className="bg-theme-canvas rounded-2xl p-4 border border-theme-default">
                        <h5 className="text-xs font-bold text-theme-primary uppercase tracking-wider mb-2.5 pb-1 border-b border-theme-default">
                          {group.category}
                        </h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                          {group.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex justify-between py-1 border-b border-theme-default/50 last:border-0">
                              <span className="text-theme-muted font-medium">{item.label}</span>
                              <span className="font-bold text-theme-heading text-right ml-2">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-theme-canvas p-3 rounded-xl border border-theme-default">
                      <span className="text-[10px] text-theme-muted uppercase font-bold block">Engine Power</span>
                      <span className="font-bold text-theme-heading">{selectedProductForModal.specs.enginePower}</span>
                    </div>
                    <div className="bg-theme-canvas p-3 rounded-xl border border-theme-default">
                      <span className="text-[10px] text-theme-muted uppercase font-bold block">Cutting Width / Row</span>
                      <span className="font-bold text-theme-heading">{selectedProductForModal.specs.cuttingWidth}</span>
                    </div>
                    <div className="bg-theme-canvas p-3 rounded-xl border border-theme-default">
                      <span className="text-[10px] text-theme-muted uppercase font-bold block">Output / Grain Tank</span>
                      <span className="font-bold text-theme-heading">{selectedProductForModal.specs.grainTankOrOutput}</span>
                    </div>
                    <div className="bg-theme-canvas p-3 rounded-xl border border-theme-default">
                      <span className="text-[10px] text-theme-muted uppercase font-bold block">Fuel Consumption</span>
                      <span className="font-bold text-theme-heading">{selectedProductForModal.specs.fuelConsumption}</span>
                    </div>
                    <div className="bg-theme-canvas p-3 rounded-xl border border-theme-default">
                      <span className="text-[10px] text-theme-muted uppercase font-bold block">Transmission</span>
                      <span className="font-bold text-theme-heading">{selectedProductForModal.specs.transmission}</span>
                    </div>
                    <div className="bg-theme-canvas p-3 rounded-xl border border-theme-default">
                      <span className="text-[10px] text-theme-muted uppercase font-bold block">Ground Clearance</span>
                      <span className="font-bold text-theme-heading">{selectedProductForModal.specs.groundClearance}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Key Features Highlights */}
              <div>
                <h4 className="text-sm font-bold text-theme-heading font-heading uppercase tracking-wider mb-2">
                  Special Features & Attachments
                </h4>
                <ul className="space-y-2 text-xs text-theme-muted">
                  {selectedProductForModal.highlights.map((hl, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-theme-primary shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="bg-theme-canvas p-4 border-t border-theme-default flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedProductForModal(null)}
                className="px-6 py-2.5 text-xs font-bold uppercase text-theme-muted hover:text-theme-heading"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const name = selectedProductForModal.name;
                  setSelectedProductForModal(null);
                  navigate(`/contact?product=${encodeURIComponent(name)}`);
                }}
                className="bg-theme-primary bg-theme-primary-hover text-white px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
              >
                Book Quotation & Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
