import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'interior' | 'exterior' | 'amenities'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const categories = [
    { value: 'all', label: 'All Photos' },
    { value: 'interior', label: 'Suite Interiors' },
    { value: 'exterior', label: 'Exterior & Pools' },
    { value: 'amenities', label: 'Amenities & Wellness' }
  ];

  const openLightbox = (item: GalleryItem) => {
    const globalIdx = GALLERY_ITEMS.findIndex((gi) => gi.id === item.id);
    if (globalIdx !== -1) {
      setLightboxIndex(globalIdx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev !== null && prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-golf-sand text-golf-dark scroll-mt-20 border-t border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">
            Immersive Virtual Tour
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green mb-4">
            Experience Elizabeth’s Grandeur
          </h2>
          <div className="w-20 h-0.5 bg-golf-gold mx-auto mb-6"></div>
          <p className="font-sans text-stone-600 font-light text-base leading-relaxed">
            Click on any photo to launch the panoramic private viewer. Tour the exact physical bedrooms, fully fitted suites, cardiovascular gym room, and azure swimming pool.
          </p>
        </div>

        {/* Category Toggles */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value as any)}
              className={`px-5 py-2.5 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all duration-300 border focus:outline-none ${
                selectedCategory === cat.value
                  ? 'bg-golf-green text-golf-gold border-golf-green shadow-md shadow-golf-green/10'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50 hover:text-golf-green'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative h-80 rounded-sm overflow-hidden border border-stone-200 bg-stone-100 shadow-md cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 duration-500 filter brightness-95 group-hover:brightness-90"
              />
              {/* Subtle hover details screen */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 duration-300 flex flex-col justify-end p-6 z-10">
                <div className="text-white transform translate-y-3 group-hover:translate-y-0 duration-300">
                  <span className="text-golf-gold text-[10px] font-semibold uppercase tracking-widest mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-medium tracking-wide mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-xs font-light line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Overlay Zoom Icon indicator */}
              <div className="absolute top-4 right-4 bg-golf-green/80 text-golf-gold p-2 rounded-full opacity-0 group-hover:opacity-100 duration-300 z-10 shadow border border-white/10">
                <ZoomIn className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX MODAL OVERLAY */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 duration-300">
          
          {/* Top Panel Actions */}
          <div className="flex items-center justify-between text-white py-2 px-4 z-10">
            <span className="text-xs uppercase tracking-widest font-semibold text-white/50">
              Elizabeth Tour {lightboxIndex + 1} / {GALLERY_ITEMS.length}
            </span>
            <button
              onClick={closeLightbox}
              className="text-white hover:text-golf-gold p-2 rounded-full hover:bg-white/10 transition-colors duration-200"
              aria-label="Close Lightbox Viewer"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Central Sliding Screen */}
          <div className="relative flex-1 flex items-center justify-center">
            {/* Left Nav Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 bg-[#121E15]/70 hover:bg-golf-green/90 text-white hover:text-golf-gold p-3 rounded-full border border-white/10 transition-all duration-200 z-10 block"
              aria-label="Previous Slide Image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Core Landscape Image */}
            <div className="max-h-[70vh] max-w-[90vw] overflow-hidden rounded shadow-2xl border border-white/10 bg-black flex items-center justify-center">
              <img
                src={GALLERY_ITEMS[lightboxIndex].imageUrl}
                alt={GALLERY_ITEMS[lightboxIndex].title}
                className="max-h-[70vh] object-contain select-none"
              />
            </div>

            {/* Right Nav Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 bg-[#121E15]/70 hover:bg-golf-green/90 text-white hover:text-golf-gold p-3 rounded-full border border-white/10 transition-all duration-200 z-10 block"
              aria-label="Next Slide Image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Captions Panel */}
          <div className="text-center text-white max-w-3xl mx-auto px-4 pb-8 z-10">
            <span className="text-golf-gold text-[11px] font-bold uppercase tracking-widest block mb-2">
              Viewing Room Category • {GALLERY_ITEMS[lightboxIndex].category}
            </span>
            <h3 className="font-serif text-2xl font-semibold mb-2 text-white">
              {GALLERY_ITEMS[lightboxIndex].title}
            </h3>
            <p className="font-sans text-white/80 font-light text-sm max-w-2xl mx-auto leading-relaxed">
              {GALLERY_ITEMS[lightboxIndex].description}
            </p>
          </div>

        </div>
      )}
    </section>
  );
}
