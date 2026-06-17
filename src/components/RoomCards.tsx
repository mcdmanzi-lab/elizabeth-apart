import { APARTMENTS_DATA } from '../data';
import { Bed, Bath, Users, Maximize2, CheckCircle2 } from 'lucide-react';

interface RoomCardsProps {
  onSelectRoom: (roomId: string) => void;
}

export default function RoomCards({ onSelectRoom }: RoomCardsProps) {
  return (
    <section id="rooms" className="py-24 bg-golf-sand scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">
            Elite Accommodations
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green mb-4">
            Residences Designed For Opulence
          </h2>
          <div className="w-20 h-0.5 bg-golf-gold mx-auto mb-6"></div>
          <p className="font-sans text-gray-700 font-light text-base leading-relaxed">
            Discover beautifully curated environments finished with pristine flooring, statement furnishings, and exceptional amenities. Select your layout for long-term investments or short-term escapes.
          </p>
        </div>

        {/* Modular Cards Loop */}
        <div className="space-y-16">
          {APARTMENTS_DATA.map((room, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={room.id}
                className={`bg-white rounded-md border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 transform transition-transform duration-300 hover:shadow-2xl`}
              >
                {/* Image Showcase Column */}
                <div
                  className={`relative h-72 sm:h-96 lg:h-auto lg:min-h-[440px] lg:col-span-6 cursor-pointer overflow-hidden ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={room.imageUrl}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute top-6 left-6 bg-golf-green text-golf-gold text-xs font-bold uppercase tracking-widest px-4 py-2 shadow-lg border border-white/10">
                    From ${room.pricePerNight} / Night
                  </div>
                </div>

                {/* Content description Column */}
                <div
                  className={`p-8 sm:p-12 lg:col-span-6 flex flex-col justify-between ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    {/* Size & Spec Pills */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                      <span>{room.tagline}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3.5xl font-medium text-golf-green mb-4 leading-tight">
                      {room.name}
                    </h3>
                    
                    <p className="font-sans text-gray-600 font-light text-sm sm:text-base leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Factual Specification Bar */}
                    <div className="grid grid-cols-4 gap-2 bg-golf-sand text-[#121E15] p-4 rounded-sm border border-golf-green/5 mb-8 text-center">
                      <div className="flex flex-col items-center">
                        <Bed className="h-5 w-5 text-golf-gold mb-1" />
                        <span className="text-[11px] font-sans text-gray-400 font-light uppercase tracking-wider">Bedrooms</span>
                        <span className="text-sm font-semibold">{room.bedrooms} Bed</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Bath className="h-5 w-5 text-golf-gold mb-1" />
                        <span className="text-[11px] font-sans text-gray-400 font-light uppercase tracking-wider">Baths</span>
                        <span className="text-sm font-semibold">{room.bathrooms} Bath</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Users className="h-5 w-5 text-golf-gold mb-1" />
                        <span className="text-[11px] font-sans text-gray-400 font-light uppercase tracking-wider">Guests</span>
                        <span className="text-sm font-semibold">Max {room.maxGuests}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Maximize2 className="h-5 w-5 text-golf-gold mb-1" />
                        <span className="text-[11px] font-sans text-gray-400 font-light uppercase tracking-wider">Size</span>
                        <span className="text-sm font-semibold">{room.sizeSqm} m²</span>
                      </div>
                    </div>

                    {/* Features checklist */}
                    <div className="mb-8">
                      <p className="text-[#121E15] font-serif text-sm font-semibold tracking-wide mb-3">Included Suite Features:</p>
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                        {room.amenities.map((amenity, keyIdx) => (
                          <li key={keyIdx} className="flex items-center space-x-2 text-sm text-[#4A5E4F] font-light">
                            <CheckCircle2 className="h-4 w-4 text-golf-gold flex-shrink-0" />
                            <span>{amenity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Immediate Action Row */}
                  <div className="border-t border-gray-100 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="text-xs uppercase tracking-widest text-gray-400 font-light leading-none">Starting Rate</span>
                      <span className="text-2xl font-bold text-golf-green mt-1">
                        ${room.pricePerNight} <span className="text-xs font-normal text-gray-500"> / Night</span>
                      </span>
                    </div>
                    <button
                      onClick={() => onSelectRoom(room.id)}
                      className="w-full sm:w-auto px-7 py-3 bg-golf-green hover:bg-golf-dark text-golf-gold font-semibold rounded-sm text-xs uppercase tracking-widest transition-colors duration-300 shadow-md shadow-golf-green/10"
                    >
                      Check Availability
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
