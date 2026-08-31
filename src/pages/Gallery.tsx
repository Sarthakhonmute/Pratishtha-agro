import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Camera, 
  MapPin, 
  X, 
  ZoomIn, 
  ChevronLeft, 
  ChevronRight,
  Play,
  Tv,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { GALLERY_ITEMS, GALLERY_VIDEOS } from '../data';
import { GalleryItem, GalleryVideo } from '../types';

interface GalleryProps {
  onOpenInquiry: (productName?: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenInquiry }) => {
  const [galleryTab, setGalleryTab] = useState<'videos' | 'photos'>('videos');
  const [activeCategory, setActiveCategory] = useState<'all' | 'field-work' | 'delivery' | 'service' | 'machinery'>('all');
  const [videoFilter, setVideoFilter] = useState<'all' | 'harvester' | 'sugarcane' | 'thresher' | 'field-demo' | 'delivery'>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [selectedVideoModal, setSelectedVideoModal] = useState<GalleryVideo | null>(null);

  const filteredItems = activeCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const filteredVideos = videoFilter === 'all'
    ? GALLERY_VIDEOS
    : GALLERY_VIDEOS.filter(video => video.category === videoFilter);

  const activeItem: GalleryItem | null = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null && activeLightboxIndex > 0) {
      setActiveLightboxIndex(activeLightboxIndex - 1);
    } else if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(filteredItems.length - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null && activeLightboxIndex < filteredItems.length - 1) {
      setActiveLightboxIndex(activeLightboxIndex + 1);
    } else if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(0);
    }
  };

  return (
    <div className="w-full bg-theme-canvas text-theme-body">
      {/* Header Banner */}
      <section className="bg-theme-dark text-white py-16 px-4 sm:px-8 relative overflow-hidden border-b border-theme-dark">
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/10 text-theme-accent rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
            <Tv className="w-3.5 h-3.5" />
            Field Action & Video Showcase
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-white">
            Machinery & Field Gallery
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Watch live field demonstrations, customer deliveries, and harvest operations of Kartar Combine Harvesters, Sugarcane Harvesters, and NV Threshers across Maharashtra & Karnataka.
          </p>

          {/* Main Media Toggle: Videos vs Photos */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <button
              onClick={() => setGalleryTab('videos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all cursor-pointer shadow-sm ${
                galleryTab === 'videos'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                  : 'bg-white/10 text-gray-200 hover:bg-white/20 border border-white/10'
              }`}
            >
              <Play className="w-4 h-4 fill-current" />
              YouTube Videos ({GALLERY_VIDEOS.length})
            </button>
            <button
              onClick={() => setGalleryTab('photos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all cursor-pointer shadow-sm ${
                galleryTab === 'photos'
                  ? 'bg-theme-primary text-white shadow-lg scale-105'
                  : 'bg-white/10 text-gray-200 hover:bg-white/20 border border-white/10'
              }`}
            >
              <Camera className="w-4 h-4" />
              Field Photos ({GALLERY_ITEMS.length})
            </button>
          </div>
        </div>
      </section>

      {/* ======================= VIDEOS SECTION ======================= */}
      {galleryTab === 'videos' && (
        <>
          {/* Video Filter Tabs */}
          <section className="py-6 bg-white border-b border-theme-default shadow-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setVideoFilter('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  videoFilter === 'all'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                All Videos ({GALLERY_VIDEOS.length})
              </button>
              <button
                onClick={() => setVideoFilter('harvester')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  videoFilter === 'harvester'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Kartar Combines
              </button>
              <button
                onClick={() => setVideoFilter('sugarcane')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  videoFilter === 'sugarcane'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Sugarcane Harvester
              </button>
              <button
                onClick={() => setVideoFilter('thresher')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  videoFilter === 'thresher'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                NV Threshers
              </button>
              <button
                onClick={() => setVideoFilter('field-demo')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  videoFilter === 'field-demo'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Field Operations & Reviews
              </button>
              <button
                onClick={() => setVideoFilter('delivery')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  videoFilter === 'delivery'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Deliveries
              </button>
            </div>
          </section>

          {/* Videos Grid */}
          <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video, idx) => (
                <div
                  key={video.id}
                  className="bg-white rounded-3xl overflow-hidden border border-theme-default shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* YouTube Embed Container */}
                  <div className="relative aspect-video w-full bg-black overflow-hidden rounded-t-3xl">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                  </div>

                  {/* Video Meta & Actions */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 text-[11px] font-bold uppercase tracking-wider rounded-full border border-red-200">
                          <Play className="w-2.5 h-2.5 fill-red-600 text-red-600" />
                          Video #{idx + 1}
                        </span>
                        {video.category && (
                          <span className="text-[11px] font-semibold text-theme-muted capitalize bg-gray-100 px-2.5 py-0.5 rounded-full">
                            {video.category.replace('-', ' ')}
                          </span>
                        )}
                      </div>

                      <h3 className="font-bold text-base font-heading text-theme-dark line-clamp-2 group-hover:text-theme-primary transition-colors">
                        {video.title}
                      </h3>

                      {video.description && (
                        <p className="text-xs text-theme-muted leading-relaxed line-clamp-2">
                          {video.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-theme-default flex items-center justify-between gap-3">
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 hover:underline"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <Link
                        to={`/contact?product=${encodeURIComponent(video.title)}&inquiry=demo`}
                        className="bg-theme-primary hover:bg-theme-primary/90 text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer shadow-xs inline-flex items-center justify-center"
                      >
                        Inquire Machine
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ======================= PHOTOS SECTION ======================= */}
      {galleryTab === 'photos' && (
        <>
          {/* Photo Filter Tabs */}
          <section className="py-6 bg-white border-b border-theme-default shadow-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                All Photos ({GALLERY_ITEMS.length})
              </button>
              <button
                onClick={() => setActiveCategory('field-work')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'field-work'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Harvesting in Fields
              </button>
              <button
                onClick={() => setActiveCategory('delivery')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'delivery'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Farmer Deliveries
              </button>
              <button
                onClick={() => setActiveCategory('service')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'service'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Field Mobile Service
              </button>
              <button
                onClick={() => setActiveCategory('machinery')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'machinery'
                    ? 'bg-theme-primary text-white shadow-xs'
                    : 'bg-theme-subtle text-theme-muted hover:bg-gray-200 border border-theme-default'
                }`}
              >
                Machine Details
              </button>
            </div>
          </section>

          {/* Gallery Photo Grid */}
          <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => setActiveLightboxIndex(index)}
                  className="bg-white rounded-3xl overflow-hidden border border-theme-default shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-900">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>

                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-theme-primary text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-xs">
                        {item.category.replace('-', ' ')}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white p-2 rounded-full backdrop-blur-xs">
                      <ZoomIn className="w-4 h-4" />
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="flex items-center gap-1 text-[11px] text-theme-accent font-semibold mb-0.5">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                      <h3 className="font-bold text-base font-heading line-clamp-1">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 bg-white border-t border-theme-default">
                    <p className="text-xs text-theme-muted line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* LIGHTBOX MODAL FOR PHOTOS */}
      {activeItem && (
        <div
          onClick={() => setActiveLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
        >
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-50 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/50 hover:bg-black/80 p-3 rounded-full transition-colors z-50 hidden sm:block cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/50 hover:bg-black/80 p-3 rounded-full transition-colors z-50 hidden sm:block cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-theme-dark text-white rounded-3xl overflow-hidden shadow-2xl border border-theme-dark flex flex-col max-h-[90vh]"
          >
            <div className="relative bg-black flex items-center justify-center flex-1 max-h-[60vh] overflow-hidden">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="p-6 bg-theme-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-theme-dark">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-theme-primary text-white text-[10px] font-bold uppercase rounded-full">
                    {activeItem.category.replace('-', ' ')}
                  </span>
                  <span className="text-xs text-theme-accent flex items-center gap-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeItem.location}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading text-white">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-gray-300 max-w-xl leading-relaxed">
                  {activeItem.description}
                </p>
              </div>

              <Link
                to={`/contact?product=${encodeURIComponent(activeItem.title)}&inquiry=price`}
                onClick={() => setActiveLightboxIndex(null)}
                className="bg-theme-accent bg-theme-accent-hover text-gray-900 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer shadow-md inline-flex items-center justify-center"
              >
                Inquire This Model
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

